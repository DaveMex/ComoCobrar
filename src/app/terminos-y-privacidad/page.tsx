import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Términos de Uso y Aviso de Privacidad",
  description:
    "Política de privacidad Zero-PII conforme a la LFPDPPP y aviso legal orientativo de ComoCobrar.com (familia Xiknal).",
  alternates: {
    canonical: "/terminos-y-privacidad",
  },
};

export default function TerminosYPrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569] transition-colors hover:text-[#0D1117]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver a ComoCobrar.com</span>
        </Link>
      </div>

      <article className="space-y-8 rounded-lg border border-[#CBD5E1] bg-white p-6 sm:p-10">
        <header className="space-y-3 border-b border-[#CBD5E1] pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-1 font-mono text-xs font-bold uppercase text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Zero-PII // Local-First
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-[#0D1117] sm:text-3xl">
            Términos de Uso y Aviso de Privacidad
          </h1>
          <p className="text-sm text-[#64748b]">
            Última actualización: Diciembre 2026 • Ecosistema Xiknal Digital, S.A.S.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            1. Operación 100% Local-First (Cero datos personales en servidor)
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            <strong>ComoCobrar.com</strong> no solicita registro de cuentas ni almacena en
            servidores propios los montos, conceptos, mensajes de cobranza ni claves bancarias
            (CLABE) que captures en sus calculadoras o herramientas visuales. Todos los cálculos y
            generación de fichas en formato PNG se ejecutan directamente en tu navegador.
          </p>
          <p className="text-sm leading-relaxed text-[#475569]">
            En caso de activar opciones locales de conveniencia, tus preferencias se guardan
            únicamente en el almacenamiento local (<code className="font-mono">localStorage</code>)
            de tu dispositivo, donde puedes borrarlas en cualquier momento.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            2. Transferencia voluntaria a propiedades de la familia Xiknal
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Cuando decides hacer clic en los botones de derivación hacia{" "}
            <strong>CotizaGratis.com</strong>, únicamente se pasan por URL parámetros comerciales
            genéricos (concepto, monto, moneda, tasa de IVA y régimen) sin datos personales
            identificables de tus clientes. Si solicitas acceso o utilizas{" "}
            <strong>Xiknal.com</strong>, aplica su aviso de privacidad conforme a la LFPDPPP:
          </p>
          <p>
            <a
              href="https://www.xiknal.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e73f11] underline underline-offset-4 hover:text-[#c9340c]"
            >
              <span>Consultar Aviso de Privacidad oficial de Xiknal.com</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            3. Alcance informativo y exención de responsabilidad fiscal y legal
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Las calculadoras de tarifas, estimaciones de IVA, retenciones de ISR para RESICO o PFAE,
            comisiones de pasarelas de pago y guías sobre cobranza o pagarés tienen un carácter
            estrictamente <strong>informativo y orientativo</strong>. Las tasas vigentes y supuestos
            particulares pueden variar según tu situación ante el SAT o contratos aplicables; verifica
            tus cifras con un contador público o asesor legal antes de emitir comprobantes fiscales
            o iniciar acciones legales.
          </p>
        </section>
      </article>
    </div>
  );
}
