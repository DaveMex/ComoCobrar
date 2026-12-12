export type PaymentCardAccent = "#0D1117" | "#16A34A" | "#e73f11";
export type PaymentCardCurrency = "MXN" | "USD";

export interface PaymentCardData {
  issuerName: string;
  concept: string;
  amount: number;
  currency: PaymentCardCurrency;
  dueDate?: string;
  bankName: string;
  beneficiary: string;
  clabe: string;
  reference?: string;
  notes?: string;
  themeAccent: PaymentCardAccent;
}

export interface SenderPrefs {
  issuerName: string;
  bankName: string;
  beneficiary: string;
  clabe: string;
  themeAccent: PaymentCardAccent;
}

export const PAYMENT_CARD_STORAGE_KEY = "comocobrar_sender_prefs_v1";

export const MX_BANK_CODES: Readonly<Record<string, string>> = {
  "002": "Citibanamex / Banamex",
  "012": "BBVA México",
  "014": "Santander",
  "021": "HSBC",
  "030": "BanBajío",
  "036": "Inbursa",
  "042": "Mifel",
  "044": "Scotiabank",
  "058": "Banregio",
  "059": "Invex",
  "062": "Afirme",
  "072": "Banorte",
  "106": "Bank of America",
  "127": "Banco Azteca",
  "128": "Autobin / Kapit",
  "130": "Compartamos Banco",
  "132": "Multiva",
  "133": "Actinver",
  "137": "BanCoppel",
  "138": "Ualá / ABC Capital",
  "140": "Consubanco",
  "143": "CIBanco",
  "145": "Banco Base",
  "152": "Bancrea",
  "166": "Banco del Bienestar",
  "638": "Nu México",
  "646": "STP (Sistema de Transferencias y Pagos)",
  "659": "ASP Integra Opciones",
  "684": "Transfer",
  "699": "Fondeadora",
  "706": "Arcus",
  "710": "NVIO (Bitso)",
  "722": "Mercado Pago W",
  "723": "Cuenca",
  "728": "Spin by OXXO",
  "901": "CoDi Valida",
};

export function sanitizeClabe(input: string): string {
  return input.replace(/\D/g, "").slice(0, 18);
}

export function formatClabeBlocks(clabe: string): string {
  const digits = sanitizeClabe(clabe);
  if (!digits) return "";
  const parts: string[] = [];
  for (let i = 0; i < digits.length && parts.length < 4; i += 4) {
    parts.push(digits.slice(i, i + 4));
  }
  if (digits.length > 16) {
    parts.push(digits.slice(16, 18));
  }
  return parts.join(" ");
}

export interface ClabeValidationResult {
  digits: string;
  length: number;
  isComplete: boolean;
  isValidCheckDigit: boolean;
  detectedBank: string | null;
}

export function validateClabe(input: string): ClabeValidationResult {
  const digits = sanitizeClabe(input);
  const bankPrefix = digits.length >= 3 ? digits.slice(0, 3) : "";
  const detectedBank = bankPrefix ? MX_BANK_CODES[bankPrefix] ?? null : null;

  if (digits.length !== 18) {
    return {
      digits,
      length: digits.length,
      isComplete: false,
      isValidCheckDigit: false,
      detectedBank,
    };
  }

  const weights = [3, 7, 1];
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const product = (Number(digits[i]) * weights[i % 3]) % 10;
    sum += product;
  }
  const expectedControlDigit = (10 - (sum % 10)) % 10;
  const actualControlDigit = Number(digits[17]);

  return {
    digits,
    length: 18,
    isComplete: true,
    isValidCheckDigit: expectedControlDigit === actualControlDigit,
    detectedBank,
  };
}

export function formatCardAmount(amount: number, currency: PaymentCardCurrency): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  const formatted = new Intl.NumberFormat("es-MX", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
  return `$${formatted} ${currency}`;
}

const SHORT_MONTHS_ES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
] as const;

export function formatDueDateLabel(isoDate?: string): string {
  if (!isoDate) return "";
  const match = isoDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate.trim();
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11 || day < 1 || day > 31) {
    return isoDate.trim();
  }
  return `${day} ${SHORT_MONTHS_ES[monthIdx]} ${year}`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const clean = text.trim().replace(/\s+/g, " ");
  if (!clean) return [];
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        if (lines.length === maxLines) {
          return lines.map((line, idx) =>
            idx === maxLines - 1 ? `${line.slice(0, Math.max(0, line.length - 1))}…` : line
          );
        }
      }
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

/**
 * Renderiza la ficha visual en resolución 1080×1350 (vertical WhatsApp 4:5, HiDPI)
 * exclusivamente en navegador sin enviar datos bancarios a servidores.
 */
export function renderPaymentCardToCanvas(
  canvas: HTMLCanvasElement,
  data: PaymentCardData
): void {
  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const accent = data.themeAccent || "#16A34A";

  // Fondo exterior Swiss Precision Minimal
  ctx.fillStyle = "#F8FAFC";
  ctx.fillRect(0, 0, width, height);

  // Retícula sutil 36px
  ctx.strokeStyle = "rgba(203, 213, 225, 0.45)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Tarjeta principal blanca
  const pad = 64;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(pad, pad, cardW, cardH);

  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 3;
  ctx.strokeRect(pad, pad, cardW, cardH);

  // Barra superior de acento
  ctx.fillStyle = accent;
  ctx.fillRect(pad, pad, cardW, 20);

  const innerX = pad + 56;
  const innerW = cardW - 112;
  let y = pad + 88;

  // Etiqueta superior
  ctx.fillStyle = accent;
  ctx.font = "700 22px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("FICHA DE PAGO SPEI // MÉXICO", innerX, y);

  ctx.fillStyle = "#64748B";
  ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  const rightTag = "0% COMISIÓN";
  const rightTagW = ctx.measureText(rightTag).width;
  ctx.fillText(rightTag, innerX + innerW - rightTagW, y);

  y += 56;

  // Emisor
  ctx.fillStyle = "#475569";
  ctx.font = "600 24px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.fillText("EMISOR / PROVEEDOR", innerX, y);
  y += 42;
  ctx.fillStyle = "#0D1117";
  ctx.font = "700 40px ui-sans-serif, system-ui, -apple-system, sans-serif";
  const issuerLines = wrapCanvasText(ctx, data.issuerName || "Tu nombre o estudio", innerW, 2);
  for (const line of issuerLines) {
    ctx.fillText(line, innerX, y);
    y += 48;
  }

  y += 18;

  // Bloque destacado de monto
  const amountBoxH = 210;
  ctx.fillStyle = "#0D1117";
  ctx.fillRect(innerX, y, innerW, amountBoxH);

  ctx.fillStyle = "#94A3B8";
  ctx.font = "700 22px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("MONTO TOTAL A DEPOSITAR", innerX + 36, y + 54);

  const amountStr = formatCardAmount(data.amount, data.currency);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = amountStr.length > 14
    ? "700 58px ui-monospace, SFMono-Regular, Menlo, monospace"
    : "700 72px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(amountStr, innerX + 36, y + 144);

  const dueLabel = formatDueDateLabel(data.dueDate);
  if (dueLabel) {
    ctx.fillStyle = "#4ADE80";
    ctx.font = "700 22px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(`FECHA LÍMITE: ${dueLabel.toUpperCase()}`, innerX + 36, y + 186);
  }

  y += amountBoxH + 46;

  // Concepto
  ctx.fillStyle = "#475569";
  ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("CONCEPTO DEL SERVICIO", innerX, y);
  y += 38;
  ctx.fillStyle = "#0D1117";
  ctx.font = "600 32px ui-sans-serif, system-ui, -apple-system, sans-serif";
  const conceptLines = wrapCanvasText(ctx, data.concept || "Servicios profesionales", innerW, 2);
  for (const line of conceptLines) {
    ctx.fillText(line, innerX, y);
    y += 42;
  }

  y += 22;

  // Bloque SPEI / Banco / Beneficiario / CLABE
  const speiBoxH = data.reference?.trim() ? 350 : 284;
  ctx.fillStyle = "#F8FAFC";
  ctx.fillRect(innerX, y, innerW, speiBoxH);
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2;
  ctx.strokeRect(innerX, y, innerW, speiBoxH);

  let sy = y + 48;
  ctx.fillStyle = "#475569";
  ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("BANCO", innerX + 32, sy);
  ctx.fillText("TITULAR / BENEFICIARIO", innerX + 380, sy);

  sy += 38;
  ctx.fillStyle = "#0D1117";
  ctx.font = "700 28px ui-sans-serif, system-ui, -apple-system, sans-serif";
  ctx.fillText((data.bankName || "Banco en México").slice(0, 22), innerX + 32, sy);
  ctx.fillText((data.beneficiary || data.issuerName || "Titular").slice(0, 28), innerX + 380, sy);

  sy += 58;
  ctx.fillStyle = "#475569";
  ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("CLABE INTERBANCARIA (18 DÍGITOS)", innerX + 32, sy);

  sy += 52;
  ctx.fillStyle = accent === "#0D1117" ? "#0D1117" : accent;
  ctx.font = "700 40px ui-monospace, SFMono-Regular, Menlo, monospace";
  const clabeFormatted = formatClabeBlocks(data.clabe) || "0000 0000 0000 0000 00";
  ctx.fillText(clabeFormatted, innerX + 32, sy);

  if (data.reference?.trim()) {
    sy += 52;
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(`REFERENCIA SPEI: ${data.reference.trim().slice(0, 32)}`, innerX + 32, sy);
  }

  y += speiBoxH + 34;

  // Notas opcionales
  if (data.notes?.trim()) {
    ctx.fillStyle = "#475569";
    ctx.font = "500 24px ui-sans-serif, system-ui, -apple-system, sans-serif";
    const noteLines = wrapCanvasText(ctx, `Nota: ${data.notes.trim()}`, innerW, 2);
    for (const line of noteLines) {
      ctx.fillText(line, innerX, y);
      y += 34;
    }
  }

  // Pie de tarjeta
  const footerY = pad + cardH - 42;
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(innerX, footerY - 38);
  ctx.lineTo(innerX + innerW, footerY - 38);
  ctx.stroke();

  ctx.fillStyle = "#64748B";
  ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("Ficha creada gratis en ComoCobrar.com • by Xiknal", innerX, footerY);
}

export function loadSenderPrefs(): SenderPrefs | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PAYMENT_CARD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SenderPrefs>;
    const accent: PaymentCardAccent =
      parsed.themeAccent === "#0D1117" ||
      parsed.themeAccent === "#16A34A" ||
      parsed.themeAccent === "#e73f11"
        ? parsed.themeAccent
        : "#16A34A";
    return {
      issuerName: typeof parsed.issuerName === "string" ? parsed.issuerName : "",
      bankName: typeof parsed.bankName === "string" ? parsed.bankName : "",
      beneficiary: typeof parsed.beneficiary === "string" ? parsed.beneficiary : "",
      clabe: typeof parsed.clabe === "string" ? sanitizeClabe(parsed.clabe) : "",
      themeAccent: accent,
    };
  } catch {
    return null;
  }
}

export function saveSenderPrefs(prefs: SenderPrefs): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(
      PAYMENT_CARD_STORAGE_KEY,
      JSON.stringify({
        issuerName: prefs.issuerName,
        bankName: prefs.bankName,
        beneficiary: prefs.beneficiary,
        clabe: sanitizeClabe(prefs.clabe),
        themeAccent: prefs.themeAccent,
      })
    );
    return true;
  } catch {
    return false;
  }
}

export function clearSenderPrefs(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PAYMENT_CARD_STORAGE_KEY);
  } catch {
    // Ignorar errores en modo privado restringido
  }
}
