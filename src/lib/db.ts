import { neon } from "@neondatabase/serverless";
import type {
  ChargeRow,
  DeliveryType,
  PaymentMethod,
  TaxBreakdownSnapshot,
} from "./vault-types.ts";

let cachedSql: ReturnType<typeof neon> | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function getSql() {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error("DATABASE_URL no está configurada.");
  }
  if (!cachedSql) {
    cachedSql = neon(databaseUrl);
  }
  return cachedSql;
}

export interface CreateChargeInput {
  slug: string;
  manageToken: string;
  title: string;
  description: string | null;
  creatorName: string;
  creatorEmail: string | null;
  amountMxn: number;
  taxBreakdown: TaxBreakdownSnapshot | null;
  deliveryType: DeliveryType;
  storagePath: string | null;
  previewStoragePath: string | null;
  targetUrl: string | null;
  fileName: string | null;
  fileMimeType: string | null;
  fileSizeBytes: number | null;
  isDemo?: boolean;
}

export async function createChargeRecord(input: CreateChargeInput): Promise<ChargeRow> {
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO public.charges (
      slug,
      manage_token,
      title,
      description,
      creator_name,
      creator_email,
      amount_mxn,
      tax_breakdown,
      delivery_type,
      storage_path,
      preview_storage_path,
      target_url,
      file_name,
      file_mime_type,
      file_size_bytes,
      is_demo
    )
    VALUES (
      ${input.slug},
      ${input.manageToken},
      ${input.title},
      ${input.description},
      ${input.creatorName},
      ${input.creatorEmail},
      ${input.amountMxn},
      ${input.taxBreakdown ? JSON.stringify(input.taxBreakdown) : null}::jsonb,
      ${input.deliveryType},
      ${input.storagePath},
      ${input.previewStoragePath},
      ${input.targetUrl},
      ${input.fileName},
      ${input.fileMimeType},
      ${input.fileSizeBytes},
      ${Boolean(input.isDemo)}
    )
    RETURNING *
  `) as ChargeRow[];

  if (!rows[0]) {
    throw new Error("No se pudo crear el cobro en base de datos.");
  }
  return rows[0];
}

export async function getChargeBySlug(slug: string): Promise<ChargeRow | null> {
  const sql = getSql();
  const rows = (await sql`
    SELECT *
    FROM public.charges
    WHERE slug = ${slug}
    LIMIT 1
  `) as ChargeRow[];

  return rows[0] ?? null;
}

export interface UpdateChargePeyInput {
  slug: string;
  peyChargeId: string;
  peyNumRef: string;
  peyPaymentMethod: PaymentMethod;
  peyQrData: string | null;
  peyQrImage: string | null;
  peyExpiresAt: string;
}

export async function updateChargePeyAttempt(
  input: UpdateChargePeyInput
): Promise<ChargeRow | null> {
  const sql = getSql();
  const rows = (await sql`
    UPDATE public.charges
    SET
      status = CASE WHEN status = 'paid' THEN 'paid' ELSE 'awaiting_payment' END,
      pey_charge_id = ${input.peyChargeId},
      pey_num_ref = ${input.peyNumRef},
      pey_payment_method = ${input.peyPaymentMethod},
      pey_qr_data = ${input.peyQrData},
      pey_qr_image = ${input.peyQrImage},
      pey_expires_at = ${input.peyExpiresAt}::timestamptz
    WHERE slug = ${input.slug}
    RETURNING *
  `) as ChargeRow[];

  return rows[0] ?? null;
}

export async function recordWebhookEventIdempotent(input: {
  providerEventId: string;
  eventType: string;
  peyChargeId: string | null;
  peyTransactionId: string | null;
  payload: unknown;
}): Promise<{ isDuplicate: boolean }> {
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO public.webhook_events (
      provider_event_id,
      event_type,
      pey_charge_id,
      pey_transaction_id,
      payload
    )
    VALUES (
      ${input.providerEventId},
      ${input.eventType},
      ${input.peyChargeId},
      ${input.peyTransactionId},
      ${JSON.stringify(input.payload ?? {})}::jsonb
    )
    ON CONFLICT (provider_event_id) DO NOTHING
    RETURNING id
  `) as Array<{ id: string }>;

  return { isDuplicate: rows.length === 0 };
}

export async function findChargeForWebhook(input: {
  peyChargeId: string | null;
  metadataSlug: string | null;
  metadataChargeId: string | null;
}): Promise<ChargeRow | null> {
  const sql = getSql();

  if (input.peyChargeId) {
    const byPeyId = (await sql`
      SELECT * FROM public.charges
      WHERE pey_charge_id = ${input.peyChargeId}
      LIMIT 1
    `) as ChargeRow[];
    if (byPeyId[0]) return byPeyId[0];
  }

  if (input.metadataSlug) {
    const bySlug = (await sql`
      SELECT * FROM public.charges
      WHERE slug = ${input.metadataSlug}
      LIMIT 1
    `) as ChargeRow[];
    if (bySlug[0]) return bySlug[0];
  }

  if (input.metadataChargeId) {
    const byId = (await sql`
      SELECT * FROM public.charges
      WHERE id = ${input.metadataChargeId}::uuid
      LIMIT 1
    `) as ChargeRow[];
    if (byId[0]) return byId[0];
  }

  return null;
}

export async function markChargeAsPaid(input: {
  peyChargeId: string | null;
  metadataSlug: string | null;
  metadataChargeId: string | null;
  transactionId: string | null;
  paidAtIso: string;
}): Promise<ChargeRow | null> {
  const sql = getSql();

  if (input.peyChargeId) {
    const byPeyId = (await sql`
      UPDATE public.charges
      SET
        status = 'paid',
        pey_transaction_id = COALESCE(${input.transactionId}, pey_transaction_id),
        paid_at = COALESCE(paid_at, ${input.paidAtIso}::timestamptz)
      WHERE pey_charge_id = ${input.peyChargeId}
      RETURNING *
    `) as ChargeRow[];
    if (byPeyId[0]) return byPeyId[0];
  }

  if (input.metadataSlug) {
    const bySlug = (await sql`
      UPDATE public.charges
      SET
        status = 'paid',
        pey_transaction_id = COALESCE(${input.transactionId}, pey_transaction_id),
        paid_at = COALESCE(paid_at, ${input.paidAtIso}::timestamptz)
      WHERE slug = ${input.metadataSlug}
      RETURNING *
    `) as ChargeRow[];
    if (bySlug[0]) return bySlug[0];
  }

  if (input.metadataChargeId) {
    const byId = (await sql`
      UPDATE public.charges
      SET
        status = 'paid',
        pey_transaction_id = COALESCE(${input.transactionId}, pey_transaction_id),
        paid_at = COALESCE(paid_at, ${input.paidAtIso}::timestamptz)
      WHERE id = ${input.metadataChargeId}::uuid
      RETURNING *
    `) as ChargeRow[];
    if (byId[0]) return byId[0];
  }

  return null;
}
