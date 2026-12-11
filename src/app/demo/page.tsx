import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DemoLauncher } from "@/components/vault/DemoLauncher";

export const metadata: Metadata = {
  title: "Demo en Vivo CoDi ($1.00 MXN) — Hackatón pey.build",
  description:
    "Genera una entrega protegida de demostración por $1.00 MXN y prueba el cobro CoDi QR/Push con desbloqueo en tiempo real por webhook.",
  alternates: {
    canonical: "/demo",
  },
};

export default function DemoPage() {
  return (
    <div>
      <section className="grid-lines border-b border-[#CBD5E1] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <nav aria-label="Ruta de navegación" className="mb-4 flex items-center gap-1.5 text-xs text-[#64748b]">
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
              automática de un entregable digital.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <DemoLauncher />
      </div>
    </div>
  );
}
