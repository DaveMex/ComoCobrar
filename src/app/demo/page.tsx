import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ChevronRight,
  Code2,
  ExternalLink,
  FileText,
  FolderLock,
  Layers,
  MessageSquare,
  PlayCircle,
  Presentation,
  Server,
  ShieldCheck,
} from "lucide-react";
import { DemoLauncher } from "@/components/vault/DemoLauncher";
import { XiknalIcon } from "@/components/XiknalIcon";
import { buildCotizaGratisUrl, buildXiknalUrl } from "@/lib/ecosystem";

export const metadata: Metadata = {
  title: "Demo en Vivo CoDi ($1.00 MXN) y Dossier — Hackatón pey.build",
  description:
    "Prueba el desbloqueo automático de entregables por CoDi ($1.00 MXN vía Pey.mx) y explora cómo ComoCobrar conecta adquisición PLG gratuita con el ecosistema Xiknal.",
  alternates: {
    canonical: "/demo",
  },
};

const KEY_PEY_FILES = [
  "src/lib/pey.ts",
  "src/lib/pey-parser.ts",
  "src/app/api/charges/[slug]/pay/route.ts",
  "src/app/api/webhooks/pey/route.ts",
  "src/app/api/charges/[slug]/download/route.ts",
];

export default function DemoPage() {
  const cotizaUrl = buildCotizaGratisUrl({ utmMedium: "demo" });
  const xiknalUrl = buildXiknalUrl({
    utmMedium: "demo",
    triggerId: "demo_ecosystem",
  });

  return (
    <div>
      <section className="grid-lines border-b border-[#CBD5E1] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="mb-4 flex items-center gap-1.5 text-xs text-[#64748b]"
          >
            <Link href="/" className="font-medium hover:text-[#0D1117]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#0D1117]">Demo en vivo ($1 MXN)</span>
          </nav>

          <div className="max-w-3xl space-y-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-[#0D1117] sm:text-4xl">
              Demo Interactiva para Evaluadores
            </h1>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              Prueba sin registrarte el flujo completo de creación, cobro CoDi vía Pey y liberación
              automática de un entregable digital, junto con la arquitectura técnica y el encaje
              dentro del ecosistema Xiknal.
            </p>
            <div className="pt-1">
              <a
                href="#video-demo"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117]"
              >
                <PlayCircle className="h-3.5 w-3.5 text-[#e73f11]" aria-hidden="true" />
                <span>Ver video demo (pago real CoDi + desbloqueo)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Bloque principal de prueba inmediata ($1.00 MXN) */}
        <div className="space-y-3">
          <DemoLauncher />
          <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-[#64748b]">
            Nota operativa para revisores: esta instancia ejecuta llamadas reales contra{" "}
            <code className="font-mono text-[#0D1117]">https://api.pey.mx</code> utilizando la
            cuenta de pruebas de activación inmediata de Pey mientras concluye el alta de la CLABE
            titular ante Banxico.
          </p>
        </div>

        {/* Video Demo nativo en CDN de Vercel */}
        <section
          id="video-demo"
          aria-labelledby="video-demo-heading"
          className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#CBD5E1] pb-4">
            <div className="space-y-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#e73f11]">
                Recorrido en Video // Pago Real CoDi
              </span>
              <h2
                id="video-demo-heading"
                className="text-xl font-bold tracking-tight text-[#0D1117] sm:text-2xl"
              >
                Video Demo: Cobro CoDi y Desbloqueo Automático
              </h2>
            </div>
            <a
              href="/media/comocobrar-demo-codi.mp4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117]"
            >
              <span>Abrir MP4</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-md border border-[#CBD5E1] bg-[#0D1117]">
            <video
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-[#0D1117]"
            >
              <source src="/media/comocobrar-demo-codi.mp4#t=0.5" type="video/mp4" />
              Tu navegador no soporta reproducción de video HTML5. Puedes{" "}
              <a href="/media/comocobrar-demo-codi.mp4" className="underline">
                descargar el video demo aquí
              </a>
              .
            </video>
          </div>

          <div className="grid gap-3 text-xs text-[#475569] sm:grid-cols-3">
            <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3">
              <strong className="block font-mono text-[11px] uppercase text-[#0D1117]">
                1. Entrega protegida (HTTP 403)
              </strong>
              <span>El archivo permanece bloqueado en el servidor antes de confirmar el pago.</span>
            </div>
            <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3">
              <strong className="block font-mono text-[11px] uppercase text-[#0D1117]">
                2. Escaneo CoDi de $1.00 MXN
              </strong>
              <span>Pago real desde app bancaria mexicana contra la API en producción de Pey.</span>
            </div>
            <div className="rounded-md border border-[#a7f3d0] bg-[#ecfdf5]/70 p-3 text-[#065f46]">
              <strong className="block font-mono text-[11px] uppercase">
                3. Desbloqueo en vivo por webhook
              </strong>
              <span>Confirmación criptográfica y descarga habilitada al instante sin recargar.</span>
            </div>
          </div>
        </section>

        {/* Sección 1: Ruta de evaluación en 2 minutos + Impacto económico */}
        <section
          aria-labelledby="ruta-evaluacion-heading"
          className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#CBD5E1] pb-4">
            <div className="space-y-1">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#64748b]">
                Dossier de Evaluación // 2 Minutos
              </span>
              <h2
                id="ruta-evaluacion-heading"
                className="text-xl font-bold tracking-tight text-[#0D1117] sm:text-2xl"
              >
                Ruta rápida más allá del demo de $1.00 MXN
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-1 font-mono text-xs font-semibold text-[#065f46]">
              100% Product-Led Growth · 0% Anuncios
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Link
              href="/calculadoras/impuestos-resico-retenciones"
              className="group flex flex-col justify-between rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-5 transition-colors hover:border-[#0D1117]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#e73f11]">01 · FLUJO PLG → PEY</span>
                  <Calculator className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#0D1117]">
                  Calculadora RESICO a Bóveda
                </h3>
                <p className="text-xs leading-relaxed text-[#475569]">
                  Calcula retenciones reales en México y pulsa{" "}
                  <strong>&ldquo;Cobrar con Bóveda CoDi&rdquo;</strong> para saltar a{" "}
                  <code className="font-mono">/nuevo</code> con el neto exacto ya pre-llenado.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0D1117] group-hover:text-[#e73f11]">
                <span>Probar flujo conectado</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/nuevo"
              className="group flex flex-col justify-between rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-5 transition-colors hover:border-[#0D1117]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#e73f11]">02 · CREA TU COBRO</span>
                  <FolderLock className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#0D1117]">
                  Sube un archivo o enlace propio
                </h3>
                <p className="text-xs leading-relaxed text-[#475569]">
                  Genera un enlace <code className="font-mono">/p/[slug]</code> personalizado con
                  archivo almacenado en Blob privado o URL protegida hasta confirmar el SPEI/CoDi.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0D1117] group-hover:text-[#e73f11]">
                <span>Abrir creador de bóveda</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <div className="flex flex-col justify-between rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#16A34A]">
                    03 · MOTOR ORGÁNICO MX
                  </span>
                  <MessageSquare className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#0D1117]">
                  Adquisición sin pauta publicitaria
                </h3>
                <p className="text-xs leading-relaxed text-[#475569]">
                  Herramientas gratuitas y 12 guías SEO por oficio que atraen freelancers y los
                  conducen a cobrar mediante CoDi.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                <Link
                  href="/herramientas/ficha-visual-cobro"
                  className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[#0D1117] hover:border-[#0D1117]"
                >
                  Ficha CLABE PNG
                </Link>
                <Link
                  href="/herramientas/mensajes-cobro-whatsapp"
                  className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[#0D1117] hover:border-[#0D1117]"
                >
                  Kit WhatsApp
                </Link>
                <Link
                  href="/como-cobrar/diseno-grafico"
                  className="rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[#0D1117] hover:border-[#0D1117]"
                >
                  12 Guías MX
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-3 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:grid-cols-2 sm:items-center">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                Impacto económico en cobro promedio ($10,000.00 MXN)
              </p>
              <p className="text-xs leading-relaxed text-[#475569]">
                Además de ahorrar comisiones de tarjeta, retener el entregable con verificación{" "}
                <code className="font-mono">HTTP 403</code> elimina el riesgo de impago y
                contracargos.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded border border-[#CBD5E1] bg-white p-3">
                <span className="block text-[#64748b]">Pasarela tarjeta (+IVA)</span>
                <strong className="font-mono-data mt-0.5 block text-base text-[#0D1117]">
                  ~$439.43 MXN
                </strong>
                <span className="text-[11px] text-[#64748b]">costo por cobro</span>
              </div>
              <div className="rounded border border-[#a7f3d0] bg-[#ecfdf5] p-3">
                <span className="block font-medium text-[#065f46]">CoDi vía Pey</span>
                <strong className="font-mono-data mt-0.5 block text-base text-[#16A34A]">
                  $0.00 MXN
                </strong>
                <span className="text-[11px] text-[#065f46]">liquidación SPEI 24/7</span>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 2: Ecosistema Xiknal (3 etapas sin solapamiento) */}
        <section
          aria-labelledby="ecosistema-xiknal-heading"
          className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-6 sm:p-8"
        >
          <div className="space-y-2 border-b border-[#CBD5E1] pb-4">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              <XiknalIcon size={13} color="#16A34A" decorative />
              <span>Ecosistema Completo // Sin Solapamiento</span>
            </span>
            <h2
              id="ecosistema-xiknal-heading"
              className="text-xl font-bold tracking-tight text-[#0D1117] sm:text-2xl"
            >
              Cómo entra ComoCobrar + Pey de lleno en el ecosistema Xiknal
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[#475569]">
              ComoCobrar no es un experimento aislado: es la pieza intermedia de adquisición y
              cobro inmediato que transforma búsquedas orgánicas de freelancers y PyMEs en
              transacciones CoDi reales dentro de Pey y las escala hacia facturación CFDI 4.0.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-5">
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold uppercase text-[#64748b]">
                  Etapa 01 · Captación
                </span>
                <h3 className="text-base font-bold text-[#0D1117]">CotizaGratis.com</h3>
                <p className="text-xs leading-relaxed text-[#475569]">
                  Generador gratuito de cotizaciones y presupuestos en PDF en 90 segundos, sin
                  registro. Prepara la propuesta comercial antes de acordar el pago.
                </p>
              </div>
              <a
                href={cotizaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0D1117] underline underline-offset-4"
              >
                <span>Visitar CotizaGratis</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-md border-2 border-[#16A34A] bg-[#ecfdf5]/40 p-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase text-[#16A34A]">
                    Etapa 02 · Aquí entra Pey
                  </span>
                  <Layers className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#0D1117]">ComoCobrar.com + Pey</h3>
                <p className="text-xs leading-relaxed text-[#334155]">
                  Calcula el monto neto con impuestos MX, entrega mensaje de cobro por WhatsApp y
                  protege la entrega final con QR/Push CoDi y desbloqueo automático por webhook.
                </p>
              </div>
              <span className="mt-4 inline-flex w-fit items-center rounded bg-[#16A34A] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                Capa de Cobro CoDi 0%
              </span>
            </div>

            <div className="flex flex-col justify-between rounded-md border border-[#fed7aa] bg-[#fff7ed]/60 p-5">
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold uppercase text-[#c9340c]">
                  Etapa 03 · Sistema Operativo
                </span>
                <h3 className="text-base font-bold text-[#0D1117]">Xiknal.com</h3>
                <p className="text-xs leading-relaxed text-[#475569]">
                  Escala el flujo completo con contratos digitales SHA-256, conciliación bancaria
                  automatizada y timbrado fiscal CFDI 4.0 ante el SAT para recurrencia B2B.
                </p>
              </div>
              <a
                href={xiknalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#c9340c] underline underline-offset-4"
              >
                <span>Explorar Xiknal</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Sección 3: Arquitectura técnica Pey + Recursos del Jurado */}
        <div className="grid gap-6 lg:grid-cols-5">
          <section
            aria-labelledby="arquitectura-pey-heading"
            className="space-y-4 rounded-lg border border-[#CBD5E1] bg-white p-6 lg:col-span-3"
          >
            <div className="flex items-center gap-2 border-b border-[#CBD5E1] pb-3">
              <Server className="h-4 w-4 text-[#0D1117]" aria-hidden="true" />
              <h2
                id="arquitectura-pey-heading"
                className="text-lg font-bold tracking-tight text-[#0D1117]"
              >
                Arquitectura de Integración con Pey
              </h2>
            </div>

            <ul className="space-y-3 text-xs leading-relaxed text-[#475569] sm:text-sm">
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                  aria-hidden="true"
                />
                <span>
                  <strong>API CoDi en tiempo real:</strong> Generación de QR dinámico con imagen
                  PNG (<code className="font-mono text-xs">POST /codi/qr</code>) y notificaciones
                  Push a celular de 10 dígitos (
                  <code className="font-mono text-xs">POST /codi/pn</code>) con reutilización
                  controlada e idempotencia.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                  aria-hidden="true"
                />
                <span>
                  <strong>Webhook criptográfico endurecido:</strong>{" "}
                  <code className="font-mono text-xs">POST /api/webhooks/pey</code> verifica firma{" "}
                  <em>Standard Webhooks</em> (<code className="font-mono text-xs">whsec_*</code>),
                  valida monto mínimo esperado en MXN y registra{" "}
                  <code className="font-mono text-xs">webhook_events</code> en Neon Postgres para
                  evitar reprocesos.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                  aria-hidden="true"
                />
                <span>
                  <strong>Custodia privada de entregables:</strong> Los archivos residen en{" "}
                  <strong>Vercel Blob Private Store</strong>. El endpoint de descarga responde{" "}
                  <code className="font-mono text-xs">HTTP 403</code> mientras el estado no sea{" "}
                  <code className="font-mono text-xs">paid</code>, y la vista del comprador se
                  desbloquea por polling en vivo sin recargar.
                </span>
              </li>
            </ul>

            <div className="space-y-2 border-t border-[#CBD5E1] pt-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                Módulos clave en el repositorio
              </p>
              <div className="flex flex-wrap gap-1.5">
                {KEY_PEY_FILES.map((file) => (
                  <code
                    key={file}
                    className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-1 font-mono text-[11px] text-[#0D1117]"
                  >
                    {file}
                  </code>
                ))}
              </div>
            </div>
          </section>

          <aside
            aria-labelledby="recursos-jurado-heading"
            className="flex flex-col justify-between space-y-4 rounded-lg border border-[#CBD5E1] bg-[#0D1117] p-6 text-white lg:col-span-2"
          >
            <div className="space-y-4">
              <div className="space-y-1 border-b border-white/15 pb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                  Material Complementario
                </span>
                <h2 id="recursos-jurado-heading" className="text-lg font-bold tracking-tight">
                  Decks de Xiknal y Código Fuente
                </h2>
              </div>

              <div className="space-y-2.5">
                <a
                  href="https://www.xiknal.com/pitch-deck.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-md border border-white/15 bg-white/5 p-3.5 transition-colors hover:border-[#16A34A] hover:bg-white/10"
                >
                  <div className="flex items-start gap-3">
                    <Presentation
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold">Pitch Deck — Xiknal</p>
                      <p className="text-xs text-slate-300">
                        Visión comercial, mercado MX y estrategia PLG del ecosistema.
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href="https://www.xiknal.com/tech-deck.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-md border border-white/15 bg-white/5 p-3.5 transition-colors hover:border-[#16A34A] hover:bg-white/10"
                >
                  <div className="flex items-start gap-3">
                    <FileText
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#e73f11]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold">Tech Deck — Xiknal</p>
                      <p className="text-xs text-slate-300">
                        Arquitectura de producto, infraestructura y seguridad integral.
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href="https://github.com/DaveMex/ComoCobrar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-md border border-white/15 bg-white/5 p-3.5 transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  <div className="flex items-start gap-3">
                    <Code2
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-200"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold">Repositorio GitHub — ComoCobrar</p>
                      <p className="text-xs text-slate-300">
                        Next.js 16, TypeScript, Neon Postgres, Vercel Blob y 25 pruebas unitarias.
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="border-t border-white/15 pt-3 text-[11px] leading-relaxed text-slate-400">
              Stack verificado: TypeScript estricto, cero anuncios display, CSP estricta y validación
              criptográfica de webhooks en producción.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
