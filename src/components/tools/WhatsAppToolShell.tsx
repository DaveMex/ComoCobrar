import React from "react";
import Link from "next/link";
import { ChevronRight, Lock, ShieldCheck } from "lucide-react";

const WHATSAPP_TOOL_TABS = [
  {
    href: "/herramientas/mensajes-cobro-whatsapp",
    label: "Mensajes de Cobro (18 plantillas)",
  },
  {
    href: "/herramientas/ficha-visual-cobro",
    label: "Ficha Visual de Cobro (PNG)",
  },
] as const;

interface WhatsAppToolShellProps {
  currentPath: (typeof WHATSAPP_TOOL_TABS)[number]["href"];
  badge: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function WhatsAppToolShell({
  currentPath,
  badge,
  title,
  subtitle,
  children,
}: WhatsAppToolShellProps) {
  return (
    <div>
      <section className="grid-lines border-b border-[#CBD5E1] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="mb-4 flex items-center gap-1.5 text-xs text-[#64748b]"
          >
            <Link href="/" className="font-medium transition-colors hover:text-[#0D1117]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/#kit-whatsapp"
              className="font-medium transition-colors hover:text-[#0D1117]"
            >
              Kit WhatsApp
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#0D1117]">{title}</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
              {badge}
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-[#0D1117] sm:text-4xl">
              {title}
            </h1>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">{subtitle}</p>
          </div>

          <nav aria-label="Herramientas del Kit WhatsApp" className="mt-6 flex flex-wrap gap-2">
            {WHATSAPP_TOOL_TABS.map((tab) => {
              const isCurrent = tab.href === currentPath;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? "border-[#0D1117] bg-[#0D1117] text-white"
                      : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0D1117] hover:text-[#0D1117]"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}

            <Link
              href="/nuevo"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-3.5 py-2 text-xs font-semibold text-[#15803D] transition-colors hover:border-[#16A34A]"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>¿Cobrar entregable con CoDi 0%?</span>
            </Link>
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {children}

        <aside className="mt-10 flex items-start gap-3 rounded-lg border border-[#a7f3d0] bg-[#ecfdf5]/70 p-4 text-xs leading-relaxed text-[#065f46]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
          <p>
            <strong>100% Local-First y Zero-PII:</strong> Todo el Kit WhatsApp (mensajes y Ficha
            Visual PNG en Canvas) se procesa exclusivamente en tu navegador. Ningún dato del
            cliente, monto ni tu CLABE interbancaria se envía a nuestros servidores.
          </p>
        </aside>
      </div>
    </div>
  );
}
