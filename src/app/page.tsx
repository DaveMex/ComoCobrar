import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CreditCard,
  DollarSign,
  ExternalLink,
  FileImage,
  Lock,
  MessageSquareText,
  QrCode,
  Receipt,
  Sparkles,
} from "lucide-react";
import { XiknalIcon } from "@/components/XiknalIcon";
import { buildCotizaGratisUrl, buildXiknalUrl, getHandoffMode } from "@/lib/ecosystem";

const CALCULATORS = [
  {
    id: "tarifa-freelance",
    href: "/calculadoras/tarifa-freelance",
    title: "Tarifa Freelance (Hora y Proyecto)",
    description:
      "Calcula cuánto cobrar por hora, día o proyecto cubriendo gastos fijos, horas facturables reales y margen.",
    badge: "Disponible",
    icon: Calculator,
  },
  {
    id: "impuestos-resico",
    href: "/calculadoras/impuestos-resico-retenciones",
    title: "Impuestos México: RESICO / PFAE y Retenciones",
    description:
      "Convierte de subtotal a neto depositado en banco o calcula inverso (Gross-Up) con IVA 16% y retenciones ISR/IVA.",
    badge: "Disponible",
    icon: Receipt,
  },
  {
    id: "comisiones-pasarelas",
    href: "/calculadoras/comisiones-pasarelas",
    title: "Comparador de Pasarelas vs SPEI 0%",
    description:
      "Compara comisiones reales más IVA de Stripe, Mercado Pago, PayPal y Clip frente a transferencia SPEI directa.",
    badge: "Disponible",
    icon: CreditCard,
  },
  {
    id: "cobrar-dolares",
    href: "/calculadoras/cobrar-en-dolares",
    title: "Cobrar en Dólares desde México",
    description:
      "Estima tu neto real en MXN considerando spread cambiario, comisiones de Wise/PayPal/SWIFT y exportación 0% IVA.",
    badge: "Disponible",
    icon: DollarSign,
  },
] as const;

const WHATSAPP_TOOLS = [
  {
    id: "mensajes-whatsapp",
    href: "/herramientas/mensajes-cobro-whatsapp",
    title: "Generador de Mensajes de Cobro (WhatsApp y Correo)",
    description:
      "18 plantillas editables para pedir anticipo, entregar proyecto y recordar pagos vencidos en tono cercano, profesional o firme.",
    badge: "Disponible",
    icon: MessageSquareText,
  },
  {
    id: "ficha-visual",
    href: "/herramientas/ficha-visual-cobro",
    title: "Generador de Ficha Visual de Cobro (PNG)",
    description:
      "Crea una tarjeta descargable con monto, concepto, fecha límite y CLABE validada lista para compartir por WhatsApp, 100% en tu navegador.",
    badge: "Disponible",
    icon: FileImage,
  },
] as const;

const PROFESSION_GUIDES = [
  {
    slug: "diseno-grafico",
    title: "Diseño gráfico y branding",
    rateHint: "$8,000 – $45,000 MXN",
  },
  {
    slug: "desarrollo-web",
    title: "Desarrollo web y software",
    rateHint: "$15,000 – $90,000 MXN",
  },
  {
    slug: "fotografia-y-video",
    title: "Fotografía y video",
    rateHint: "$6,000 – $35,000 MXN",
  },
  {
    slug: "marketing-digital",
    title: "Marketing digital y redes",
    rateHint: "$9,000 – $40,000 MXN/mes",
  },
  {
    slug: "arquitectura-y-planos",
    title: "Arquitectura y planos",
    rateHint: "$250 – $650 MXN/m²",
  },
  {
    slug: "remodelacion-y-albanileria",
    title: "Remodelación y albañilería",
    rateHint: "Por volumen o m²",
  },
] as const;

const SITUATIONAL_GUIDES = [
  { slug: "por-spei-sin-comisiones", title: "Cómo cobrar por SPEI sin comisiones" },
  { slug: "con-resico-y-retenciones", title: "Cómo cobrar en RESICO con retenciones" },
  { slug: "en-dolares-desde-mexico", title: "Cómo cobrar en dólares desde México" },
  { slug: "anticipo-por-whatsapp", title: "Cómo pedir anticipo por WhatsApp" },
  { slug: "factura-vencida-sin-perder-cliente", title: "Cómo cobrar una factura vencida" },
  { slug: "un-pagare-en-mexico", title: "Cómo cobrar un pagaré en México" },
] as const;

export default function HomePage() {
  const handoffMode = getHandoffMode();
  const xiknalHomeUrl = buildXiknalUrl({
    utmMedium: "home",
    triggerId: "home_ecosystem_strip",
  });
  const cotizaGratisHomeUrl = buildCotizaGratisUrl({ utmMedium: "home" });

  return (
    <div>
      {/* Hero Swiss Precision Minimal */}
      <section className="grid-lines border-b border-[#CBD5E1] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
              MÉXICO // BÓVEDA CODI 0% COMISIÓN + CALCULADORAS
            </span>

            <h1 className="text-3xl font-bold tracking-tight text-[#0D1117] sm:text-5xl sm:leading-[1.1]">
              Cobra tus entregables vía CoDi y libéralos al instante al recibir el pago.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Sube tu archivo o enlace privado, calcula el monto con RESICO/IVA, envía una liga
              limpia por WhatsApp y deja que el webhook CoDi (API de Pey) desbloquee la entrega sin
              comisiones de tarjeta ni capturas de SPEI.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/nuevo"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#e73f11] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#c9340c]"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Crear entrega protegida</span>
              </Link>
              <Link
                href="/demo"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#0D1117] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
              >
                <QrCode className="h-4 w-4" aria-hidden="true" />
                <span>Probar demo real ($1 MXN)</span>
              </Link>
              <Link
                href="/#calculadoras"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117] hover:bg-[#F1F5F9]"
              >
                <Calculator className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                <span>Calculadoras MX</span>
              </Link>
            </div>

            <dl className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
              <div className="rounded-md border border-[#CBD5E1] bg-white px-4 py-3">
                <dt className="font-mono text-xs uppercase text-[#64748b]">Transferencia directa</dt>
                <dd className="font-mono-data mt-0.5 text-sm font-bold text-[#15803D]">
                  0% Comisión SPEI
                </dd>
              </div>
              <div className="rounded-md border border-[#CBD5E1] bg-white px-4 py-3">
                <dt className="font-mono text-xs uppercase text-[#64748b]">Cero fricción</dt>
                <dd className="font-mono-data mt-0.5 text-sm font-bold text-[#0D1117]">
                  &lt; 30 seg Sin registro
                </dd>
              </div>
              <div className="rounded-md border border-[#CBD5E1] bg-white px-4 py-3">
                <dt className="font-mono text-xs uppercase text-[#64748b]">Zero-PII</dt>
                <dd className="font-mono-data mt-0.5 text-sm font-bold text-[#0D1117]">
                  100% Privado en navegador
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Pilar A: Calculadoras */}
      <section id="calculadoras" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#e73f11]">
              Pilar 01 // Pricing e Impuestos México
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#0D1117]">
              Calculadoras de Tarifas, Retenciones y Comisiones
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {CALCULATORS.map((calc) => {
            const Icon = calc.icon;
            return (
              <Link
                key={calc.id}
                href={calc.href}
                className="group flex flex-col justify-between rounded-lg border border-[#CBD5E1] bg-white p-6 transition-colors hover:border-[#0D1117]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#CBD5E1] bg-[#F1F5F9] text-[#0D1117]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#15803D]">
                      {calc.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0D1117] group-hover:text-[#e73f11]">
                    {calc.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">{calc.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D1117] group-hover:text-[#e73f11]">
                  <span>Abrir calculadora</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Pilar B: Kit Anti-Incomodidad WhatsApp */}
      <section
        id="kit-whatsapp"
        className="border-y border-[#CBD5E1] bg-[#F1F5F9]/70 py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-1.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
              Pilar 02 // Cobranza sin fricción
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#0D1117]">
              Kit Anti-Incomodidad para Cobrar por WhatsApp
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {WHATSAPP_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-lg border border-[#CBD5E1] bg-white p-6 transition-colors hover:border-[#0D1117]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#a7f3d0] bg-[#ecfdf5] text-[#15803D]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#15803D]">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#0D1117] group-hover:text-[#15803D]">
                      {tool.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{tool.description}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D1117] group-hover:text-[#15803D]">
                    <span>Abrir herramienta</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pilar C: Hub de Guías pSEO */}
      <section id="guias" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
            <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
            Pilar 03 // Guías Prácticas México
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1117]">
            Cómo cobrar por oficio y escenario
          </h2>
          <p className="max-w-2xl text-sm text-[#475569]">
            Guías paso a paso con herramienta interactiva incrustada y sincronización 1:1 con las
            plantillas PDF de CotizaGratis.com.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-[#CBD5E1] bg-white p-6">
            <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-[#475569]">
              6 Oficios sincronizados con CotizaGratis
            </h3>
            <ul className="divide-y divide-[#CBD5E1]">
              {PROFESSION_GUIDES.map((guide) => (
                <li
                  key={guide.slug}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <Link
                    href={`/como-cobrar/${guide.slug}`}
                    className="group min-w-0 flex-1"
                  >
                    <p className="text-sm font-semibold text-[#0D1117] group-hover:text-[#15803D]">
                      Cómo cobrar {guide.title.toLowerCase()}
                    </p>
                    <p className="font-mono-data text-xs text-[#64748b]">
                      Rango MX: {guide.rateHint}
                    </p>
                  </Link>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/como-cobrar/${guide.slug}`}
                      className="inline-flex items-center gap-1 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-1.5 text-xs font-semibold text-[#15803D] transition-colors hover:border-[#16A34A]"
                    >
                      <span>Ver guía</span>
                    </Link>
                    <a
                      href={buildCotizaGratisUrl({
                        plantillaSlug: guide.slug,
                        utmMedium: "home_guides",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117]"
                    >
                      <span>Plantilla PDF</span>
                      <ExternalLink className="h-3 w-3 text-[#64748b]" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#CBD5E1] bg-white p-6">
            <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-[#475569]">
              6 Guías situacionales clave en México
            </h3>
            <ul className="divide-y divide-[#CBD5E1]">
              {SITUATIONAL_GUIDES.map((guide) => (
                <li key={guide.slug} className="py-1 first:pt-0 last:pb-0">
                  <Link
                    href={`/como-cobrar/${guide.slug}`}
                    className="group flex items-center justify-between gap-3 py-2"
                  >
                    <span className="text-sm font-medium text-[#0D1117] group-hover:text-[#15803D]">
                      {guide.title}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#475569] group-hover:bg-[#ecfdf5] group-hover:text-[#15803D]">
                      <span>Leer guía</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Funnel Strip del Ecosistema */}
      <section className="border-t border-[#CBD5E1] bg-[#0D1117] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#e73f11]">
                Ecosistema Xiknal
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Del cálculo al cobro formal en tres pasos
              </h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-white/15 bg-white/5 p-6">
              <span className="font-mono text-xs font-bold text-[#e73f11]">01</span>
              <h3 className="mt-2 text-lg font-semibold">Calcula en ComoCobrar.com</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Define tu tarifa exacta, calcula retenciones RESICO/PFAE y evita perder en
                comisiones o mensajes incómodos.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/5 p-6">
              <div>
                <span className="font-mono text-xs font-bold text-[#e73f11]">02</span>
                <h3 className="mt-2 text-lg font-semibold">Cotiza en CotizaGratis.com</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Transforma ese monto en una cotización PDF profesional sin registro en menos de 90
                  segundos.
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={cotizaGratisHomeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  <span>Abrir CotizaGratis.com</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[#e73f11]/60 bg-[#e73f11]/10 p-6">
              <div>
                <span className="font-mono text-xs font-bold text-[#e73f11]">03</span>
                <h3 className="mt-2 text-lg font-semibold">
                  Firma, cobra SPEI 0% y factura CFDI 4.0 en Xiknal.com
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Propuestas interactivas, contrato electrónico SHA-256, cobro SPEI sin comisión y
                  timbrado ante el SAT.
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={xiknalHomeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#e73f11] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#c9340c]"
                >
                  <XiknalIcon size={15} color="#ffffff" decorative />
                  <span>
                    {handoffMode === "direct"
                      ? "Ir a Xiknal.com"
                      : "Solicitar acceso anticipado"}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
