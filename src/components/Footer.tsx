import React from "react";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { XiknalIcon } from "./XiknalIcon";
import { buildCotizaGratisUrl, buildXiknalUrl } from "@/lib/ecosystem";

export function Footer() {
  const xiknalFooterUrl = buildXiknalUrl({
    utmMedium: "footer",
    triggerId: "footer_link",
  });
  const cotizaGratisFooterUrl = buildCotizaGratisUrl({ utmMedium: "footer" });

  return (
    <footer className="border-t border-[#CBD5E1] bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <div className="flex items-baseline gap-0.5 text-lg font-extrabold tracking-tight text-[#0D1117]">
            <span>ComoCobrar</span>
            <span className="font-mono text-[#e73f11]">.com</span>
          </div>
          <p className="inline-flex items-start gap-2 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#475569]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
            <span>
              100% Local-First: tus cálculos, mensajes y CLABE nunca salen de tu navegador.
            </span>
          </p>
          <div>
            <Link
              href="/terminos-y-privacidad"
              className="text-xs font-medium text-[#475569] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#0D1117]"
            >
              Términos de uso y aviso de privacidad
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
            Herramientas y guías
          </h2>
          <ul className="space-y-2 text-sm text-[#475569]">
            <li>
              <Link href="/nuevo" className="transition-colors hover:text-[#0D1117]">
                Bóveda de entregables CoDi 0%
              </Link>
            </li>
            <li>
              <Link href="/#calculadoras" className="transition-colors hover:text-[#0D1117]">
                Calculadoras fiscales y de tarifas
              </Link>
            </li>
            <li>
              <Link
                href="/herramientas/mensajes-cobro-whatsapp"
                className="transition-colors hover:text-[#0D1117]"
              >
                Mensajes de cobro WhatsApp
              </Link>
            </li>
            <li>
              <Link
                href="/herramientas/ficha-visual-cobro"
                className="transition-colors hover:text-[#0D1117]"
              >
                Ficha visual de cobro (PNG)
              </Link>
            </li>
            <li>
              <Link href="/#guias" className="transition-colors hover:text-[#0D1117]">
                Guías por oficio y escenario
              </Link>
            </li>
            <li>
              <Link
                href="/como-cobrar/por-spei-sin-comisiones"
                className="transition-colors hover:text-[#0D1117]"
              >
                Guía de pagos SPEI 0%
              </Link>
            </li>
            <li>
              <Link href="/acerca" className="transition-colors hover:text-[#0D1117]">
                Acerca de y metodología
              </Link>
            </li>
            <li>
              <Link href="/terminos-y-privacidad" className="transition-colors hover:text-[#0D1117]">
                Términos y privacidad
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
            Familia Xiknal
          </h2>
          <ul className="space-y-2 text-sm text-[#475569]">
            <li>
              <a
                href={xiknalFooterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#e73f11] transition-colors hover:text-[#c9340c]"
              >
                <XiknalIcon size={14} color="#16A34A" decorative />
                <span>Xiknal.com — Contratos, SPEI 0% y CFDI 4.0</span>
                <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={cotizaGratisFooterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#0D1117] transition-colors hover:text-[#e73f11]"
              >
                <span>CotizaGratis.com — Cotizaciones PDF gratis</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <p className="pt-2 font-mono text-xs text-[#64748b]">
            © 2026 Xiknal Digital, S.A.S. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
