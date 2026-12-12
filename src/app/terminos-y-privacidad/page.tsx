import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Términos de Uso y Aviso de Privacidad",
  description:
    "Política de privacidad Zero-PII en calculadoras y Kit WhatsApp, manejo de entregables en Bóveda CoDi (Pey.mx), modelo libre de anuncios display y aviso legal orientativo de ComoCobrar.com.",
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
            Privacidad LFPDPPP // Zero-PII en herramientas locales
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
            1. Calculadoras y Kit WhatsApp: operación 100% Local-First (Zero-PII)
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Las calculadoras fiscales/de tarifas (<code className="font-mono">/calculadoras/*</code>
            ) y el Kit Anti-Incomodidad WhatsApp (<code className="font-mono">/herramientas/*</code>
            ) operan sin cuentas de usuario ni envío de datos a servidores propios. Los montos,
            conceptos, mensajes de cobranza y claves bancarias (CLABE) se procesan exclusivamente en
            tu navegador.
          </p>
          <p className="text-sm leading-relaxed text-[#475569]">
            Cuando activas la opción de conveniencia en la Ficha Visual de Cobro, tus datos de
            emisor se almacenan únicamente en el <code className="font-mono">localStorage</code> de
            tu propio dispositivo (<code className="font-mono">comocobrar_sender_prefs_v1</code>) y
            pueden eliminarse en un clic con el botón <strong>«Limpiar datos guardados»</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            2. Bóveda de Entregables con Cobro CoDi 0% (Pey.mx)
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Al crear voluntariamente una liga de cobro en{" "}
            <code className="font-mono">/nuevo</code>, <strong>ComoCobrar.com</strong> guarda
            únicamente los metadatos mínimos necesarios del cobro en{" "}
            <strong>Neon Postgres</strong> y el archivo adjunto en{" "}
            <strong>Vercel Blob Private Store</strong> para habilitar el pago CoDi vía{" "}
            <strong>Pey.mx</strong> sin requerir cuentas ni contraseñas.
          </p>
          <p className="text-sm leading-relaxed text-[#475569]">
            Antes de confirmarse el pago mediante webhook firmado criptográficamente (*Standard
            Webhooks*), la ruta privada del archivo y las URLs ocultas nunca se exponen al navegador
            del cliente. Los archivos marcados como demostración (<code className="font-mono">/demo</code>)
            pueden restablecerse o expirar de forma periódica.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            3. Transferencia voluntaria sin PII a CotizaGratis.com y Xiknal.com
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Cuando decides hacer clic en los enlaces hacia{" "}
            <strong>CotizaGratis.com</strong>, únicamente se envían parámetros comerciales genéricos
            saneados (concepto sin correos ni CLABEs, monto, moneda, IVA y régimen) mediante query
            parameters. Si solicitas acceso o utilizas <strong>Xiknal.com</strong>, aplica su aviso
            de privacidad conforme a la LFPDPPP:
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
            4. Modelo libre de anuncios display y enlaces contextuales
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            <strong>ComoCobrar.com</strong> no integra Google AdSense, banners publicitarios
            programáticos ni scripts de rastreo publicitario de terceros. El proyecto se sostiene
            como herramienta gratuita <em>Product-Led Growth (PLG)</em> de{" "}
            <strong>Xiknal Digital, S.A.S.</strong> y puede incluir enlaces contextuales
            claramente identificados a servicios o plataformas complementarias cuando aporten valor
            directo al usuario.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            5. Alcance informativo y exención de responsabilidad fiscal y legal
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Las calculadoras de tarifas, estimaciones de IVA, retenciones de ISR para RESICO o PFAE,
            comisiones de pasarelas de pago y guías sobre cobranza tienen un carácter estrictamente{" "}
            <strong>informativo y orientativo</strong>. Las tasas vigentes y supuestos particulares
            pueden variar según tu situación ante el SAT o contratos aplicables; verifica tus cifras
            con un contador público o asesor legal antes de emitir comprobantes fiscales CFDI o
            iniciar acciones legales.
          </p>
        </section>
      </article>
    </div>
  );
}
