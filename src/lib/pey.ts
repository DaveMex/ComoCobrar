import QRCode from "qrcode";
import { Webhook } from "standardwebhooks";
import { sanitizeCodiConcept } from "./pey-parser.ts";

const DEFAULT_PEY_API_URL = "https://api.pey.mx";
const DEFAULT_EXPIRATION_SECONDS = 600; // 10 minutos (mínimo permitido en CoDi Pey: 360s)

export function isPeyConfigured(): boolean {
  return Boolean(process.env.PEY_API_KEY?.trim());
}

export function isPeyWebhookConfigured(): boolean {
  return Boolean(process.env.PEY_WEBHOOK_SECRET?.trim());
}

function getPeyConfig() {
  const apiUrl = (process.env.PEY_API_URL || DEFAULT_PEY_API_URL).replace(/\/+$/, "");
  const apiKey = process.env.PEY_API_KEY?.trim();
  const bankAccountId = process.env.PEY_BANK_ACCOUNT_ID?.trim() || undefined;

  if (!apiKey) {
    throw new Error("PEY_API_KEY no está configurada.");
  }

  return { apiUrl, apiKey, bankAccountId };
}

function normalizeQrImage(rawImage: unknown): string | null {
  if (typeof rawImage !== "string") return null;
  const trimmed = rawImage.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("data:image/")) return trimmed;
  return `data:image/png;base64,${trimmed}`;
}

export interface CreateCodiQrParams {
  amountMxn: number;
  concept: string;
  numRef: string;
  expirationSeconds?: number;
  metadata?: Record<string, string>;
}

export interface CreateCodiQrResult {
  peyChargeId: string;
  qrData: string | null;
  qrImage: string | null;
  expiresAtIso: string;
  numRef: string;
}

export async function createPeyCodiQr(params: CreateCodiQrParams): Promise<CreateCodiQrResult> {
  const { apiUrl, apiKey, bankAccountId } = getPeyConfig();
  const expiration = Math.max(360, params.expirationSeconds ?? DEFAULT_EXPIRATION_SECONDS);

  const body: Record<string, unknown> = {
    amount: Math.round(params.amountMxn * 100) / 100,
    concept: sanitizeCodiConcept(params.concept),
    expiration,
    numRef: params.numRef,
    generateImage: true,
    metadata: params.metadata ?? {},
  };

  if (bankAccountId) {
    body.bankAccountId = bankAccountId;
  }

  const response = await fetch(`${apiUrl}/codi/qr`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });

  const text = await response.text();
  let json: Record<string, unknown> = {};
  try {
    json = JSON.parse(text) as Record<string, unknown>;
  } catch {
    json = {};
  }

  if (!response.ok) {
    const errMsg =
      (typeof json.message === "string" && json.message) ||
      (typeof json.error === "string" && json.error) ||
      `Error HTTP ${response.status} al crear QR CoDi en Pey.`;
    throw new Error(errMsg);
  }

  const peyChargeId =
    (typeof json.id === "string" && json.id) ||
    (typeof json.codiQrId === "string" && json.codiQrId) ||
    "";

  if (!peyChargeId) {
    throw new Error("La API de Pey no devolvió un identificador de cobro QR.");
  }

  const qrData = typeof json.qrData === "string" ? json.qrData : null;
  let qrImage = normalizeQrImage(json.qrImage);

  if (!qrImage && qrData) {
    qrImage = await QRCode.toDataURL(qrData, {
      errorCorrectionLevel: "M",
      margin: 2,
      width: 320,
    });
  }

  const expiresAtIso = new Date(Date.now() + expiration * 1000).toISOString();

  return {
    peyChargeId,
    qrData,
    qrImage,
    expiresAtIso,
    numRef: (typeof json.numRef === "string" && json.numRef) || params.numRef,
  };
}

export interface CreateCodiPushParams {
  phoneNumber: string;
  amountMxn: number;
  concept: string;
  numRef: string;
  expirationSeconds?: number;
  metadata?: Record<string, string>;
}

export interface CreateCodiPushResult {
  peyChargeId: string;
  expiresAtIso: string;
  numRef: string;
}

export async function createPeyCodiPush(
  params: CreateCodiPushParams
): Promise<CreateCodiPushResult> {
  const cleanPhone = params.phoneNumber.replace(/\D/g, "");
  if (!/^\d{10}$/.test(cleanPhone)) {
    throw new Error("El número celular para CoDi Push debe tener exactamente 10 dígitos.");
  }

  const { apiUrl, apiKey, bankAccountId } = getPeyConfig();
  const expiration = Math.max(360, params.expirationSeconds ?? DEFAULT_EXPIRATION_SECONDS);

  const body: Record<string, unknown> = {
    phoneNumber: cleanPhone,
    amount: Math.round(params.amountMxn * 100) / 100,
    concept: sanitizeCodiConcept(params.concept),
    expiration,
    numRef: params.numRef,
    metadata: params.metadata ?? {},
  };

  if (bankAccountId) {
    body.bankAccountId = bankAccountId;
  }

  const response = await fetch(`${apiUrl}/codi/pn`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });

  const text = await response.text();
  let json: Record<string, unknown> = {};
  try {
    json = JSON.parse(text) as Record<string, unknown>;
  } catch {
    json = {};
  }

  if (!response.ok) {
    const errMsg =
      (typeof json.message === "string" && json.message) ||
      (typeof json.error === "string" && json.error) ||
      `Error HTTP ${response.status} al enviar notificación Push CoDi en Pey.`;
    throw new Error(errMsg);
  }

  const peyChargeId =
    (typeof json.id === "string" && json.id) ||
    (typeof json.codiPnId === "string" && json.codiPnId) ||
    "";

  if (!peyChargeId) {
    throw new Error("La API de Pey no devolvió un identificador de notificación Push.");
  }

  const expiresAtIso = new Date(Date.now() + expiration * 1000).toISOString();

  return {
    peyChargeId,
    expiresAtIso,
    numRef: (typeof json.numRef === "string" && json.numRef) || params.numRef,
  };
}

export function verifyPeyWebhookSignature(
  rawBody: string,
  headers: Headers
): { webhookId: string; payload: unknown } {
  const secret = process.env.PEY_WEBHOOK_SECRET?.trim();
  if (!secret) {
    throw new Error("PEY_WEBHOOK_SECRET no está configurado.");
  }

  const webhookId = headers.get("webhook-id") || "";
  const webhookTimestamp = headers.get("webhook-timestamp") || "";
  const webhookSignature = headers.get("webhook-signature") || "";

  if (!webhookId || !webhookTimestamp || !webhookSignature) {
    throw new Error("Faltan encabezados requeridos de Standard Webhooks.");
  }

  const wh = new Webhook(secret);
  const verifiedPayload = wh.verify(rawBody, {
    "webhook-id": webhookId,
    "webhook-timestamp": webhookTimestamp,
    "webhook-signature": webhookSignature,
  });

  return { webhookId, payload: verifiedPayload };
}
