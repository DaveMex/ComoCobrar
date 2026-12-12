import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CreateChargeForm } from "@/components/vault/CreateChargeForm";

export const metadata: Metadata = {
  title: "Crear Entrega Protegida con Cobro CoDi",
  description:
    "Sube tu entregable o enlace privado, fija tu monto en MXN y genera una liga CoDi sin comisiones ni contracargos. Desbloqueo automático al instante.",
  alternates: {
    canonical: "/nuevo",
  },
};

export default function NuevoCobroPage() {
  return (
    <div>
      <section className="grid-lines border-b border-[#CBD5E1] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <nav aria-label="Ruta de navegación" className="mb-4 flex items-center gap-1.5 text-xs text-[#64748b]">
            <Link href="/" className="font-medium hover:text-[#0D1117]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#0D1117]">Nueva entrega protegida</span>
          </nav>

          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
              Bóveda CoDi // 0% Comisión
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-[#0D1117] sm:text-4xl">
              Protege tu entregable y cobra con CoDi
            </h1>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              Sube el archivo o enlace final, define el monto (con cálculo opcional RESICO/IVA) y
              envía la liga a tu cliente. Se libera en segundos cuando apruebe el QR o Push CoDi.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-lg border border-[#CBD5E1] bg-white p-8 text-sm text-[#475569]">
              Cargando formulario de Bóveda CoDi...
            </div>
          }
        >
          <CreateChargeForm />
        </Suspense>
      </div>
    </div>
  );
}
