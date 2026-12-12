"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  FileUp,
  Link2,
  Loader2,
  Lock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { formatCurrency } from "@/lib/calculators/math";
import { calculateMxTax, type MxTaxRegime } from "@/lib/calculators/mxTax";
import { CODI_RECOMMENDED_MAX_MXN } from "@/lib/pey-parser";
import { createWatermarkedPreviewBlob } from "@/lib/watermark";

interface CreatedResult {
  slug: string;
  publicUrl: string;
  manageUrl: string;
  amountMxn: number;
  title: string;
}

const MAX_FILE_MB = 4;
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;

export function CreateChargeForm() {
  const baseId = useId();
  const searchParams = useSearchParams();

  const initialTitle = useMemo(() => {
    const raw = searchParams.get("concepto")?.trim() ?? "";
    return raw.slice(0, 140);
  }, [searchParams]);

  const initialAmount = useMemo(() => {
    const raw = searchParams.get("monto")?.replace(/,/g, "").trim() ?? "";
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 && parsed <= 1_000_000
      ? String(Math.round(parsed * 100) / 100)
      : "1500";
  }, [searchParams]);

  const [title, setTitle] = useState(initialTitle);
  const [creatorName, setCreatorName] = useState("");
  const [creatorEmail, setCreatorEmail] = useState("");
  const [description, setDescription] = useState("");
  const [amountRaw, setAmountRaw] = useState(initialAmount);

  // Calculadora fiscal integrada opcional
  const [useTaxCalculator, setUseTaxCalculator] = useState(false);
  const [regime, setRegime] = useState<MxTaxRegime>("RESICO");
  const [isPersonaMoral, setIsPersonaMoral] = useState(true);
  const [applyVat, setApplyVat] = useState(true);

  // Entregable
  const [deliveryType, setDeliveryType] = useState<"file" | "url">("file");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [targetUrl, setTargetUrl] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedResult | null>(null);
  const [copiedField, setCopiedField] = useState<"public" | "manage" | null>(null);

  const numericInputAmount = useMemo(() => {
    const parsed = Number(amountRaw.replace(/,/g, "").trim());
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [amountRaw]);

  const taxPreview = useMemo(() => {
    if (!useTaxCalculator || numericInputAmount <= 0) return null;
    return calculateMxTax({
      amount: numericInputAmount,
      direction: "subtotal_to_net",
      regime,
      clientType: isPersonaMoral ? "PERSONA_MORAL" : "PERSONA_FISICA",
      vatRate: applyVat ? 0.16 : 0,
      applyTwoThirdsVatRetention: isPersonaMoral && applyVat,
    });
  }, [useTaxCalculator, numericInputAmount, regime, isPersonaMoral, applyVat]);

  const finalAmountMxn = taxPreview ? taxPreview.bankDepositNet : numericInputAmount;
  const exceedsCodiLimit = finalAmountMxn > CODI_RECOMMENDED_MAX_MXN;

  const handleSplitMilestone = () => {
    const half = Math.round((numericInputAmount / 2) * 100) / 100;
    setAmountRaw(String(half));
    if (title && !title.toLowerCase().includes("anticipo")) {
      setTitle(`${title} (Hito 50%)`.slice(0, 140));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMsg(null);

    if (title.trim().length < 3) {
      setErrorMsg("Escribe un título de al menos 3 caracteres para el entregable.");
      return;
    }
    if (creatorName.trim().length < 2) {
      setErrorMsg("Ingresa tu nombre o nombre de estudio.");
      return;
    }
    if (finalAmountMxn <= 0) {
      setErrorMsg("El monto a cobrar debe ser mayor a $0.00 MXN.");
      return;
    }
    if (deliveryType === "file") {
      if (!selectedFile) {
        setErrorMsg("Selecciona un archivo (máximo 4 MB) o cambia a entrega por enlace.");
        return;
      }
      if (selectedFile.size > MAX_FILE_BYTES) {
        setErrorMsg("El archivo supera 4 MB. Usa entrega por enlace privado (Drive/Figma/Dropbox).");
        return;
      }
    } else if (!targetUrl.trim().startsWith("http")) {
      setErrorMsg("Ingresa una URL válida comenzando con https://");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.set("title", title.trim());
      formData.set("creatorName", creatorName.trim());
      if (creatorEmail.trim()) formData.set("creatorEmail", creatorEmail.trim());
      if (description.trim()) formData.set("description", description.trim());
      formData.set("amountMxn", String(finalAmountMxn));
      formData.set("deliveryType", deliveryType);

      if (taxPreview) {
        formData.set(
          "taxBreakdown",
          JSON.stringify({
            regime,
            subtotal: taxPreview.subtotal,
            vatRate: taxPreview.effectiveVatRate,
            vatAmount: taxPreview.vatAmount,
            retentionIsrAmount: taxPreview.retentionIsrAmount,
            retentionVatAmount: taxPreview.retentionVatAmount,
            bankDepositNet: taxPreview.bankDepositNet,
          })
        );
      }

      if (deliveryType === "file" && selectedFile) {
        formData.set("file", selectedFile);
        const watermarked = await createWatermarkedPreviewBlob(selectedFile);
        if (watermarked) {
          formData.set("preview", new File([watermarked], "preview.webp", { type: "image/webp" }));
        }
      } else {
        formData.set("targetUrl", targetUrl.trim());
      }

      const res = await fetch("/api/charges", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        slug?: string;
        publicUrl?: string;
        manageUrl?: string;
      };

      if (!res.ok || !data.slug || !data.publicUrl || !data.manageUrl) {
        setErrorMsg(data.error || "No fue posible crear la bóveda de entrega.");
        return;
      }

      setCreated({
        slug: data.slug,
        publicUrl: data.publicUrl,
        manageUrl: data.manageUrl,
        amountMxn: finalAmountMxn,
        title: title.trim(),
      });
    } catch {
      setErrorMsg("Error de red al crear la entrega protegida. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getAbsoluteUrl = (path: string) => {
    if (typeof window === "undefined") return path;
    return `${window.location.origin}${path}`;
  };

  const handleCopy = async (path: string, field: "public" | "manage") => {
    await navigator.clipboard.writeText(getAbsoluteUrl(path));
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  if (created) {
    const fullPublicUrl = getAbsoluteUrl(created.publicUrl);
    const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
      `Hola, ya quedó listo tu entregable "${created.title}". Puedes revisar la vista previa, pagar ${formatCurrency(created.amountMxn)} vía CoDi (sin comisiones) y descargarlo al instante aquí: ${fullPublicUrl}`
    )}`;

    return (
      <div className="mx-auto max-w-2xl rounded-lg border border-[#a7f3d0] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3 border-b border-[#CBD5E1] pb-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#a7f3d0] bg-[#ecfdf5] text-[#15803D]">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
              Bóveda protegida creada
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#0D1117]">{created.title}</h2>
            <p className="font-mono-data mt-1 text-sm font-semibold text-[#475569]">
              Monto a cobrar vía CoDi: {formatCurrency(created.amountMxn)}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
            <p className="font-mono text-xs font-bold uppercase text-[#475569]">
              1. Liga pública para tu cliente
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <code className="font-mono-data break-all text-xs font-semibold text-[#0D1117]">
                {fullPublicUrl}
              </code>
              <button
                type="button"
                onClick={() => handleCopy(created.publicUrl, "public")}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0D1117] hover:border-[#0D1117]"
              >
                {copiedField === "public" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar liga</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
            <p className="font-mono text-xs font-bold uppercase text-[#475569]">
              2. Tu liga privada de seguimiento (guárdala)
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <code className="font-mono-data break-all text-xs text-[#475569]">
                {getAbsoluteUrl(created.manageUrl)}
              </code>
              <button
                type="button"
                onClick={() => handleCopy(created.manageUrl, "manage")}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0D1117] hover:border-[#0D1117]"
              >
                {copiedField === "manage" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar privada</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Enviar cobro por WhatsApp</span>
          </a>

          <Link
            href={created.publicUrl}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#0D1117] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
          >
            <span>Abrir vista del cliente</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => {
              setCreated(null);
              setSelectedFile(null);
              setTitle("");
              setDescription("");
            }}
            className="inline-flex min-h-11 items-center rounded-md border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0D1117] hover:border-[#0D1117]"
          >
            Crear otra entrega
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#CBD5E1] bg-white p-5 sm:p-8"
    >
      <div className="rounded-md border border-[#fed7aa] bg-[#fff7ed] p-3.5 text-xs leading-relaxed text-[#7c2d12]">
        <strong>Modo Demo Productiva Hackatón (pey.build):</strong> Los cobros CoDi generados desde
        esta instancia acreditan en la cuenta vinculada a la API Key configurada. Para pruebas
        personales usa montos simbólicos (ej. <span className="font-mono-data">$1.00</span> a{" "}
        <span className="font-mono-data">$10.00 MXN</span>).
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`${baseId}-title`} className="text-sm font-semibold text-[#0D1117]">
            Título del entregable o hito <span className="text-[#e73f11]">*</span>
          </label>
          <input
            id={`${baseId}-title`}
            type="text"
            required
            maxLength={140}
            placeholder="Ej. Entrega final de identidad visual y manual de marca"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="min-h-11 rounded-md border border-[#94a3b8] px-3.5 py-2 text-base text-[#0D1117]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${baseId}-creator`} className="text-sm font-semibold text-[#0D1117]">
            Tu nombre o estudio <span className="text-[#e73f11]">*</span>
          </label>
          <input
            id={`${baseId}-creator`}
            type="text"
            required
            maxLength={100}
            placeholder="Ej. Estudio Norte"
            value={creatorName}
            onChange={(e) => setCreatorName(e.target.value)}
            className="min-h-11 rounded-md border border-[#94a3b8] px-3.5 py-2 text-base text-[#0D1117]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${baseId}-email`} className="text-sm font-semibold text-[#0D1117]">
            Correo de aviso (opcional)
          </label>
          <input
            id={`${baseId}-email`}
            type="email"
            maxLength={160}
            placeholder="hola@tuestudio.mx"
            value={creatorEmail}
            onChange={(e) => setCreatorEmail(e.target.value)}
            className="min-h-11 rounded-md border border-[#94a3b8] px-3.5 py-2 text-base text-[#0D1117]"
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`${baseId}-desc`} className="text-sm font-semibold text-[#0D1117]">
            Notas del entregable (opcional)
          </label>
          <textarea
            id={`${baseId}-desc`}
            rows={2}
            maxLength={600}
            placeholder="Incluye archivos editables en alta resolución y licencia de uso comercial."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-md border border-[#94a3b8] px-3.5 py-2 text-base text-[#0D1117]"
          />
        </div>
      </div>

      {/* Monto + Calculadora Fiscal Opcional */}
      <div className="space-y-4 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${baseId}-amount`} className="text-sm font-semibold text-[#0D1117]">
            {useTaxCalculator ? "Subtotal de honorarios (MXN)" : "Monto total a cobrar vía CoDi (MXN)"}{" "}
            <span className="text-[#e73f11]">*</span>
          </label>
          <input
            id={`${baseId}-amount`}
            type="number"
            inputMode="decimal"
            min={0.01}
            max={1000000}
            step="0.01"
            required
            value={amountRaw}
            onChange={(e) => setAmountRaw(e.target.value)}
            className="font-mono-data min-h-12 rounded-md border border-[#94a3b8] bg-white px-3.5 py-2 text-lg font-bold text-[#0D1117]"
          />
        </div>

        <label
          htmlFor={`${baseId}-use-tax`}
          className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-[#0D1117]"
        >
          <input
            id={`${baseId}-use-tax`}
            type="checkbox"
            checked={useTaxCalculator}
            onChange={(e) => setUseTaxCalculator(e.target.checked)}
            className="h-4 w-4"
          />
          <span>Calcular IVA 16% y retenciones México (RESICO / PFAE) automáticamente</span>
        </label>

        {useTaxCalculator && (
          <div className="space-y-3 border-t border-[#CBD5E1] pt-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-4">
                <label className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0D1117]">
                  <input
                    type="radio"
                    name={`${baseId}-regime`}
                    checked={regime === "RESICO"}
                    onChange={() => setRegime("RESICO")}
                  />
                  <span>RESICO (1.25% ISR)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0D1117]">
                  <input
                    type="radio"
                    name={`${baseId}-regime`}
                    checked={regime === "PFAE"}
                    onChange={() => setRegime("PFAE")}
                  />
                  <span>PFAE (10% ISR)</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#475569]">
                  <input
                    type="checkbox"
                    checked={applyVat}
                    onChange={(e) => setApplyVat(e.target.checked)}
                  />
                  <span>+16% IVA</span>
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#475569]">
                  <input
                    type="checkbox"
                    checked={isPersonaMoral}
                    onChange={(e) => setIsPersonaMoral(e.target.checked)}
                  />
                  <span>Cliente Persona Moral</span>
                </label>
              </div>
            </div>

            {taxPreview && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#CBD5E1] bg-white px-3 py-2 text-xs">
                <span className="text-[#475569]">
                  IVA: +{formatCurrency(taxPreview.vatAmount)} • Ret. ISR: -
                  {formatCurrency(taxPreview.retentionIsrAmount)} • Ret. IVA: -
                  {formatCurrency(taxPreview.retentionVatAmount)}
                </span>
                <strong className="font-mono-data text-sm text-[#15803D]">
                  Total CoDi: {formatCurrency(taxPreview.bankDepositNet)}
                </strong>
              </div>
            )}
          </div>
        )}

        {exceedsCodiLimit && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#fde68a] bg-[#fffbeb] p-3 text-xs text-[#92400e]">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" aria-hidden="true" />
              <span>
                El tope estándar de CoDi por operación en Banxico es{" "}
                <strong className="font-mono-data">$8,000.00 MXN</strong>. Si tu cliente tiene
                límite MTU menor, conviene dividir en hitos.
              </span>
            </div>
            <button
              type="button"
              onClick={handleSplitMilestone}
              className="rounded border border-[#d97706] bg-white px-2.5 py-1 text-xs font-bold text-[#92400e] hover:bg-[#fef3c7]"
            >
              Dividir a 50%
            </button>
          </div>
        )}
      </div>

      {/* Entregable protegido */}
      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold text-[#0D1117]">
          ¿Qué quieres proteger hasta que paguen?
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          <label
            htmlFor={`${baseId}-type-file`}
            className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-sm font-semibold ${
              deliveryType === "file"
                ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                : "border-[#CBD5E1] bg-white text-[#475569]"
            }`}
          >
            <input
              id={`${baseId}-type-file`}
              type="radio"
              name={`${baseId}-deliveryType`}
              checked={deliveryType === "file"}
              onChange={() => setDeliveryType("file")}
            />
            <FileUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Archivo protegido (hasta 4 MB)</span>
          </label>

          <label
            htmlFor={`${baseId}-type-url`}
            className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-sm font-semibold ${
              deliveryType === "url"
                ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                : "border-[#CBD5E1] bg-white text-[#475569]"
            }`}
          >
            <input
              id={`${baseId}-type-url`}
              type="radio"
              name={`${baseId}-deliveryType`}
              checked={deliveryType === "url"}
              onChange={() => setDeliveryType("url")}
            />
            <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Enlace privado (Drive / Figma / ZIP)</span>
          </label>
        </div>

        {deliveryType === "file" ? (
          <div className="flex flex-col gap-2">
            <label htmlFor={`${baseId}-file`} className="text-xs font-semibold text-[#475569]">
              Archivo (PDF, PNG, JPG, WEBP o ZIP — si es imagen, generamos vista previa con marca de agua automática)
            </label>
            <input
              id={`${baseId}-file`}
              type="file"
              onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
              className="rounded-md border border-dashed border-[#94a3b8] bg-[#F8FAFC] p-3 text-sm text-[#0D1117]"
            />
            {selectedFile && (
              <p className="font-mono-data text-xs text-[#475569]">
                Seleccionado: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-url`} className="text-xs font-semibold text-[#475569]">
              URL privada que se liberará al acreditar el pago
            </label>
            <input
              id={`${baseId}-url`}
              type="url"
              placeholder="https://drive.google.com/..."
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              className="min-h-11 rounded-md border border-[#94a3b8] px-3.5 py-2 text-base text-[#0D1117]"
            />
          </div>
        )}
      </fieldset>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-md border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-sm font-medium text-[#9f1239]"
        >
          {errorMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CBD5E1] pt-5">
        <p className="inline-flex items-center gap-1.5 text-xs text-[#64748b]">
          <Lock className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
          <span>El archivo se guarda en bóveda privada hasta recibir webhook de pago CoDi.</span>
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#e73f11] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#c9340c] disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Protegiendo entrega...</span>
            </>
          ) : (
            <>
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Crear liga de cobro CoDi</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
