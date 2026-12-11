export type ChargeStatus = "pending" | "awaiting_payment" | "paid" | "expired";
export type DeliveryType = "file" | "url";
export type PaymentMethod = "qr" | "push";

export interface TaxBreakdownSnapshot {
  regime: "RESICO" | "PFAE";
  subtotal: number;
  vatRate: number;
  vatAmount: number;
  retentionIsrAmount: number;
  retentionVatAmount: number;
  bankDepositNet: number;
}

export interface ChargeRow {
  id: string;
  slug: string;
  manage_token: string;
  title: string;
  description: string | null;
  creator_name: string;
  creator_email: string | null;
  amount_mxn: string | number;
  tax_breakdown: TaxBreakdownSnapshot | null;
  delivery_type: DeliveryType;
  storage_path: string | null;
  preview_storage_path: string | null;
  target_url: string | null;
  file_name: string | null;
  file_mime_type: string | null;
  file_size_bytes: string | number | null;
  status: ChargeStatus;
  pey_charge_id: string | null;
  pey_transaction_id: string | null;
  pey_num_ref: string | null;
  pey_payment_method: PaymentMethod | null;
  pey_qr_data: string | null;
  pey_qr_image: string | null;
  pey_expires_at: string | Date | null;
  paid_at: string | Date | null;
  is_demo: boolean;
  created_at: string | Date;
}

/**
 * Vista pública segura del cobro: nunca expone storage_path, target_url ni manage_token.
 */
export interface PublicChargeView {
  slug: string;
  title: string;
  description: string | null;
  creatorName: string;
  amountMxn: number;
  taxBreakdown: TaxBreakdownSnapshot | null;
  deliveryType: DeliveryType;
  fileName: string | null;
  fileMimeType: string | null;
  fileSizeBytes: number | null;
  hasPreview: boolean;
  status: ChargeStatus;
  peyPaymentMethod: PaymentMethod | null;
  peyQrImage: string | null;
  peyExpiresAt: string | null;
  peyTransactionId: string | null;
  peyNumRef: string | null;
  paidAt: string | null;
  isDemo: boolean;
  createdAt: string;
}

function toIsoOrNull(value: string | Date | null | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function toPublicChargeView(row: ChargeRow): PublicChargeView {
  const amountNum = Number(row.amount_mxn);
  const fileSizeNum =
    row.file_size_bytes !== null && row.file_size_bytes !== undefined
      ? Number(row.file_size_bytes)
      : null;

  return {
    slug: row.slug,
    title: row.title,
    description: row.description,
    creatorName: row.creator_name,
    amountMxn: Number.isFinite(amountNum) ? amountNum : 0,
    taxBreakdown: row.tax_breakdown ?? null,
    deliveryType: row.delivery_type,
    fileName: row.file_name,
    fileMimeType: row.file_mime_type,
    fileSizeBytes: fileSizeNum !== null && Number.isFinite(fileSizeNum) ? fileSizeNum : null,
    hasPreview: Boolean(row.preview_storage_path),
    status: row.status,
    peyPaymentMethod: row.pey_payment_method,
    peyQrImage: row.status === "paid" ? null : row.pey_qr_image,
    peyExpiresAt: toIsoOrNull(row.pey_expires_at),
    peyTransactionId: row.status === "paid" ? row.pey_transaction_id : null,
    peyNumRef: row.pey_num_ref,
    paidAt: toIsoOrNull(row.paid_at),
    isDemo: Boolean(row.is_demo),
    createdAt: toIsoOrNull(row.created_at) ?? new Date(0).toISOString(),
  };
}
