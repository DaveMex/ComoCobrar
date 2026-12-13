import crypto from "node:crypto";

const ACTIVE_DANGEROUS_MIME_PREFIXES = [
  "text/html",
  "application/xhtml+xml",
  "image/svg+xml",
  "text/javascript",
  "application/javascript",
  "application/x-javascript",
  "text/ecmascript",
  "text/xml",
  "application/xml",
  "multipart/",
];

const PRIVATE_IPV4_REGEX =
  /^(?:0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/;

/**
 * Valida magic bytes reales de vistas previas permitidas (WebP o PNG).
 * Rechaza SVG, HTML, JS o tipos MIME falsificados.
 */
export function detectSafePreviewMime(buffer: Buffer): "image/webp" | "image/png" | null {
  if (buffer.byteLength < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  const isPng =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a;
  if (isPng) return "image/png";

  // WebP: "RIFF" (0..3) + "WEBP" (8..11)
  const isWebp =
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP";
  if (isWebp) return "image/webp";

  return null;
}

/**
 * Neutraliza MIME activos/scriptables al servir descargas desde la bóveda privada.
 */
export function getSafeDownloadContentType(rawMime?: string | null): string {
  if (!rawMime) return "application/octet-stream";
  const baseMime = rawMime.split(";")[0]?.trim().toLowerCase() ?? "";
  if (!baseMime || !/^[a-z0-9.+-]+\/[a-z0-9.+-]+$/.test(baseMime)) {
    return "application/octet-stream";
  }
  if (ACTIVE_DANGEROUS_MIME_PREFIXES.some((prefix) => baseMime.startsWith(prefix))) {
    return "application/octet-stream";
  }
  return baseMime;
}

/**
 * Permite únicamente URLs HTTPS públicas (rechaza http, credenciales, localhost e IPs privadas).
 */
export function isSafePublicHttpsUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2048) return false;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }

  if (parsed.protocol !== "https:") return false;
  if (parsed.username || parsed.password) return false;

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || !host.includes(".")) return false;
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return false;
  }

  if (PRIVATE_IPV4_REGEX.test(host)) return false;

  if (
    host === "::1" ||
    host === "::" ||
    host.startsWith("fe80:") ||
    host.startsWith("fc") ||
    host.startsWith("fd")
  ) {
    return false;
  }

  return true;
}

/**
 * Comparación en tiempo constante para secretos/tokens en URL.
 */
export function timingSafeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isValidEmailFormat(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * Escapa `<` como `\u003c` al inyectar JSON-LD dentro de etiquetas `<script>`.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Verifica que el monto reportado por el webhook de pago cubra el monto esperado del cobro.
 */
export function isWebhookAmountAcceptable(
  paidAmount: number | null,
  expectedAmountMxn: number
): boolean {
  if (
    paidAmount === null ||
    !Number.isFinite(paidAmount) ||
    paidAmount <= 0 ||
    !Number.isFinite(expectedAmountMxn) ||
    expectedAmountMxn <= 0
  ) {
    return false;
  }
  return paidAmount >= expectedAmountMxn - 0.01;
}
