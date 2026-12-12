import React from "react";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import { XiknalIcon } from "@/components/XiknalIcon";
import { AdSenseSlot } from "@/components/monetization/AdSenseSlot";
import {
  buildCotizaGratisUrl,
  buildXiknalUrl,
  getHandoffMode,
  type BuildCotizaGratisUrlParams,
} from "@/lib/ecosystem";

interface EcosystemCtaBarProps {
  cotizaGratis?: BuildCotizaGratisUrlParams;
  xiknalTriggerId: string;
  xiknalRegime?: "626" | "612" | "605";
  xiknalTitle: string;
  xiknalDescription: string;
}

export function EcosystemCtaBar({
  cotizaGratis,
  xiknalTriggerId,
  xiknalRegime,
  xiknalTitle,
  xiknalDescription,
}: EcosystemCtaBarProps) {
  const handoffMode = getHandoffMode();
  const xiknalUrl = buildXiknalUrl({
    utmMedium: "tool",
    triggerId: xiknalTriggerId,
    regime: xiknalRegime,
  });
  const cotizaUrl = cotizaGratis
    ? buildCotizaGratisUrl({ ...cotizaGratis, utmMedium: "tool" })
    : null;

  return (
    <div className="space-y-4">
      {cotizaUrl && (
        <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#CBD5E1] bg-white p-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Siguiente paso // Cotización PDF
            </span>
            <p className="text-sm font-semibold text-[#0D1117]">
              ¿Ya tienes el monto listo? Mándalo como cotización formal sin registro.
            </p>
          </div>
          <a
            href={cotizaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#0D1117] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Crear cotización PDF con este monto</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#fed7aa] bg-[#fff7ed] p-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c9340c]">
            <XiknalIcon size={13} color="#16A34A" decorative />
            <span>
              {handoffMode === "direct" ? "Cierre completo con Xiknal" : "Xiknal • Acceso Anticipado"}
            </span>
          </span>
          <h3 className="text-base font-bold text-[#0D1117]">{xiknalTitle}</h3>
          <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">{xiknalDescription}</p>
        </div>

        <a
          href={xiknalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#e73f11] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c9340c]"
        >
          <XiknalIcon size={15} color="#ffffff" decorative />
          <span>
            {handoffMode === "direct" ? "Continuar en Xiknal" : "Solicitar acceso prioritario"}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <AdSenseSlot slot="tool_below_cta" format="horizontal" />
    </div>
  );
}
