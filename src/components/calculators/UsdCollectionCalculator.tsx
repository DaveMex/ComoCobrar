"use client";

import React, { useId, useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, RotateCcw } from "lucide-react";
import {
  calculateUsdCollection,
  DEFAULT_USD_CHANNELS,
  type UsdChannelId,
} from "@/lib/calculators/usdCollection";
import { formatCurrency } from "@/lib/calculators/math";
import { EcosystemCtaBar } from "./EcosystemCtaBar";

interface UsdCollectionCalculatorProps {
  initialAmountUsd?: number;
}

function parseAmount(value: string): number {
  const cleaned = value.replace(/,/g, "").trim();
  if (!cleaned) return 0;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

const EXPORT_CHECKLIST = [
  "El servicio debe ser prestado desde México y aprovechado exclusivamente en el extranjero (Art. 29 LIVA).",
  "El cliente extranjero no debe tener establecimiento permanente en México.",
  "El pago debe provenir de una cuenta bancaria en el extranjero o institución financiera fuera de México.",
  "En tu factura CFDI 4.0 (o Commercial Invoice) utiliza RFC genérico extranjero XEXX010101000 con objeto de impuesto 02 y tasa 0% IVA.",
] as const;

function getSafeExternalUrl(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

const WISE_AFFILIATE_URL = getSafeExternalUrl(process.env.NEXT_PUBLIC_AFFILIATE_WISE_URL);
const PAYONEER_AFFILIATE_URL = getSafeExternalUrl(process.env.NEXT_PUBLIC_AFFILIATE_PAYONEER_URL);

export function UsdCollectionCalculator({ initialAmountUsd = 1500 }: UsdCollectionCalculatorProps) {
  const baseId = useId();
  const [amountUsd, setAmountUsd] = useState(initialAmountUsd);
  const [exchangeRateMxn, setExchangeRateMxn] = useState(20.15);
  const [channelId, setChannelId] = useState<UsdChannelId>("wise");
  const [isExportZeroVat, setIsExportZeroVat] = useState(true);

  const selectedPreset =
    DEFAULT_USD_CHANNELS.find((c) => c.id === channelId) ?? DEFAULT_USD_CHANNELS[0];

  const [percentFeePct, setPercentFeePct] = useState(selectedPreset.percentFee * 100);
  const [fixedUsdFee, setFixedUsdFee] = useState(selectedPreset.fixedUsdFee);
  const [spreadPct, setSpreadPct] = useState(selectedPreset.spreadPercent * 100);

  const handleSelectChannel = (nextId: UsdChannelId) => {
    const preset = DEFAULT_USD_CHANNELS.find((c) => c.id === nextId) ?? DEFAULT_USD_CHANNELS[0];
    setChannelId(nextId);
    setPercentFeePct(Math.round(preset.percentFee * 10000) / 100);
    setFixedUsdFee(preset.fixedUsdFee);
    setSpreadPct(Math.round(preset.spreadPercent * 10000) / 100);
  };

  const handleReset = () => {
    setAmountUsd(initialAmountUsd);
    setExchangeRateMxn(20.15);
    setIsExportZeroVat(true);
    handleSelectChannel("wise");
  };

  const result = useMemo(
    () =>
      calculateUsdCollection({
        amountUsd,
        exchangeRateMxn,
        channel: channelId,
        channelPercentFee: percentFeePct / 100,
        channelFixedUsdFee: fixedUsdFee,
        channelSpreadPercent: spreadPct / 100,
        isExportOfServicesZeroVat: isExportZeroVat,
      }),
    [amountUsd, exchangeRateMxn, channelId, percentFeePct, fixedUsdFee, spreadPct, isExportZeroVat]
  );

  const allChannelsComparison = useMemo(
    () =>
      DEFAULT_USD_CHANNELS.map((preset) => ({
        preset,
        calc: calculateUsdCollection({
          amountUsd,
          exchangeRateMxn,
          channel: preset.id,
          channelPercentFee: preset.percentFee,
          channelFixedUsdFee: preset.fixedUsdFee,
          channelSpreadPercent: preset.spreadPercent,
          isExportOfServicesZeroVat: isExportZeroVat,
        }),
      })),
    [amountUsd, exchangeRateMxn, isExportZeroVat]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-labelledby={`${baseId}-form-title`}
        className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-5 sm:p-6 lg:col-span-6"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#CBD5E1] pb-4">
          <h2 id={`${baseId}-form-title`} className="text-base font-bold text-[#0D1117]">
            Datos del cobro en USD
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#475569] transition-colors hover:border-[#0D1117] hover:text-[#0D1117]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reiniciar</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-usd`} className="text-sm font-semibold text-[#0D1117]">
              Monto a cobrar (USD)
            </label>
            <input
              id={`${baseId}-usd`}
              name="amountUsd"
              type="number"
              inputMode="decimal"
              min={0}
              step={50}
              value={amountUsd}
              onChange={(e) => setAmountUsd(parseAmount(e.target.value))}
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base font-bold text-[#0D1117]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-fx`} className="text-sm font-semibold text-[#0D1117]">
              Tipo de cambio spot (MXN/USD)
            </label>
            <input
              id={`${baseId}-fx`}
              name="exchangeRateMxn"
              type="number"
              inputMode="decimal"
              min={1}
              step={0.05}
              value={exchangeRateMxn}
              onChange={(e) => setExchangeRateMxn(Math.max(1, parseAmount(e.target.value)))}
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#0D1117]">Canal de recepción</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {DEFAULT_USD_CHANNELS.map((ch) => (
              <label
                key={ch.id}
                htmlFor={`${baseId}-ch-${ch.id}`}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                  channelId === ch.id
                    ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                    : "border-[#CBD5E1] bg-white text-[#475569]"
                }`}
              >
                <input
                  id={`${baseId}-ch-${ch.id}`}
                  type="radio"
                  name={`${baseId}-channel`}
                  value={ch.id}
                  checked={channelId === ch.id}
                  onChange={() => handleSelectChannel(ch.id)}
                  className="h-4 w-4 shrink-0"
                />
                <span>{ch.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-pct`} className="text-xs font-semibold text-[#475569]">
              Comisión (%)
            </label>
            <input
              id={`${baseId}-pct`}
              type="number"
              inputMode="decimal"
              min={0}
              max={25}
              step={0.1}
              value={percentFeePct}
              onChange={(e) => setPercentFeePct(Math.min(25, parseAmount(e.target.value)))}
              className="font-mono-data min-h-10 rounded-md border border-[#94a3b8] px-2.5 text-sm text-[#0D1117]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-fix`} className="text-xs font-semibold text-[#475569]">
              Fijo (USD)
            </label>
            <input
              id={`${baseId}-fix`}
              type="number"
              inputMode="decimal"
              min={0}
              step={0.5}
              value={fixedUsdFee}
              onChange={(e) => setFixedUsdFee(parseAmount(e.target.value))}
              className="font-mono-data min-h-10 rounded-md border border-[#94a3b8] px-2.5 text-sm text-[#0D1117]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor={`${baseId}-spread`} className="text-xs font-semibold text-[#475569]">
              Spread TC (%)
            </label>
            <input
              id={`${baseId}-spread`}
              type="number"
              inputMode="decimal"
              min={0}
              max={20}
              step={0.1}
              value={spreadPct}
              onChange={(e) => setSpreadPct(Math.min(20, parseAmount(e.target.value)))}
              className="font-mono-data min-h-10 rounded-md border border-[#94a3b8] px-2.5 text-sm text-[#0D1117]"
            />
          </div>
        </div>

        <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3.5">
          <label
            htmlFor={`${baseId}-export-zero`}
            className="flex cursor-pointer items-start gap-2.5 text-xs font-medium text-[#0D1117]"
          >
            <input
              id={`${baseId}-export-zero`}
              type="checkbox"
              checked={isExportZeroVat}
              onChange={(e) => setIsExportZeroVat(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <span>
              Exportación de servicios aprovechados en el extranjero (tasa <strong>0% IVA</strong>{" "}
              Art. 29 LIVA).
            </span>
          </label>
        </div>
      </form>

      <div className="space-y-6 lg:col-span-6">
        <div
          aria-live="polite"
          className="rounded-lg border border-[#CBD5E1] bg-white p-5 sm:p-6"
        >
          <div className="border-b border-[#CBD5E1] pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
              Neto estimado en pesos mexicanos ({selectedPreset.name})
            </span>
            <p className="font-mono-data mt-2 text-3xl font-bold text-[#0D1117] sm:text-4xl">
              {formatCurrency(result.netMxnEstimated, "MXN")}
            </p>
            <p className="mt-1 text-xs text-[#64748b]">
              Recibes {formatCurrency(result.netUsdAfterFees, "USD")} netos a un tipo de cambio
              efectivo de <strong className="font-mono-data">${result.effectiveExchangeRate.toFixed(2)} MXN/USD</strong>.
            </p>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3">
              <dt className="font-mono uppercase text-[#64748b]">Comisión en USD</dt>
              <dd className="font-mono-data mt-1 text-base font-bold text-[#c9340c]">
                -{formatCurrency(result.channelFeeUsd, "USD")}
              </dd>
            </div>
            <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3">
              <dt className="font-mono uppercase text-[#64748b]">Pérdida total vs spot</dt>
              <dd className="font-mono-data mt-1 text-base font-bold text-[#c9340c]">
                -{formatCurrency(result.totalLossMxn, "MXN")}
              </dd>
            </div>
          </dl>

          <div className="mt-5 space-y-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#475569]">
              Comparativa rápida (tasas de referencia)
            </h3>
            <ul className="divide-y divide-[#E2E8F0] rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-3.5">
              {allChannelsComparison.map(({ preset, calc }) => (
                <li
                  key={preset.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <span className="font-semibold text-[#0D1117]">{preset.name}</span>
                  <span className="font-mono-data font-bold text-[#15803D]">
                    {formatCurrency(calc.netMxnEstimated, "MXN")}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-md border border-[#CBD5E1] bg-white p-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D1117]">
              Checklist rápido IVA 0% (Exportación de servicios)
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs text-[#475569]">
              {EXPORT_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {(WISE_AFFILIATE_URL || PAYONEER_AFFILIATE_URL) && (
            <div className="mt-5 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                Cuentas receptoras USD recomendadas (enlace contextual)
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {WISE_AFFILIATE_URL && (
                  <a
                    href={WISE_AFFILIATE_URL}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117]"
                  >
                    <span>Abrir cuenta USD en Wise</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#64748b]" aria-hidden="true" />
                  </a>
                )}
                {PAYONEER_AFFILIATE_URL && (
                  <a
                    href={PAYONEER_AFFILIATE_URL}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0D1117] transition-colors hover:border-[#0D1117]"
                  >
                    <span>Abrir cuenta USD en Payoneer</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#64748b]" aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="mt-2 text-[11px] text-[#64748b]">
                Enlaces de referido opcionales para recibir USD desde México con menor spread
                cambiario; sin rastreadores externos.
              </p>
            </div>
          )}
        </div>

        <EcosystemCtaBar
          cotizaGratis={{
            concepto: "Servicios digitales internacionales",
            monto: amountUsd,
            moneda: "USD",
            iva: isExportZeroVat ? 0 : 1,
          }}
          xiknalTriggerId="calc_cobrar_usd"
          xiknalTitle="Emite Commercial Invoices en USD y cobra con tarjeta internacional"
          xiknalDescription="Xiknal incluye modo comercial internacional en USD/EUR junto con contratos bilingües y seguimiento de pagos."
        />
      </div>
    </div>
  );
}
