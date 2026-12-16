export type XiknalHandoffMode = "waitlist" | "direct";

export interface BuildXiknalUrlParams {
  utmMedium: "header" | "footer" | "tool" | "guide" | "modal" | "home" | "about" | "demo";
  triggerId: string;
  regime?: "626" | "612" | "605";
}

export interface BuildCotizaGratisUrlParams {
  concepto?: string;
  monto?: number;
  moneda?: "MXN" | "USD";
  iva?: 1 | 0;
  regimen?: "resico" | "pfae";
  plantillaSlug?: string;
  utmMedium?: string;
}

const DEFAULT_WAITLIST_URL = "https://www.xiknal.com/?waitlist=true";
const DEFAULT_APP_URL = "https://app.xiknal.com";
const DEFAULT_COTIZAGRATIS_URL = "https://cotizagratis.com";

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

/**
 * Limpia el concepto comercial para pre-llenado hacia CotizaGratis.com
 * garantizando que no viajen correos ni secuencias numéricas de 16–18 dígitos (CLABE/tarjeta).
 */
export function sanitizeNonPiiConcept(text: string): string {
  return text
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "")
    .replace(/\b(?:\d[\s-]?){16,18}\b/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 140)
    .trim();
}

export function getHandoffMode(): XiknalHandoffMode {
  return process.env.NEXT_PUBLIC_XIKNAL_HANDOFF_MODE === "direct" ? "direct" : "waitlist";
}

export function buildXiknalUrl({
  utmMedium,
  triggerId,
  regime,
}: BuildXiknalUrlParams): string {
  const mode = getHandoffMode();
  const baseRaw =
    mode === "direct"
      ? process.env.NEXT_PUBLIC_XIKNAL_APP_URL || DEFAULT_APP_URL
      : process.env.NEXT_PUBLIC_XIKNAL_WAITLIST_URL || DEFAULT_WAITLIST_URL;

  try {
    const parsed = new URL(baseRaw);
    if (mode === "waitlist" && !parsed.searchParams.has("waitlist")) {
      parsed.searchParams.set("waitlist", "true");
    }
    parsed.searchParams.set("utm_source", "comocobrar");
    parsed.searchParams.set("utm_medium", utmMedium);
    parsed.searchParams.set(
      "utm_campaign",
      mode === "direct" ? "direct_handoff" : "waitlist_early_access"
    );
    parsed.searchParams.set("trigger_id", triggerId);
    if (regime) {
      parsed.searchParams.set("regime", regime);
    }
    return parsed.toString();
  } catch {
    return DEFAULT_WAITLIST_URL;
  }
}

export function buildCotizaGratisUrl(params: BuildCotizaGratisUrlParams = {}): string {
  const base = stripTrailingSlash(
    process.env.NEXT_PUBLIC_COTIZAGRATIS_URL || DEFAULT_COTIZAGRATIS_URL
  );
  const path = params.plantillaSlug ? `/plantilla/${encodeURIComponent(params.plantillaSlug)}` : "/";

  try {
    const parsed = new URL(`${base}${path}`);
    if (params.concepto) {
      const cleanConcept = sanitizeNonPiiConcept(params.concepto);
      if (cleanConcept) {
        parsed.searchParams.set("concepto", cleanConcept);
      }
    }
    if (typeof params.monto === "number" && Number.isFinite(params.monto) && params.monto > 0) {
      parsed.searchParams.set("monto", String(Math.round(params.monto * 100) / 100));
    }
    if (params.moneda) {
      parsed.searchParams.set("moneda", params.moneda);
    }
    if (params.iva !== undefined) {
      parsed.searchParams.set("iva", String(params.iva));
    }
    if (params.regimen) {
      parsed.searchParams.set("regimen", params.regimen);
    }
    parsed.searchParams.set("utm_source", "comocobrar");
    if (params.utmMedium) {
      parsed.searchParams.set("utm_medium", params.utmMedium);
    }
    return parsed.toString();
  } catch {
    return DEFAULT_COTIZAGRATIS_URL;
  }
}
