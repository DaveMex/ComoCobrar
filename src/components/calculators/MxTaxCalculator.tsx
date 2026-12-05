"use client";

import React, { useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  calculateMxTax,
  DEFAULT_MX_TAX_INPUT,
  type MxClientType,
  type MxTaxDirection,
  type MxTaxInput,
  type MxTaxRegime,
} from "@/lib/calculators/mxTax";
import { formatCurrency, formatPercent } from "@/lib/calculators/math";
import { EcosystemCtaBar } from "./EcosystemCtaBar";

interface MxTaxCalculatorProps {
  initialPreset?: Partial<MxTaxInput>;
}

function parseAmount(value: string): number {
  const cleaned = value.replace(/,/g, "").trim();
  if (!cleaned) return 0;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function MxTaxCalculator({ initialPreset }: MxTaxCalculatorProps) {
  const baseId = useId();
  const [formState, setFormState] = useState<MxTaxInput>({
    ...DEFAULT_MX_TAX_INPUT,
    ...initialPreset,
  });

  const result = useMemo(() => calculateMxTax(formState), [formState]);

  const amountLabel =
    formState.direction === "subtotal_to_net"
      ? "Subtotal a cobrar antes de impuestos (MXN)"
      : formState.direction === "bank_net_to_subtotal"
        ? "Monto neto que quieres ver depositado en tu banco (MXN)"
        : "Dinero realmente libre deseado tras apartar impuestos (MXN)";

  const handleReset = () => {
    setFormState({ ...DEFAULT_MX_TAX_INPUT, ...initialPreset });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-labelledby={`${baseId}-form-title`}
        className="space-y-5 rounded-lg border border-[#CBD5E1] bg-white p-5 sm:p-6 lg:col-span-6"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#CBD5E1] pb-4">
          <h2 id={`${baseId}-form-title`} className="text-base font-bold text-[#0D1117]">
            Configuración fiscal México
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

        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#0D1117]">Dirección del cálculo</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                { value: "subtotal_to_net", label: "Subtotal → Neto" },
                { value: "bank_net_to_subtotal", label: "Neto banco → Subtotal" },
                { value: "free_net_to_subtotal", label: "Neto libre → Subtotal" },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                htmlFor={`${baseId}-dir-${opt.value}`}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                  formState.direction === opt.value
                    ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                    : "border-[#CBD5E1] bg-white text-[#475569]"
                }`}
              >
                <input
                  id={`${baseId}-dir-${opt.value}`}
                  type="radio"
                  name={`${baseId}-direction`}
                  value={opt.value}
                  checked={formState.direction === opt.value}
                  onChange={() =>
                    setFormState((prev) => ({
                      ...prev,
                      direction: opt.value as MxTaxDirection,
                    }))
                  }
                  className="h-4 w-4 shrink-0"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${baseId}-amount`} className="text-sm font-semibold text-[#0D1117]">
            {amountLabel}
          </label>
          <input
            id={`${baseId}-amount`}
            name="amount"
            type="number"
            inputMode="decimal"
            min={0}
            step={100}
            value={formState.amount}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                amount: parseAmount(e.target.value),
              }))
            }
            className="font-mono-data min-h-12 w-full rounded-md border border-[#94a3b8] bg-white px-3.5 py-2 text-lg font-bold text-[#0D1117]"
          />
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#0D1117]">Tu régimen fiscal</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {(
              [
                { value: "RESICO", label: "RESICO (626) — Ret. 1.25% ISR" },
                { value: "PFAE", label: "Honorarios / PFAE (612) — Ret. 10% ISR" },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                htmlFor={`${baseId}-reg-${opt.value}`}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                  formState.regime === opt.value
                    ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                    : "border-[#CBD5E1] bg-white text-[#475569]"
                }`}
              >
                <input
                  id={`${baseId}-reg-${opt.value}`}
                  type="radio"
                  name={`${baseId}-regime`}
                  value={opt.value}
                  checked={formState.regime === opt.value}
                  onChange={() =>
                    setFormState((prev) => ({
                      ...prev,
                      regime: opt.value as MxTaxRegime,
                      estimatedMonthlyIsrRate: opt.value === "RESICO" ? 0.015 : 0.2,
                    }))
                  }
                  className="h-4 w-4 shrink-0"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#0D1117]">Tipo de cliente</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                { value: "PERSONA_MORAL", label: "Persona Moral (Empresa)" },
                { value: "PERSONA_FISICA", label: "Persona Física" },
                { value: "EXTRANJERO", label: "Cliente Extranjero" },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                htmlFor={`${baseId}-client-${opt.value}`}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                  formState.clientType === opt.value
                    ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                    : "border-[#CBD5E1] bg-white text-[#475569]"
                }`}
              >
                <input
                  id={`${baseId}-client-${opt.value}`}
                  type="radio"
                  name={`${baseId}-clientType`}
                  value={opt.value}
                  checked={formState.clientType === opt.value}
                  onChange={() =>
                    setFormState((prev) => ({
                      ...prev,
                      clientType: opt.value as MxClientType,
                      vatRate: opt.value === "EXTRANJERO" ? 0 : prev.vatRate || 0.16,
                    }))
                  }
                  className="h-4 w-4 shrink-0"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-[#0D1117]">Tasa de IVA aplicable</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                { value: 0.16, label: "16% General" },
                { value: 0.08, label: "8% Frontera" },
                { value: 0, label: "0% Exportación / Exento" },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                htmlFor={`${baseId}-vat-${opt.value}`}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                  formState.vatRate === opt.value
                    ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                    : "border-[#CBD5E1] bg-white text-[#475569]"
                }`}
              >
                <input
                  id={`${baseId}-vat-${opt.value}`}
                  type="radio"
                  name={`${baseId}-vatRate`}
                  value={opt.value}
                  checked={formState.vatRate === opt.value}
                  onChange={() =>
                    setFormState((prev) => ({
                      ...prev,
                      vatRate: opt.value,
                    }))
                  }
                  className="h-4 w-4 shrink-0"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {formState.clientType === "PERSONA_MORAL" && formState.vatRate > 0 && (
          <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3.5">
            <label
              htmlFor={`${baseId}-two-thirds`}
              className="flex cursor-pointer items-start gap-2.5 text-xs font-medium text-[#0D1117]"
            >
              <input
                id={`${baseId}-two-thirds`}
                type="checkbox"
                checked={formState.applyTwoThirdsVatRetention}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    applyTwoThirdsVatRetention: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>
                Aplicar retención de <strong>2/3 de IVA</strong> (10.67% en IVA 16%, habitual en
                servicios profesionales a Personas Morales).
              </span>
            </label>
          </div>
        )}

        <div className="flex flex-col gap-1.5 border-t border-[#CBD5E1] pt-4">
          <label htmlFor={`${baseId}-own-isr`} className="text-sm font-semibold text-[#0D1117]">
            Tasa estimada de tu ISR mensual propio (%)
          </label>
          <input
            id={`${baseId}-own-isr`}
            name="estimatedMonthlyIsrRate"
            type="number"
            inputMode="decimal"
            min={0}
            max={45}
            step={0.25}
            value={Math.round(((formState.estimatedMonthlyIsrRate ?? 0.015) * 100) * 100) / 100}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                estimatedMonthlyIsrRate: Math.min(0.45, parseAmount(e.target.value) / 100),
              }))
            }
            className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
          />
          <span className="text-xs text-[#64748b]">
            En RESICO oscila entre 1.0% y 2.5% sobre ingresos cobrados; en PFAE varía según tarifa anual.
          </span>
        </div>
      </form>

      <div className="space-y-6 lg:col-span-6">
        <div
          aria-live="polite"
          className="rounded-lg border border-[#CBD5E1] bg-white p-5 sm:p-6"
        >
          <div className="border-b border-[#CBD5E1] pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
              Desglose tipo factura CFDI
            </span>
            <p className="font-mono-data mt-2 text-3xl font-bold text-[#0D1117] sm:text-4xl">
              {formatCurrency(result.bankDepositNet)}
            </p>
            <p className="mt-1 text-xs text-[#64748b]">
              Total neto que tu cliente debe depositarte en tu cuenta bancaria.
            </p>
          </div>

          <dl className="mt-4 divide-y divide-[#E2E8F0] text-sm">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#475569]">Subtotal (valor de tus honorarios)</dt>
              <dd className="font-mono-data font-bold text-[#0D1117]">
                {formatCurrency(result.subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#475569]">
                + IVA trasladado ({formatPercent(result.effectiveVatRate * 100, 0)})
              </dt>
              <dd className="font-mono-data font-semibold text-[#0D1117]">
                +{formatCurrency(result.vatAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#475569]">
                - Retención ISR ({formatPercent(result.retentionIsrRate * 100, 2)})
              </dt>
              <dd className="font-mono-data font-semibold text-[#c9340c]">
                -{formatCurrency(result.retentionIsrAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-[#475569]">
                - Retención IVA ({formatPercent(result.retentionVatRate * 100, 2)})
              </dt>
              <dd className="font-mono-data font-semibold text-[#c9340c]">
                -{formatCurrency(result.retentionVatAmount)}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3 font-bold">
              <dt className="text-[#0D1117]">Total depositado en banco</dt>
              <dd className="font-mono-data text-base text-[#15803D]">
                {formatCurrency(result.bankDepositNet)}
              </dd>
            </div>
          </dl>

          <div className="mt-4 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#475569]">
              Liquidez real estimada (después de apartar SAT)
            </h3>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-[#475569]">IVA neto por enterar (sin IVA acreditable)</dt>
                <dd className="font-mono-data font-semibold text-[#0D1117]">
                  {formatCurrency(result.vatPayableToSat)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#475569]">Reserva ISR adicional estimada</dt>
                <dd className="font-mono-data font-semibold text-[#0D1117]">
                  {formatCurrency(result.estimatedOwnIsrToReserve)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#CBD5E1] pt-2 text-sm font-bold">
                <dt className="text-[#0D1117]">Dinero realmente libre</dt>
                <dd className="font-mono-data text-[#0D1117]">
                  {formatCurrency(result.estimatedFreeCash)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <EcosystemCtaBar
          cotizaGratis={{
            concepto: "Servicios profesionales",
            monto: result.subtotal,
            moneda: "MXN",
            iva: result.effectiveVatRate > 0 ? 1 : 0,
            regimen: formState.regime === "RESICO" ? "resico" : "pfae",
          }}
          xiknalTriggerId="calc_resico_retenciones"
          xiknalRegime={formState.regime === "RESICO" ? "626" : "612"}
          xiknalTitle="Automatiza tu CFDI 4.0 con estas retenciones en Xiknal"
          xiknalDescription="Cuando tu cliente paga, Xiknal calcula tus retenciones proporcionales y timbra tu factura CFDI 4.0 ante el SAT sin entrar al portal."
        />
      </div>
    </div>
  );
}
