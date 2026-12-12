import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, ShieldCheck } from "lucide-react";
import { XiknalIcon } from "@/components/XiknalIcon";
import { buildCotizaGratisUrl, buildXiknalUrl } from "@/lib/ecosystem";
import { serializeJsonLd } from "@/lib/security";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Acerca de ComoCobrar.com y Metodología Fiscal MX",
  description:
    "Conoce al equipo detrás de ComoCobrar.com (Xiknal Digital, S.A.S.), nuestra metodología transparente de cálculo RESICO/PFAE/SPEI y por qué operamos 100% libres de anuncios display.",
  alternates: {
    canonical: "/acerca",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "Acerca de ComoCobrar.com y Metodología",
      url: `${siteUrl}/acerca`,
      inLanguage: "es-MX",
      isPartOf: { "@id": `${siteUrl}/#webapp` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Acerca de", item: `${siteUrl}/acerca` },
      ],
    },
  ],
};

export default function AcercaPage() {
  const xiknalUrl = buildXiknalUrl({
    utmMedium: "about",
    triggerId: "about_page",
  });
  const cotizaUrl = buildCotizaGratisUrl({ utmMedium: "about" });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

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
          <span className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
            <XiknalIcon size={13} color="#16A34A" decorative />
            <span>Identidad Editorial // Ecosistema Xiknal</span>
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-[#0D1117] sm:text-3xl">
            Acerca de ComoCobrar.com y nuestra metodología
          </h1>
          <p className="text-sm leading-relaxed text-[#475569]">
            <strong>ComoCobrar.com</strong> es una suite gratuita desarrollada por{" "}
            <strong>Xiknal Digital, S.A.S.</strong> para ayudar a freelancers, consultores y
            prestadores de servicios en México a definir cuánto cobrar, calcular impuestos reales y
            recibir pagos sin perder margen en comisiones.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            1. Por qué operamos 100% libres de anuncios display
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Decidimos no mostrar banners publicitarios ni redes programáticas como Google AdSense.
            Cuando un profesional busca claridad sobre su tarifa, sus retenciones ante el SAT o
            genera un enlace CoDi para cobrar un trabajo, merece herramientas rápidas, limpias y sin
            rastreadores publicitarios de terceros. El proyecto se sostiene bajo un enfoque{" "}
            <em>Product-Led Growth (PLG)</em> conectando de forma natural con nuestras otras dos
            propiedades:
          </p>
          <ul className="grid gap-3 pt-2 sm:grid-cols-2">
            <li className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
              <strong className="block text-sm text-[#0D1117]">CotizaGratis.com</strong>
              Generador gratuito de cotizaciones y presupuestos profesionales en PDF en menos de 90
              segundos, sin cuentas ni marcas invasivas.{" "}
              <a
                href={cotizaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-semibold text-[#0D1117] underline underline-offset-4"
              >
                <span>Visitar CotizaGratis</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li className="rounded-md border border-[#fed7aa] bg-[#fff7ed] p-4 text-xs leading-relaxed text-[#475569]">
              <strong className="block text-sm text-[#0D1117]">Xiknal.com</strong>
              Sistema operativo integral para cerrar contratos digitales SHA-256, conciliar pagos
              SPEI 0% / tarjeta y timbrar facturas CFDI 4.0 ante el SAT.{" "}
              <a
                href={xiknalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-semibold text-[#c9340c] underline underline-offset-4"
              >
                <span>Conocer Xiknal</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[#0D1117]">
            2. Metodología de cálculo fiscal y financiero en México
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Todo el motor matemático se ejecuta mediante funciones deterministas auditadas con
            pruebas unitarias y redondeo bancario exacto a 2 decimales:
          </p>
          <ul className="space-y-2 text-sm text-[#475569]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
              <span>
                <strong>Retenciones México (Subtotal como base):</strong> RESICO Persona Física
                (`1.25%` retención ISR a Persona Moral) y PFAE / Honorarios (`10%` retención ISR a
                Persona Moral), más retención de `2/3` partes de IVA (`10.6667%` cuando aplica IVA
                `16%`).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
              <span>
                <strong>Comisiones reales de pasarelas + IVA:</strong> Incluye el `16%` de IVA
                sobre las comisiones de Stripe México, Mercado Pago, PayPal México y Clip al
                comparar frente a SPEI / CoDi `0%` y en el cálculo inverso (<em>Gross-Up</em>).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
              <span>
                <strong>Validación bancaria y Bóveda CoDi:</strong> Validación local del dígito
                verificador Banxico en CLABEs de `18` dígitos y pagos CoDi en tiempo real mediante la
                API de <strong>Pey.mx</strong> con verificación criptográfica <em>Standard Webhooks</em>.
              </span>
            </li>
          </ul>
        </section>

        <section className="rounded-lg border border-[#a7f3d0] bg-[#ecfdf5]/70 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" aria-hidden="true" />
            <div className="space-y-1 text-xs leading-relaxed text-[#065f46] sm:text-sm">
              <p className="font-bold">Compromiso editorial y contacto oficial</p>
              <p>
                Nuestras calculadoras y guías son herramientas educativas y de apoyo operativo; no
                sustituyen asesoría contable ni legal particular ante el SAT o tribunales mercantiles.
                Si detectas una actualización en tasas o deseas proponer mejoras, contáctanos a
                través de{" "}
                <a
                  href="https://www.xiknal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4"
                >
                  xiknal.com
                </a>{" "}
                o consulta nuestro{" "}
                <Link href="/terminos-y-privacidad" className="font-semibold underline underline-offset-4">
                  Aviso de Privacidad
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
