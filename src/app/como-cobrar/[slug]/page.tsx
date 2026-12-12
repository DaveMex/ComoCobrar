import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileText,
  Info,
  Lock,
} from "lucide-react";
import { GuideEmbeddedTool } from "@/components/guides/GuideEmbeddedTool";
import { XiknalIcon } from "@/components/XiknalIcon";
import { buildCotizaGratisUrl, buildXiknalUrl, getHandoffMode } from "@/lib/ecosystem";
import { getAllGuideSlugs, getGuideBySlug } from "@/lib/guides/catalog";
import { serializeJsonLd } from "@/lib/security";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com").replace(/\/$/, "");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guía no encontrada" };
  }

  const pagePath = `/como-cobrar/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.metaDescription,
    keywords: [guide.targetKeyword, "cómo cobrar méxico", "xiknal", "comocobrar"],
    alternates: {
      canonical: pagePath,
    },
    openGraph: {
      title: `${guide.title} — ComoCobrar.com`,
      description: guide.metaDescription,
      url: `${siteUrl}${pagePath}`,
      locale: "es_MX",
      type: "article",
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const pageUrl = `${siteUrl}/como-cobrar/${guide.slug}`;
  const handoffMode = getHandoffMode();

  const cotizaUrl = buildCotizaGratisUrl({
    plantillaSlug: guide.cotizaGratisSlug,
    concepto: guide.defaultConcept ?? guide.title,
    monto: guide.defaultAmount,
    utmMedium: "guide",
  });

  const xiknalUrl = buildXiknalUrl({
    utmMedium: "guide",
    triggerId: guide.xiknalTriggerId,
    regime: guide.xiknalRegime,
  });

  const nuevoVaultUrl = `/nuevo${
    guide.defaultAmount && guide.defaultAmount <= 8000
      ? `?monto=${encodeURIComponent(String(guide.defaultAmount))}&concepto=${encodeURIComponent(
          (guide.defaultConcept ?? guide.title).slice(0, 80)
        )}`
      : ""
  }`;

  const relatedGuides = guide.relatedSlugs
    .map((s) => getGuideBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: guide.h1,
        description: guide.metaDescription,
        inLanguage: "es-MX",
        step: guide.howToSteps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.detail,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Guías", item: `${siteUrl}/#guias` },
          { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* Cabecera de Guía */}
      <section className="grid-lines border-b border-[#CBD5E1] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#64748b]"
          >
            <Link href="/" className="font-medium transition-colors hover:text-[#0D1117]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/#guias" className="font-medium transition-colors hover:text-[#0D1117]">
              Guías México
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#0D1117]">{guide.title}</span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
              {guide.category === "oficio"
                ? "Guía por Oficio // Sincronizada con CotizaGratis"
                : "Guía Situacional // Cobranza y Fiscal México"}
            </span>

            <h1 className="text-2xl font-bold tracking-tight text-[#0D1117] sm:text-4xl">
              {guide.h1}
            </h1>

            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              {guide.introSummary}
            </p>

            <dl className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-md border border-[#CBD5E1] bg-white px-4 py-3">
                <dt className="font-mono text-[11px] uppercase text-[#64748b]">
                  Referencia en México
                </dt>
                <dd className="font-mono-data mt-0.5 text-sm font-bold text-[#0D1117]">
                  {guide.priceRangeMx}
                </dd>
              </div>
              <div className="rounded-md border border-[#CBD5E1] bg-white px-4 py-3">
                <dt className="font-mono text-[11px] uppercase text-[#64748b]">
                  Esquema recomendado
                </dt>
                <dd className="mt-0.5 text-xs font-bold text-[#0D1117]">
                  {guide.recommendedAdvanceScheme}
                </dd>
              </div>
              <div className="rounded-md border border-[#a7f3d0] bg-[#ecfdf5]/70 px-4 py-3">
                <dt className="font-mono text-[11px] uppercase text-[#15803D]">
                  Cobro directo sin tarjeta
                </dt>
                <dd className="font-mono-data mt-0.5 text-sm font-bold text-[#15803D]">
                  CoDi / SPEI 0% Comisión
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Herramienta Interactiva Incrustada Above the Fold */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
              Herramienta interactiva // Úsala sin registro
            </span>
            <h2 className="text-xl font-bold text-[#0D1117]">
              Calcula o prepara tu cobro ahora mismo
            </h2>
          </div>
        </div>

        <GuideEmbeddedTool guide={guide} />

        {/* Triple Puente PLG Sin Anuncios Display */}
        <section
          aria-label="Siguientes pasos del ecosistema"
          className="mt-10 grid gap-4 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-5 lg:grid-cols-3"
        >
          <div className="flex flex-col justify-between gap-3 rounded-md border border-[#a7f3d0] bg-white p-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#15803D]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Paso rápido • CoDi 0%
              </span>
              <h3 className="text-sm font-bold text-[#0D1117]">
                Protege tu entrega con Bóveda CoDi
              </h3>
              <p className="text-xs leading-relaxed text-[#475569]">
                Sube tu entregable o enlace privado y libéralo en automático al recibir pago vía
                Pey.mx (hasta $8,000 MXN sin comisiones).
              </p>
            </div>
            <Link
              href={nuevoVaultUrl}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-[#16A34A] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#15803D]"
            >
              <span>Crear cobro CoDi gratis</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-md border border-[#CBD5E1] bg-white p-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#475569]">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Paso formal • PDF gratis
              </span>
              <h3 className="text-sm font-bold text-[#0D1117]">
                Genera tu cotización en CotizaGratis.com
              </h3>
              <p className="text-xs leading-relaxed text-[#475569]">
                Convierte este presupuesto en un documento PDF limpio en menos de 90 segundos,
                sin registro ni marcas intrusivas.
              </p>
            </div>
            <a
              href={cotizaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-[#0D1117] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e293b]"
            >
              <span>
                {guide.cotizaGratisSlug ? "Abrir plantilla PDF" : "Crear cotización PDF"}
              </span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-md border border-[#fed7aa] bg-[#fff7ed] p-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#c9340c]">
                <XiknalIcon size={13} color="#16A34A" decorative />
                <span>{handoffMode === "direct" ? "Cierre con Xiknal" : "Xiknal • Acceso Anticipado"}</span>
              </span>
              <h3 className="text-sm font-bold text-[#0D1117]">{guide.xiknalPitchTitle}</h3>
              <p className="text-xs leading-relaxed text-[#475569]">
                {guide.xiknalPitchDescription}
              </p>
            </div>
            <a
              href={xiknalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-[#e73f11] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c9340c]"
            >
              <XiknalIcon size={14} color="#ffffff" decorative />
              <span>
                {handoffMode === "direct" ? "Continuar en Xiknal" : "Solicitar acceso a Xiknal"}
              </span>
            </a>
          </div>
        </section>

        {/* Contenido Editorial Estructurado */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Modelos y rangos */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0D1117]">
                Modelos y rangos habituales en México
              </h2>
              <div className="table-wrapper">
                <table className="responsive-table">
                  <thead>
                    <tr>
                      <th scope="col">Esquema / Paquete</th>
                      <th scope="col">Rango orientativo</th>
                      <th scope="col">Cuándo usarlo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.pricingModels.map((item) => (
                      <tr key={item.model}>
                        <th scope="row">{item.model}</th>
                        <td data-label="Rango" className="font-mono-data font-bold text-[#15803D]">
                          {item.typicalRangeMxn}
                        </td>
                        <td data-label="Uso" className="text-[#475569]">
                          {item.whenToUse}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Paso a paso (HowTo) */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0D1117]">
                Cómo estructurar y cobrar paso a paso
              </h2>
              <ol className="space-y-3">
                {guide.howToSteps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-lg border border-[#CBD5E1] bg-white p-4"
                  >
                    <span className="font-mono-data flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0D1117] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-[#0D1117]">{step.title}</h3>
                      <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Preguntas Frecuentes */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0D1117]">Preguntas frecuentes</h2>
              <div className="space-y-3">
                {guide.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-lg border border-[#CBD5E1] bg-white p-5"
                  >
                    <h3 className="text-sm font-bold text-[#0D1117] sm:text-base">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Barra lateral: Checklist, Errores y Guías Relacionadas */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-[#CBD5E1] bg-white p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
                Checklist anti-impago
              </h2>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#475569]">
                {guide.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#CBD5E1] bg-white p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#c9340c]">
                Errores frecuentes a evitar
              </h2>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#475569]">
                {guide.commonMistakes.map((mistake) => (
                  <li key={mistake} className="flex items-start gap-2">
                    <AlertTriangle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e73f11]"
                      aria-hidden="true"
                    />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedGuides.length > 0 && (
              <div className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
                  Guías relacionadas
                </h2>
                <ul className="mt-3 space-y-2">
                  {relatedGuides.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={`/como-cobrar/${rel.slug}`}
                        className="flex items-center justify-between gap-2 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117]"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#64748b]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Aviso orientativo */}
        <aside className="mt-10 flex items-start gap-3 rounded-lg border border-[#CBD5E1] bg-[#F1F5F9]/70 p-4 text-xs leading-relaxed text-[#475569]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
          <p>
            {guide.orientativeLegalNote ??
              "Aviso orientativo: Los rangos comerciales, porcentajes fiscales y recomendaciones de cobranza de esta guía son informativos para México. Valida los supuestos particulares de tu régimen ante el SAT o contrato aplicable con tu contador o asesor legal."}{" "}
            <Link href="/acerca" className="font-semibold text-[#0D1117] underline underline-offset-4">
              Conoce nuestra metodología
            </Link>
            .
          </p>
        </aside>
      </section>
    </div>
  );
}
