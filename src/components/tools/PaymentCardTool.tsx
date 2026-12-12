"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Lock,
  MessageSquareText,
  Share2,
  Trash2,
} from "lucide-react";
import {
  clearSenderPrefs,
  formatCardAmount,
  formatClabeBlocks,
  formatDueDateLabel,
  loadSenderPrefs,
  renderPaymentCardToCanvas,
  sanitizeClabe,
  saveSenderPrefs,
  validateClabe,
  type PaymentCardAccent,
  type PaymentCardCurrency,
  type PaymentCardData,
} from "@/lib/canvas/paymentCard";
import { EcosystemCtaBar } from "@/components/calculators/EcosystemCtaBar";

const ACCENT_OPTIONS: ReadonlyArray<{
  value: PaymentCardAccent;
  label: string;
}> = [
  { value: "#16A34A", label: "Verde Xiknal" },
  { value: "#0D1117", label: "Carbón Suizo" },
  { value: "#e73f11", label: "Naranja" },
];

export function PaymentCardTool() {
  const [issuerName, setIssuerName] = useState("Estudio Xiknal");
  const [concept, setConcept] = useState("Anticipo 50% — Diseño de sitio web corporativo");
  const [amountRaw, setAmountRaw] = useState("7500");
  const [currency, setCurrency] = useState<PaymentCardCurrency>("MXN");
  const [dueDate, setDueDate] = useState("");
  const [bankName, setBankName] = useState("BBVA México");
  const [bankAutoSynced, setBankAutoSynced] = useState(true);
  const [beneficiary, setBeneficiary] = useState("David Hernández");
  const [clabe, setClabe] = useState("012180015012345672");
  const [reference, setReference] = useState("WEB-2026-01");
  const [notes, setNotes] = useState("Envía tu comprobante por WhatsApp al realizar la transferencia.");
  const [themeAccent, setThemeAccent] = useState<PaymentCardAccent>("#16A34A");

  const [rememberLocal, setRememberLocal] = useState(false);
  const [hasSavedLocal, setHasSavedLocal] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Cargar preferencias opcionales desde localStorage tras hidratar en cliente
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = loadSenderPrefs();
      if (!saved) return;
      if (saved.issuerName) setIssuerName(saved.issuerName);
      if (saved.bankName) {
        setBankName(saved.bankName);
        setBankAutoSynced(false);
      }
      if (saved.beneficiary) setBeneficiary(saved.beneficiary);
      if (saved.clabe) setClabe(saved.clabe);
      setThemeAccent(saved.themeAccent);
      setRememberLocal(true);
      setHasSavedLocal(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Sincronizar con localStorage si el usuario activó el guardado local
  useEffect(() => {
    if (!rememberLocal) return;
    saveSenderPrefs({
      issuerName,
      bankName,
      beneficiary,
      clabe,
      themeAccent,
    });
  }, [rememberLocal, issuerName, bankName, beneficiary, clabe, themeAccent]);

  const clabeCheck = useMemo(() => validateClabe(clabe), [clabe]);

  const handleClabeChange = (raw: string) => {
    const clean = sanitizeClabe(raw);
    setClabe(clean);
    const check = validateClabe(clean);
    if (check.detectedBank && (bankAutoSynced || !bankName.trim())) {
      setBankName(check.detectedBank);
      setBankAutoSynced(true);
    }
  };

  const handleToggleRemember = (checked: boolean) => {
    setRememberLocal(checked);
    if (checked) {
      const saved = saveSenderPrefs({
        issuerName,
        bankName,
        beneficiary,
        clabe,
        themeAccent,
      });
      setHasSavedLocal(saved);
      setStatusMessage("Preferencias guardadas únicamente en este navegador.");
    } else {
      clearSenderPrefs();
      setHasSavedLocal(false);
      setStatusMessage("Se eliminaron los datos guardados de este navegador.");
    }
  };

  const handleClearLocalData = () => {
    clearSenderPrefs();
    setRememberLocal(false);
    setHasSavedLocal(false);
    setStatusMessage("Datos locales eliminados del navegador.");
  };

  const numericAmount = useMemo(() => {
    const parsed = Number(amountRaw.replace(/,/g, "").trim());
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }, [amountRaw]);

  const cardData: PaymentCardData = useMemo(
    () => ({
      issuerName,
      concept,
      amount: numericAmount,
      currency,
      dueDate,
      bankName,
      beneficiary,
      clabe,
      reference,
      notes,
      themeAccent,
    }),
    [issuerName, concept, numericAmount, currency, dueDate, bankName, beneficiary, clabe, reference, notes, themeAccent]
  );

  const createPngBlob = async (): Promise<Blob> => {
    const canvas = document.createElement("canvas");
    renderPaymentCardToCanvas(canvas, cardData);
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("No se pudo generar el PNG en Canvas."));
        },
        "image/png",
        1
      );
    });
  };

  const triggerDownload = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeSlug = (concept || "ficha-cobro")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 40);
    a.href = url;
    a.download = `ficha-cobro-${safeSlug || "comocobrar"}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = async () => {
    setIsGenerating(true);
    setStatusMessage(null);
    try {
      const blob = await createPngBlob();
      triggerDownload(blob);
      setStatusMessage("Ficha PNG (1080×1350) descargada.");
    } catch {
      setStatusMessage("No fue posible generar la imagen PNG en este navegador.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSharePng = async () => {
    setIsGenerating(true);
    setStatusMessage(null);
    try {
      const blob = await createPngBlob();
      const file = new File([blob], "ficha-cobro-comocobrar.png", { type: "image/png" });
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] }) &&
        typeof navigator.share === "function"
      ) {
        await navigator.share({
          title: `Ficha de pago — ${formatCardAmount(numericAmount, currency)}`,
          text: `${concept} (${formatCardAmount(numericAmount, currency)})`,
          files: [file],
        });
        setStatusMessage("Ficha PNG compartida correctamente.");
      } else {
        triggerDownload(blob);
        setStatusMessage("Tu navegador no soporta compartir archivos directo; se descargó el PNG.");
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setStatusMessage(null);
      } else {
        setStatusMessage("No se pudo compartir; intenta con Descargar PNG.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const formattedDue = formatDueDateLabel(dueDate);
  const formattedClabe = formatClabeBlocks(clabe) || "0000 0000 0000 0000 00";

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Columna Izquierda: Formulario */}
        <section className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-6 lg:col-span-6">
          <div className="border-b border-[#CBD5E1] pb-3">
            <h2 className="text-base font-bold text-[#0D1117]">
              Datos de tu ficha visual de cobro
            </h2>
            <p className="text-xs text-[#475569]">
              Genera una imagen vertical limpia (1080×1350 px) lista para enviar por WhatsApp.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">
                Nombre comercial o profesional
              </span>
              <input
                type="text"
                value={issuerName}
                onChange={(e) => setIssuerName(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                placeholder="Ej. Estudio Xiknal"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">Titular / beneficiario</span>
              <input
                type="text"
                value={beneficiary}
                onChange={(e) => setBeneficiary(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                placeholder="Nombre del titular de la cuenta"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#0D1117]">Concepto del servicio</span>
            <input
              type="text"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
              placeholder="Ej. Liquidación diseño web"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">Monto</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={amountRaw}
                onChange={(e) => setAmountRaw(e.target.value)}
                className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">Moneda</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as PaymentCardCurrency)}
                className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
              >
                <option value="MXN">MXN</option>
                <option value="USD">USD</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">Fecha límite</span>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
              />
            </label>
          </div>

          <div className="space-y-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">
                CLABE interbancaria (18 dígitos)
              </span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={18}
                value={clabe}
                onChange={(e) => handleClabeChange(e.target.value)}
                className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm tracking-wider text-[#0D1117]"
                placeholder="18 dígitos sin espacios"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              {clabeCheck.isComplete ? (
                clabeCheck.isValidCheckDigit ? (
                  <span className="inline-flex items-center gap-1 font-medium text-[#15803D]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    CLABE de 18 dígitos válida (dígito verificador Banxico correcto
                    {clabeCheck.detectedBank ? ` • ${clabeCheck.detectedBank}` : ""})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Tiene 18 dígitos, pero el dígito verificador no coincide; revísala antes de
                    enviar
                  </span>
                )
              ) : (
                <span className="font-mono text-[#64748b]">
                  {clabeCheck.length}/18 dígitos capturados
                  {clabeCheck.detectedBank ? ` • Banco detectado: ${clabeCheck.detectedBank}` : ""}
                </span>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">Banco receptor</span>
              <input
                type="text"
                value={bankName}
                onChange={(e) => {
                  setBankName(e.target.value);
                  setBankAutoSynced(false);
                }}
                className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                placeholder="Ej. BBVA, Nu, Santander, STP"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">
                Referencia SPEI (opcional)
              </span>
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                placeholder="Ej. ANT-042"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#0D1117]">Notas breves (opcional)</span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
              placeholder="Ej. Enviar comprobante por WhatsApp"
            />
          </label>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#0D1117]">Color de acento</span>
            <div className="flex flex-wrap gap-2">
              {ACCENT_OPTIONS.map((opt) => {
                const isSelected = themeAccent === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setThemeAccent(opt.value)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-[#0D1117] bg-[#0D1117] text-white"
                        : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0D1117]"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/40"
                      style={{ backgroundColor: opt.value }}
                      aria-hidden="true"
                    />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Persistencia local opcional */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0D1117]">
              <input
                type="checkbox"
                checked={rememberLocal}
                onChange={(e) => handleToggleRemember(e.target.checked)}
                className="h-4 w-4 rounded border-[#CBD5E1]"
              />
              <span>Recordar mis datos de emisor en este navegador</span>
            </label>

            {hasSavedLocal && (
              <button
                type="button"
                onClick={handleClearLocalData}
                className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-semibold text-[#0D1117] transition-colors hover:border-red-600 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Limpiar datos guardados</span>
              </button>
            )}
          </div>
        </section>

        {/* Columna Derecha: Vista Previa en Vivo y Exportación PNG */}
        <section className="space-y-5 lg:col-span-6">
          <div className="rounded-lg border border-[#CBD5E1] bg-white p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                Vista previa en vivo • Formato vertical WhatsApp
              </span>
              <span className="font-mono text-[11px] text-[#64748b]">1080×1350 PNG</span>
            </div>

            {/* Tarjeta Preview HTML/CSS */}
            <div className="overflow-hidden rounded-lg border-2 border-[#CBD5E1] bg-white shadow-sm">
              <div className="h-2.5 w-full" style={{ backgroundColor: themeAccent }} />
              <div className="space-y-5 p-6">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: themeAccent }}
                  >
                    FICHA DE PAGO SPEI // MÉXICO
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#64748b]">
                    0% COMISIÓN
                  </span>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
                    Emisor / Proveedor
                  </p>
                  <p className="mt-0.5 text-xl font-bold text-[#0D1117]">
                    {issuerName || "Tu nombre o estudio"}
                  </p>
                </div>

                <div className="rounded-md bg-[#0D1117] p-4 text-white">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Monto total a depositar
                  </p>
                  <p className="font-mono-data mt-1 text-2xl font-bold sm:text-3xl">
                    {formatCardAmount(numericAmount, currency)}
                  </p>
                  {formattedDue && (
                    <p className="font-mono mt-1.5 text-xs font-bold text-[#4ADE80]">
                      FECHA LÍMITE: {formattedDue.toUpperCase()}
                    </p>
                  )}
                </div>

                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                    Concepto del servicio
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0D1117]">
                    {concept || "Servicios profesionales"}
                  </p>
                </div>

                <div className="space-y-3 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase text-[#64748b]">
                        Banco
                      </p>
                      <p className="text-sm font-bold text-[#0D1117]">
                        {bankName || "Banco en México"}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase text-[#64748b]">
                        Titular / Beneficiario
                      </p>
                      <p className="text-sm font-bold text-[#0D1117]">
                        {beneficiary || issuerName || "Titular"}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#CBD5E1] pt-3">
                    <p className="font-mono text-[10px] font-bold uppercase text-[#64748b]">
                      CLABE interbancaria (18 dígitos)
                    </p>
                    <p
                      className="font-mono-data mt-1 text-lg font-bold tracking-wide sm:text-xl"
                      style={{ color: themeAccent }}
                    >
                      {formattedClabe}
                    </p>
                  </div>

                  {reference.trim() && (
                    <p className="font-mono text-xs font-semibold text-[#475569]">
                      REFERENCIA SPEI: {reference.trim()}
                    </p>
                  )}
                </div>

                {notes.trim() && (
                  <p className="text-xs text-[#475569]">Nota: {notes.trim()}</p>
                )}

                <div className="border-t border-[#E2E8F0] pt-3 font-mono text-[11px] text-[#64748b]">
                  Ficha creada gratis en ComoCobrar.com • by Xiknal
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => void handleDownloadPng()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0D1117] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b] disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{isGenerating ? "Generando PNG..." : "Descargar Ficha PNG (2x)"}</span>
              </button>

              <button
                type="button"
                disabled={isGenerating}
                onClick={() => void handleSharePng()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#15803D] disabled:opacity-60"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Compartir por WhatsApp / Móvil</span>
              </button>
            </div>

            {statusMessage && (
              <p className="mt-3 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0D1117]">
                {statusMessage}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/herramientas/mensajes-cobro-whatsapp"
              className="flex flex-col justify-between rounded-lg border border-[#CBD5E1] bg-white p-4 transition-colors hover:border-[#0D1117]"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#15803D]">
                  <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                  18 Plantillas
                </span>
                <p className="text-sm font-bold text-[#0D1117]">
                  Generar mensaje de WhatsApp
                </p>
                <p className="text-xs text-[#475569]">
                  Redacta el mensaje ideal para acompañar esta imagen sin incomodidad.
                </p>
              </div>
            </Link>

            <Link
              href={`/nuevo?monto=${encodeURIComponent(
                numericAmount > 0 ? String(numericAmount) : "1500"
              )}&concepto=${encodeURIComponent(concept.slice(0, 80))}`}
              className="flex flex-col justify-between rounded-lg border border-[#a7f3d0] bg-[#ecfdf5]/70 p-4 transition-colors hover:border-[#16A34A]"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#15803D]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Bóveda CoDi 0%
                </span>
                <p className="text-sm font-bold text-[#0D1117]">
                  Prefieres cobrar con QR CoDi automático
                </p>
                <p className="text-xs text-[#475569]">
                  Protege un entregable y libéralo en automático sin revisar capturas SPEI.
                </p>
              </div>
            </Link>
          </div>
        </section>
      </div>

      <EcosystemCtaBar
        cotizaGratis={{
          concepto: concept,
          monto: numericAmount,
          moneda: currency,
          iva: 1,
        }}
        xiknalTriggerId="ficha_whatsapp"
        xiknalTitle="¿Ya mandas fichas por WhatsApp y quieres automatizar conciliación y factura?"
        xiknalDescription="Xiknal genera enlaces de cobro SPEI sin comisión, detecta el pago automáticamente y timbra tu CFDI 4.0 con el SAT al instante."
      />
    </div>
  );
}
