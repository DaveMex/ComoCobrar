import crypto from "node:crypto";
import { get, put } from "@vercel/blob";

export const MAX_DIRECT_FILE_BYTES = 4 * 1024 * 1024; // 4 MB (seguro bajo el límite 4.5 MB de Vercel)
export const BUILTIN_DEMO_STORAGE_PATH = "builtin:demo-pack";

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export function generateSlug(title: string): string {
  const base = title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 36);

  const suffix = crypto.randomBytes(4).toString("hex");
  return base ? `${base}-${suffix}` : `entrega-${suffix}`;
}

export function generateManageToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

export function generateNumRef(): string {
  // 1 a 7 dígitos conforme al patrón ^[0-9]{1,7}$ de api.pey.mx
  const num = crypto.randomInt(100000, 9999999);
  return String(num);
}

export function sanitizeFilename(filename: string): string {
  const cleaned = filename
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_{2,}/g, "_")
    .slice(0, 100);
  return cleaned || "entregable.bin";
}

export async function uploadPrivateDeliverable(
  slug: string,
  fileName: string,
  body: Buffer | Blob,
  contentType: string
): Promise<string> {
  const safeName = sanitizeFilename(fileName);
  const blob = await put(`deliverables/${slug}/${safeName}`, body, {
    access: "private",
    addRandomSuffix: true,
    contentType: contentType || "application/octet-stream",
  });
  return blob.pathname;
}

export async function uploadWatermarkedPreview(
  slug: string,
  body: Buffer | Blob,
  contentType = "image/webp"
): Promise<string> {
  const ext = contentType === "image/png" ? "png" : "webp";
  const blob = await put(`previews/${slug}/preview.${ext}`, body, {
    access: "private",
    addRandomSuffix: true,
    contentType,
  });
  return blob.pathname;
}

export async function readPrivateBlob(pathname: string) {
  return get(pathname, { access: "private" });
}

/**
 * Genera en memoria un PDF válido y limpio para la demostración oficial de $1.00 MXN
 * sin depender de ningún archivo externo en Blob.
 */
export function buildBuiltinDemoDeliverablePdf(): Buffer {
  const lines = [
    "ComoCobrar.com - Boveda de Entregas Protegidas CoDi",
    "Comprobante y Guia Rapida de Liberacion Instantanea (Demo Hackaton Mexico)",
    "",
    "Felicidades: este archivo estaba protegido en la boveda y se desbloqueo",
    "automaticamente tras recibir el webhook firmado de pago CoDi via api.pey.mx.",
    "",
    "Beneficios demostrados en flujo real:",
    "1. 0% de comision por pasarela de tarjetas (ahorro directo frente a 3.6%-4.5% + IVA).",
    "2. Cero validacion manual de capturas de pantalla por WhatsApp.",
    "3. Cero contracargos y conciliacion automatica con clave de rastreo Banxico.",
    "4. Compatible con el ecosistema Xiknal.com para contratos digitales y CFDI 4.0.",
  ];

  const streamOps = [
    "BT",
    "/F1 14 Tf",
    "54 740 Td",
    `(${lines[0]}) Tj`,
    "/F1 10 Tf",
    "0 -20 Td",
    `(${lines[1]}) Tj`,
    "0 -26 Td",
  ];

  for (let i = 3; i < lines.length; i += 1) {
    streamOps.push(`(${lines[i]}) Tj`);
    streamOps.push("0 -16 Td");
  }
  streamOps.push("ET");

  const streamContent = streamOps.join("\n");

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}
