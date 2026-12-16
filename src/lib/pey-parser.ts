export const CODI_RECOMMENDED_MAX_MXN = 8000;

export interface ParsedPeyWebhook {
  isPaymentReceived: boolean;
  eventType: string;
  peyChargeId: string | null;
  transactionId: string | null;
  amount: number | null;
  numRef: string | null;
  metadataSlug: string | null;
  metadataChargeId: string | null;
  paidAtIso: string;
}

export function sanitizeCodiConcept(text: string): string {
  const normalized = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 .,#/_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return "Cobro ComoCobrar";
  return normalized.slice(0, 40).trim();
}

function asString(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }
  return null;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function parsePeyPaymentWebhook(rawPayload: unknown): ParsedPeyWebhook {
  const payload = asRecord(rawPayload) ?? {};
  const dataObj = asRecord(payload.data);
  const source = dataObj ?? payload;

  const eventType =
    asString(payload.type) ?? asString(payload.eventType) ?? asString(source.type) ?? "unknown";

  const isPaymentReceived =
    eventType === "codi.qr.payment_received" ||
    eventType === "codi.pn.payment_received" ||
    eventType.endsWith(".payment_received");

  const peyChargeId =
    asString(source.codiQrId) ??
    asString(source.codiPnId) ??
    asString(source.qrId) ??
    asString(source.pnId) ??
    asString(source.chargeId) ??
    asString(source.id);

  const transactionId =
    asString(source.transactionId) ??
    asString(source.claveRastreo) ??
    asString(source.trackingKey);

  const rawAmount = Number(source.amount);
  const amount = Number.isFinite(rawAmount) ? rawAmount : null;

  const numRef = asString(source.numRef);
  const metadata = asRecord(source.metadata) ?? asRecord(payload.metadata);
  const metadataSlug = metadata ? asString(metadata.slug) : null;
  const metadataChargeId = metadata ? asString(metadata.charge_id) ?? asString(metadata.chargeId) : null;

  let paidAtIso = new Date().toISOString();
  const datePaidRaw = source.datePaid ?? payload.datePaid;
  if (typeof datePaidRaw === "number" && Number.isFinite(datePaidRaw) && datePaidRaw > 0) {
    const ms = datePaidRaw < 10_000_000_000 ? datePaidRaw * 1000 : datePaidRaw;
    const d = new Date(ms);
    if (!Number.isNaN(d.getTime())) {
      paidAtIso = d.toISOString();
    }
  } else if (typeof datePaidRaw === "string" && datePaidRaw.trim()) {
    const d = new Date(datePaidRaw);
    if (!Number.isNaN(d.getTime())) {
      paidAtIso = d.toISOString();
    }
  }

  return {
    isPaymentReceived,
    eventType,
    peyChargeId,
    transactionId,
    amount,
    numRef,
    metadataSlug,
    metadataChargeId,
    paidAtIso,
  };
}

/**
 * Extrae el mensaje de error legible desde respuestas JSON planas o anidadas de la API de Pey.
 */
export function extractPeyErrorMessage(json: Record<string, unknown>, fallback: string): string {
  if (typeof json.message === "string" && json.message.trim()) {
    return json.message.trim();
  }

  if (typeof json.error === "string" && json.error.trim()) {
    return json.error.trim();
  }

  if (json.error && typeof json.error === "object" && !Array.isArray(json.error)) {
    const nested = json.error as Record<string, unknown>;
    const msg = typeof nested.message === "string" ? nested.message.trim() : "";
    const type = typeof nested.type === "string" ? nested.type.trim() : "";
    if (msg) {
      return type ? `[${type}] ${msg}` : msg;
    }
  }

  return fallback;
}
