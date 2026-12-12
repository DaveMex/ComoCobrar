"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  FileImage,
  Lock,
  Mail,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import {
  buildWhatsAppDeepLink,
  formatEmailCopy,
  getTemplateByScenarioAndTone,
  MESSAGE_TONES,
  PAYMENT_SCENARIOS,
  renderMessageTemplate,
  sanitizeWhatsAppPhone,
  type MessageTone,
  type PaymentScenario,
} from "@/lib/whatsapp/templates";
import { EcosystemCtaBar } from "@/components/calculators/EcosystemCtaBar";

export function WhatsAppMessagesTool() {
  const [scenario, setScenario] = useState<PaymentScenario>("anticipo");
  const [tone, setTone] = useState<MessageTone>("profesional");

  const [clientName, setClientName] = useState("Mariana López");
  const [senderName, setSenderName] = useState("Estudio Xiknal");
  const [concept, setConcept] = useState("Diseño de identidad visual y manual de marca");
  const [amountRaw, setAmountRaw] = useState("8500");
  const [currency, setCurrency] = useState<"MXN" | "USD">("MXN");
  const [dueDateLabel, setDueDateLabel] = useState("viernes 18 de diciembre");
  const [paymentInstructions, setPaymentInstructions] = useState(
    "SPEI sin comisión\nBanco: BBVA México\nCLABE: 012180015012345678\nTitular: Tu nombre o estudio"
  );
  const [clientPhone, setClientPhone] = useState("");

  const [customSubject, setCustomSubject] = useState<string | null>(null);
  const [customBody, setCustomBody] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<"whatsapp" | "email" | null>(null);

  const amountFormatted = useMemo(() => {
    const parsed = Number(amountRaw.replace(/,/g, "").trim());
    const safe = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    const formatted = new Intl.NumberFormat("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safe);
    return `$${formatted} ${currency}`;
  }, [amountRaw, currency]);

  const template = useMemo(
    () => getTemplateByScenarioAndTone(scenario, tone),
    [scenario, tone]
  );

  const rendered = useMemo(
    () =>
      renderMessageTemplate(template, {
        clientName,
        senderName,
        concept,
        amountFormatted,
        dueDateLabel,
        paymentInstructions,
      }),
    [template, clientName, senderName, concept, amountFormatted, dueDateLabel, paymentInstructions]
  );

  const activeSubject = customSubject ?? rendered.subject;
  const activeBody = customBody ?? rendered.body;
  const hasManualEdits = customSubject !== null || customBody !== null;

  const waUrl = useMemo(
    () => buildWhatsAppDeepLink(activeBody, clientPhone),
    [activeBody, clientPhone]
  );
  const cleanPhone = useMemo(() => sanitizeWhatsAppPhone(clientPhone), [clientPhone]);

  const selectScenario = (next: PaymentScenario) => {
    setScenario(next);
    setCustomSubject(null);
    setCustomBody(null);
  };

  const selectTone = (next: MessageTone) => {
    setTone(next);
    setCustomSubject(null);
    setCustomBody(null);
  };

  const handleCopy = async (kind: "whatsapp" | "email") => {
    const textToCopy =
      kind === "whatsapp" ? activeBody : formatEmailCopy(activeSubject, activeBody);
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedType(kind);
      window.setTimeout(() => {
        setCopiedType((current) => (current === kind ? null : current));
      }, 2200);
    } catch {
      // Fallback silencioso si clipboard no está disponible
    }
  };

  const numericAmount = Number(amountRaw.replace(/,/g, "").trim());

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Columna Izquierda: Selectores y Variables */}
        <section className="space-y-6 rounded-lg border border-[#CBD5E1] bg-white p-6 lg:col-span-6">
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              1. Elige el escenario de cobro (6 reales)
            </h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {PAYMENT_SCENARIOS.map((item) => {
                const isSelected = scenario === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectScenario(item.id)}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "border-[#0D1117] bg-[#0D1117] text-white"
                        : "border-[#CBD5E1] bg-[#F8FAFC] text-[#0D1117] hover:border-[#0D1117]"
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                    <p
                      className={`mt-0.5 text-[11px] leading-snug ${
                        isSelected ? "text-slate-300" : "text-[#475569]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 border-t border-[#CBD5E1] pt-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              2. Ajusta el tono del mensaje
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {MESSAGE_TONES.map((item) => {
                const isSelected = tone === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTone(item.id)}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-3 py-2 text-center transition-colors ${
                      isSelected
                        ? "border-[#16A34A] bg-[#ecfdf5] text-[#15803D]"
                        : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0D1117] hover:text-[#0D1117]"
                    }`}
                  >
                    <span className="block text-xs font-bold">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 border-t border-[#CBD5E1] pt-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              3. Personaliza los datos en vivo
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0D1117]">Nombre del cliente</span>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                  placeholder="Ej. Mariana López"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0D1117]">Tu nombre / estudio</span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                  placeholder="Ej. Estudio Xiknal"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">Proyecto o concepto</span>
              <input
                type="text"
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                placeholder="Ej. Desarrollo landing page corporativa"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-1.5 sm:col-span-2">
                <span className="text-xs font-semibold text-[#0D1117]">Monto a cobrar</span>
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
                  onChange={(e) => setCurrency(e.target.value as "MXN" | "USD")}
                  className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                >
                  <option value="MXN">MXN</option>
                  <option value="USD">USD</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0D1117]">
                  Fecha límite (opcional)
                </span>
                <input
                  type="text"
                  value={dueDateLabel}
                  onChange={(e) => setDueDateLabel(e.target.value)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                  placeholder="Ej. hoy antes de las 18:00"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0D1117]">
                  WhatsApp del cliente (opcional)
                </span>
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0D1117]"
                  placeholder="Ej. 5512345678 (10 dígitos)"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#0D1117]">
                Instrucciones de pago / CLABE o liga CoDi (opcional)
              </span>
              <textarea
                rows={4}
                value={paymentInstructions}
                onChange={(e) => setPaymentInstructions(e.target.value)}
                className="font-mono-data w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs leading-relaxed text-[#0D1117]"
                placeholder="Banco, CLABE o liga de Bóveda CoDi..."
              />
            </label>
          </div>
        </section>

        {/* Columna Derecha: Vista previa editable y acciones */}
        <section className="space-y-5 lg:col-span-6">
          <div className="rounded-lg border border-[#CBD5E1] bg-white p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#CBD5E1] pb-3">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                  Vista previa lista para enviar
                </span>
                <h2 className="text-base font-bold text-[#0D1117]">
                  Edita libremente el texto si lo necesitas
                </h2>
              </div>

              {hasManualEdits && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomSubject(null);
                    setCustomBody(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restaurar plantilla</span>
                </button>
              )}
            </div>

            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                  Asunto sugerido (si lo mandas por correo)
                </span>
                <input
                  type="text"
                  value={activeSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0D1117]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                  Cuerpo del mensaje (WhatsApp / Correo)
                </span>
                <textarea
                  rows={12}
                  value={activeBody}
                  onChange={(e) => setCustomBody(e.target.value)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-3 text-sm leading-relaxed text-[#0D1117]"
                />
              </label>

              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void handleCopy("whatsapp")}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0D1117] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
                >
                  {copiedType === "whatsapp" ? (
                    <>
                      <Check className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                      <span>Mensaje copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar mensaje</span>
                    </>
                  )}
                </button>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {cleanPhone ? "Enviar directo en WhatsApp" : "Abrir en WhatsApp"}
                  </span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => void handleCopy("email")}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117] hover:bg-[#F8FAFC]"
              >
                {copiedType === "email" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                    <span>Asunto y cuerpo copiados para correo</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
                    <span>Copiar asunto + cuerpo para correo</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Puentes internos hacia Ficha PNG y Bóveda CoDi */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/herramientas/ficha-visual-cobro"
              className="flex flex-col justify-between rounded-lg border border-[#CBD5E1] bg-white p-4 transition-colors hover:border-[#0D1117]"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#15803D]">
                  <FileImage className="h-3.5 w-3.5" aria-hidden="true" />
                  Complemento PNG
                </span>
                <p className="text-sm font-bold text-[#0D1117]">
                  Generar Ficha Visual con CLABE
                </p>
                <p className="text-xs text-[#475569]">
                  Acompaña tu mensaje con una tarjeta limpia en PNG lista para WhatsApp.
                </p>
              </div>
            </Link>

            <Link
              href={`/nuevo?monto=${encodeURIComponent(
                Number.isFinite(numericAmount) && numericAmount > 0 ? String(numericAmount) : "1500"
              )}&concepto=${encodeURIComponent(concept.slice(0, 80))}`}
              className="flex flex-col justify-between rounded-lg border border-[#a7f3d0] bg-[#ecfdf5]/70 p-4 transition-colors hover:border-[#16A34A]"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#15803D]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Bóveda CoDi 0%
                </span>
                <p className="text-sm font-bold text-[#0D1117]">
                  Proteger entregable contra pago CoDi
                </p>
                <p className="text-xs text-[#475569]">
                  Libera tu archivo o link automáticamente al acreditarse el pago por Pey.mx.
                </p>
              </div>
            </Link>
          </div>
        </section>
      </div>

      <EcosystemCtaBar
        cotizaGratis={{
          concepto: concept,
          monto: Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : 0,
          moneda: currency,
          iva: 1,
        }}
        xiknalTriggerId="mensajes_whatsapp"
        xiknalTitle="¿Quieres automatizar recordatorios de cobro, contrato y factura CFDI 4.0?"
        xiknalDescription="Con Xiknal dejas de perseguir pagos manualmente: envía propuestas interactivas con anticipo SPEI 0%, recordatorios automáticos y timbrado ante el SAT."
      />
    </div>
  );
}
