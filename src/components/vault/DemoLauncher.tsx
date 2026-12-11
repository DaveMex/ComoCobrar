"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Lock, QrCode, Unlock } from "lucide-react";

export function DemoLauncher() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLaunchDemo = async () => {
    if (isLoading) return;
    setErrorMsg(null);
    setIsLoading(true);
    try {
      const res = await fetch("/api/demo/reset", { method: "POST" });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        url?: string;
      };
      if (!res.ok || !data.url) {
        setErrorMsg(data.error || "No se pudo inicializar la demo en vivo.");
        return;
      }
      router.push(data.url);
    } catch {
      setErrorMsg("Error de red al crear la instancia de demostración.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#CBD5E1] bg-white p-6 sm:p-10">
      <div className="space-y-2 border-b border-[#CBD5E1] pb-5">
        <span className="inline-flex items-center gap-2 rounded-md border border-[#fed7aa] bg-[#fff7ed] px-2.5 py-1 font-mono text-xs font-bold uppercase text-[#c9340c]">
          Evaluación Hackatón México // pey.build
        </span>
        <h2 className="text-2xl font-bold text-[#0D1117]">
          Prueba real de desbloqueo CoDi por $1.00 MXN
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Cada clic genera una bóveda limpia e independiente con el archivo PDF{" "}
          <code className="font-mono text-xs">Guia-ComoCobrar-CoDi-Demo.pdf</code> bloqueado en el
          servidor hasta confirmar el pago vía API y webhook de Pey.
        </p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-3">
        <li className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
          <Lock className="h-5 w-5 text-[#e73f11]" aria-hidden="true" />
          <h3 className="mt-2 text-sm font-bold text-[#0D1117]">1. Bóveda bloqueada</h3>
          <p className="mt-1 text-xs text-[#475569]">
            La descarga devuelve HTTP 403 antes del pago.
          </p>
        </li>
        <li className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
          <QrCode className="h-5 w-5 text-[#0D1117]" aria-hidden="true" />
          <h3 className="mt-2 text-sm font-bold text-[#0D1117]">2. Paga $1.00 MXN</h3>
          <p className="mt-1 text-xs text-[#475569]">
            Escanea el QR CoDi o pide notificación Push desde tu banco.
          </p>
        </li>
        <li className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
          <Unlock className="h-5 w-5 text-[#16A34A]" aria-hidden="true" />
          <h3 className="mt-2 text-sm font-bold text-[#0D1117]">3. Liberación en vivo</h3>
          <p className="mt-1 text-xs text-[#475569]">
            El webhook firmado desbloquea el PDF sin recargar.
          </p>
        </li>
      </ol>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-md border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-xs font-medium text-[#9f1239]"
        >
          {errorMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CBD5E1] pt-5">
        <p className="font-mono-data text-xs text-[#64748b]">
          Monto de prueba: <strong>$1.00 MXN</strong> • Comisión: <strong>0%</strong>
        </p>
        <button
          type="button"
          onClick={handleLaunchDemo}
          disabled={isLoading}
          className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#e73f11] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#c9340c] disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Creando demo limpia...</span>
            </>
          ) : (
            <>
              <span>Iniciar demo limpia ($1.00 MXN)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
