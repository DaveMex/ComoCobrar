"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Lock,
  Printer,
  QrCode,
  RefreshCw,
  Smartphone,
  Unlock,
} from "lucide-react";
import { calculateGatewayComparison } from "@/lib/calculators/gatewayFees";
import { formatCurrency } from "@/lib/calculators/math";
import { buildXiknalUrl } from "@/lib/ecosystem";
import type { PublicChargeView } from "@/lib/vault-types";
import { XiknalIcon } from "@/components/XiknalIcon";

interface ChargeVaultClientProps {
  initialCharge: PublicChargeView;
  isManageView: boolean;
}

export function ChargeVaultClient({
  initialCharge,
  isManageView,
}: ChargeVaultClientProps) {
  const [charge, setCharge] = useState<PublicChargeView>(initialCharge);
  const [method, setMethod] = useState<"qr" | "push">("qr");
  const [phone, setPhone] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [unlockedUrl, setUnlockedUrl] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number | null>(null);

  const isPaid = charge.status === "paid";

  // Comparador real de ahorro usando el motor ya probado de Sprint 2
  const cardSavings = useMemo(() => {
    const rows = calculateGatewayComparison({
      targetAmount: charge.amountMxn,
      mode: "pass_fee_to_client",
      monthlyTransactions: 1,
    });
    const stripe = rows.find((r) => r.gatewayId === "stripe_mx");
    return stripe?.totalFee ?? 0;
  }, [charge.amountMxn]);

  // Polling ligero cada 2s mientras espera acreditación CoDi
  useEffect(() => {
    if (isPaid) return;
    if (charge.status !== "awaiting_payment") return;

    let active = true;
    const intervalId = setInterval(async () => {
      try {
        const res = await fetch(`/api/charges/${encodeURIComponent(charge.slug)}/status`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { charge?: PublicChargeView };
        if (active && data.charge) {
          setCharge(data.charge);
        }
      } catch {
        // Reintentar en el siguiente tick
      }
    }, 2000);

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, [charge.slug, charge.status, isPaid]);

  // Temporizador de vigencia del QR / Push
  useEffect(() => {
    if (isPaid || !charge.peyExpiresAt) return;

    const initTimer = setTimeout(() => {
      setNowMs(Date.now());
    }, 0);
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
    };
  }, [charge.peyExpiresAt, isPaid]);

  const secondsLeft =
    !isPaid && charge.peyExpiresAt && nowMs !== null
      ? Math.max(0, Math.floor((new Date(charge.peyExpiresAt).getTime() - nowMs) / 1000))
      : null;

  // Si es entrega de enlace y ya está pagado, obtener URL segura en servidor
  useEffect(() => {
    if (!isPaid || charge.deliveryType !== "url" || unlockedUrl) return;
    let active = true;
    fetch(`/api/charges/${encodeURIComponent(charge.slug)}/download`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { targetUrl?: string } | null) => {
        if (active && data?.targetUrl) {
          setUnlockedUrl(data.targetUrl);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [isPaid, charge.deliveryType, charge.slug, unlockedUrl]);

  const handleGeneratePayment = useCallback(
    async (selectedMethod: "qr" | "push") => {
      if (isPaying || isPaid) return;
      setPayError(null);
      setIsPaying(true);
      try {
        const res = await fetch(`/api/charges/${encodeURIComponent(charge.slug)}/pay`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            method: selectedMethod,
            phone: selectedMethod === "push" ? phone : undefined,
          }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
          charge?: PublicChargeView;
        };

        if (!res.ok || !data.charge) {
          setPayError(data.error || "No se pudo iniciar el cobro CoDi.");
          return;
        }
        setCharge(data.charge);
      } catch {
        setPayError("Error de red al conectar con el servicio CoDi.");
      } finally {
        setIsPaying(false);
      }
    },
    [charge.slug, isPaid, isPaying, phone]
  );

  const formattedRemaining =
    secondsLeft !== null
      ? `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(secondsLeft % 60).padStart(2, "0")}`
      : null;

  const xiknalCfdiUrl = buildXiknalUrl({
    utmMedium: "tool",
    triggerId: "vault_paid_cfdi",
    regime: charge.taxBreakdown?.regime === "PFAE" ? "612" : "626",
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {isManageView && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-xs text-[#475569]">
          <span>
            <strong>Vista de seguimiento del creador:</strong> Estado actual{" "}
            <code className="font-mono-data font-bold text-[#0D1117]">{charge.status}</code>
          </span>
          {charge.isDemo && (
            <Link href="/demo" className="font-semibold text-[#e73f11] underline underline-offset-4">
              Crear nueva instancia demo
            </Link>
          )}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Columna Izquierda: Bóveda del entregable */}
        <section className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBD5E1] pb-4">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-bold uppercase ${
                isPaid
                  ? "border-[#a7f3d0] bg-[#ecfdf5] text-[#15803D]"
                  : "border-[#CBD5E1] bg-[#F8FAFC] text-[#0D1117]"
              }`}
            >
              {isPaid ? (
                <>
                  <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Desbloqueado • Pago CoDi Confirmado</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-[#e73f11]" aria-hidden="true" />
                  <span>Entregable Protegido</span>
                </>
              )}
            </span>

            <span className="font-mono text-xs text-[#64748b]">De: {charge.creatorName}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#0D1117]">{charge.title}</h1>
            {charge.description && (
              <p className="text-sm leading-relaxed text-[#475569]">{charge.description}</p>
            )}
          </div>

          {/* Vista previa protegida o tarjeta del archivo */}
          {!isPaid && charge.hasPreview ? (
            <div className="overflow-hidden rounded-lg border border-[#CBD5E1] bg-[#0D1117]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/charges/${encodeURIComponent(charge.slug)}/preview`}
                alt={`Vista previa protegida de ${charge.title}`}
                className="max-h-80 w-full object-contain"
              />
              <p className="border-t border-white/10 px-3 py-2 font-mono text-[11px] text-slate-300">
                Vista previa con marca de agua. El archivo original en alta resolución se descarga al
                completar el pago CoDi.
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-4 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md border ${
                    isPaid
                      ? "border-[#a7f3d0] bg-[#ecfdf5] text-[#15803D]"
                      : "border-[#CBD5E1] bg-white text-[#0D1117]"
                  }`}
                >
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0D1117]">
                    {charge.fileName ||
                      (charge.deliveryType === "url"
                        ? "Enlace privado protegido"
                        : "Archivo protegido")}
                  </p>
                  <p className="font-mono-data text-xs text-[#64748b]">
                    {charge.fileSizeBytes
                      ? `${(charge.fileSizeBytes / 1024).toFixed(1)} KB • Bóveda cifrada`
                      : "Acceso privado verificado tras confirmación CoDi"}
                  </p>
                </div>
              </div>
              {isPaid ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A34A]" aria-hidden="true" />
              ) : (
                <Lock className="h-5 w-5 shrink-0 text-[#94a3b8]" aria-hidden="true" />
              )}
            </div>
          )}

          {/* Desglose fiscal si el creador lo incluyó */}
          {charge.taxBreakdown && (
            <div className="rounded-md border border-[#CBD5E1] bg-white p-4 text-xs">
              <p className="font-mono font-bold uppercase tracking-wider text-[#475569]">
                Desglose fiscal ({charge.taxBreakdown.regime})
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[#475569] sm:grid-cols-4">
                <div>
                  <span className="block text-[11px] text-[#64748b]">Subtotal</span>
                  <strong className="font-mono-data text-[#0D1117]">
                    {formatCurrency(charge.taxBreakdown.subtotal)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-[#64748b]">IVA</span>
                  <strong className="font-mono-data text-[#0D1117]">
                    +{formatCurrency(charge.taxBreakdown.vatAmount)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-[#64748b]">Ret. ISR</span>
                  <strong className="font-mono-data text-[#c9340c]">
                    -{formatCurrency(charge.taxBreakdown.retentionIsrAmount)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-[#64748b]">Ret. IVA</span>
                  <strong className="font-mono-data text-[#c9340c]">
                    -{formatCurrency(charge.taxBreakdown.retentionVatAmount)}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* Zona de descarga cuando status === paid */}
          {isPaid && (
            <div
              aria-live="polite"
              className="space-y-4 rounded-lg border-2 border-[#16A34A] bg-[#ecfdf5]/60 p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#16A34A]" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-bold text-[#0D1117]">
                    ¡Pago CoDi acreditado! Tu entrega está libre.
                  </h2>
                  <p className="mt-1 text-xs text-[#475569]">
                    Comprobante conciliado automáticamente sin capturas ni esperas.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {charge.deliveryType === "url" ? (
                  <a
                    href={unlockedUrl || `/api/charges/${encodeURIComponent(charge.slug)}/download?redirect=1`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15803D]"
                  >
                    <span>Abrir entregable privado</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={`/api/charges/${encodeURIComponent(charge.slug)}/download`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15803D]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Descargar archivo original</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#0D1117] hover:border-[#0D1117]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Imprimir comprobante</span>
                </button>
              </div>

              {/* Comprobante técnico de conciliación */}
              <dl className="grid gap-2 border-t border-[#a7f3d0] pt-3 text-xs sm:grid-cols-3">
                <div>
                  <dt className="text-[#475569]">Clave / ID Transacción</dt>
                  <dd className="font-mono-data font-bold text-[#0D1117]">
                    {charge.peyTransactionId || "Conciliado vía Pey"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#475569]">Referencia numérica</dt>
                  <dd className="font-mono-data font-bold text-[#0D1117]">
                    {charge.peyNumRef || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#475569]">Fecha de liquidación</dt>
                  <dd className="font-mono-data font-bold text-[#0D1117]">
                    {charge.paidAt
                      ? new Date(charge.paidAt).toLocaleString("es-MX", {
                          timeZone: "America/Mexico_City",
                        })
                      : "Recién confirmado"}
                  </dd>
                </div>
              </dl>

              <div className="border-t border-[#a7f3d0] pt-3">
                <a
                  href={xiknalCfdiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c9340c] underline underline-offset-4 hover:text-[#e73f11]"
                >
                  <XiknalIcon size={13} color="#16A34A" decorative />
                  <span>¿Necesitas timbrar el CFDI 4.0 de este cobro? Conoce Xiknal</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </section>

        {/* Columna Derecha: Panel de Pago CoDi */}
        <aside className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-6 lg:col-span-5">
          <div className="border-b border-[#CBD5E1] pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#475569]">
              Total a pagar con CoDi®
            </span>
            <p className="font-mono-data mt-1 text-3xl font-bold text-[#0D1117]">
              {formatCurrency(charge.amountMxn)}
            </p>
            <div className="mt-3 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] px-3 py-2 text-xs font-medium text-[#15803D]">
              Pagando con CoDi ahorras{" "}
              <strong className="font-mono-data">{formatCurrency(cardSavings)}</strong> en
              comisiones + IVA frente a pago con tarjeta.
            </div>
          </div>

          {!isPaid ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMethod("qr")}
                  className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold ${
                    method === "qr"
                      ? "border-[#0D1117] bg-[#0D1117] text-white"
                      : "border-[#CBD5E1] bg-white text-[#475569]"
                  }`}
                >
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  <span>Código QR CoDi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMethod("push")}
                  className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold ${
                    method === "push"
                      ? "border-[#0D1117] bg-[#0D1117] text-white"
                      : "border-[#CBD5E1] bg-white text-[#475569]"
                  }`}
                >
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  <span>Notificación Push</span>
                </button>
              </div>

              {method === "qr" ? (
                <div className="space-y-4 text-center">
                  {charge.peyPaymentMethod === "qr" && charge.peyQrImage ? (
                    <div className="space-y-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={charge.peyQrImage}
                        alt="Código QR CoDi para pagar"
                        width={240}
                        height={240}
                        className="mx-auto rounded-md border border-[#CBD5E1] bg-white p-2"
                      />

                      <div className="flex items-center justify-center gap-2 font-mono text-xs text-[#475569]">
                        <Clock className="h-3.5 w-3.5 text-[#e73f11]" aria-hidden="true" />
                        <span>
                          {secondsLeft === 0
                            ? "QR expirado"
                            : formattedRemaining
                              ? `Vigente por ${formattedRemaining}`
                              : "Escanea desde la app de tu banco"}
                        </span>
                      </div>

                      <p
                        aria-live="polite"
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#15803D]"
                      >
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        <span>Esperando confirmación automática de tu banco...</span>
                      </p>

                      <button
                        type="button"
                        onClick={() => handleGeneratePayment("qr")}
                        disabled={isPaying}
                        className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0D1117] hover:border-[#0D1117]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Generar nuevo QR</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleGeneratePayment("qr")}
                      disabled={isPaying}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#e73f11] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#c9340c] disabled:opacity-60"
                    >
                      {isPaying ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Generando QR CoDi...</span>
                        </>
                      ) : (
                        <>
                          <QrCode className="h-4 w-4" aria-hidden="true" />
                          <span>Generar código QR CoDi</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="codi-push-phone"
                      className="text-xs font-semibold text-[#0D1117]"
                    >
                      Número celular a 10 dígitos vinculado a CoDi
                    </label>
                    <input
                      id="codi-push-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="5512345678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="font-mono-data min-h-11 rounded-md border border-[#94a3b8] px-3 py-2 text-base text-[#0D1117]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleGeneratePayment("push")}
                    disabled={isPaying}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#e73f11] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#c9340c] disabled:opacity-60"
                  >
                    {isPaying ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Enviando notificación Push...</span>
                      </>
                    ) : (
                      <>
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar cobro Push a mi celular</span>
                      </>
                    )}
                  </button>

                  {charge.peyPaymentMethod === "push" && charge.status === "awaiting_payment" && (
                    <p
                      aria-live="polite"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] p-2.5 text-xs font-medium text-[#15803D]"
                    >
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>Solicitud enviada. Aprueba en tu app bancaria para desbloquear.</span>
                    </p>
                  )}
                </div>
              )}

              {payError && (
                <div
                  role="alert"
                  className="rounded-md border border-[#fecdd3] bg-[#fff1f2] p-3 text-xs font-medium text-[#9f1239]"
                >
                  {payError}
                </div>
              )}

              <p className="text-[11px] leading-relaxed text-[#64748b]">
                Al confirmar el pago en tu banco (BBVA, Santander, Citibanamex, Banorte, Nu, Mercado
                Pago, etc.), esta pantalla se actualizará sola en segundos.
              </p>
            </div>
          ) : (
            <div className="rounded-md border border-[#a7f3d0] bg-[#ecfdf5] p-4 text-xs leading-relaxed text-[#15803D]">
              <strong>Pago liquidado.</strong> Este cobro quedó conciliado automáticamente vía
              webhook CoDi de Pey.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
