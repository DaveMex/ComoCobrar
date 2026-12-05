"use client";

import React, { useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  calculateFreelanceRate,
  DEFAULT_FREELANCE_RATE_INPUT,
  type FreelanceRateInput,
} from "@/lib/calculators/freelanceRate";
import { formatCurrency } from "@/lib/calculators/math";
import { EcosystemCtaBar } from "./EcosystemCtaBar";

interface FreelanceRateCalculatorProps {
  initialPreset?: Partial<FreelanceRateInput> & { defaultConcept?: string };
}

function parseNum(value: string, fallback = 0): number {
  const cleaned = value.replace(/,/g, "").trim();
  if (!cleaned) return 0;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export function FreelanceRateCalculator({ initialPreset }: FreelanceRateCalculatorProps) {
  const baseId = useId();
  const [formState, setFormState] = useState<FreelanceRateInput>({
    ...DEFAULT_FREELANCE_RATE_INPUT,
    ...initialPreset,
  });
  const [concept, setConcept] = useState(
    initialPreset?.defaultConcept ?? "Servicios profesionales freelance"
  );

  const result = useMemo(() => calculateFreelanceRate(formState), [formState]);

  const handleReset = () => {
    setFormState({ ...DEFAULT_FREELANCE_RATE_INPUT, ...initialPreset });
    setConcept(initialPreset?.defaultConcept ?? "Servicios profesionales freelance");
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
            Tus metas y costos mensuales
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
            <label htmlFor={`${baseId}-net`} className="text-sm font-semibold text-[#0D1117]">
              Meta mensual libre (MXN)
            </label>
            <input
              id={`${baseId}-net`}
              name="desiredMonthlyNet"
              type="number"
              inputMode="decimal"
              min={0}
              step={500}
              value={formState.desiredMonthlyNet}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  desiredMonthlyNet: parseNum(e.target.value),
                }))
              }
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
            <span className="text-xs text-[#64748b]">Lo que quieres ganar para ti al mes.</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-costs`} className="text-sm font-semibold text-[#0D1117]">
              Gastos fijos mensuales (MXN)
            </label>
            <input
              id={`${baseId}-costs`}
              name="monthlyFixedCosts"
              type="number"
              inputMode="decimal"
              min={0}
              step={250}
              value={formState.monthlyFixedCosts}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  monthlyFixedCosts: parseNum(e.target.value),
                }))
              }
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
            <span className="text-xs text-[#64748b]">Internet, software, equipo, contador, renta.</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-days`} className="text-sm font-semibold text-[#0D1117]">
              Días laborables al mes
            </label>
            <input
              id={`${baseId}-days`}
              name="workingDaysPerMonth"
              type="number"
              inputMode="numeric"
              min={1}
              max={31}
              value={formState.workingDaysPerMonth}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  workingDaysPerMonth: Math.max(1, Math.min(31, parseNum(e.target.value, 1))),
                }))
              }
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-hours`} className="text-sm font-semibold text-[#0D1117]">
              Horas facturables por día
            </label>
            <input
              id={`${baseId}-hours`}
              name="billableHoursPerDay"
              type="number"
              inputMode="decimal"
              min={1}
              max={16}
              step={0.5}
              value={formState.billableHoursPerDay}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  billableHoursPerDay: Math.max(0.5, Math.min(16, parseNum(e.target.value, 1))),
                }))
              }
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
            <span className="text-xs text-[#64748b]">Descuenta tiempo de ventas y admin (ej. 5h).</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-buffer`} className="text-sm font-semibold text-[#0D1117]">
              Colchón imprevistos / vacaciones (%)
            </label>
            <input
              id={`${baseId}-buffer`}
              name="contingencyBufferPercent"
              type="number"
              inputMode="decimal"
              min={0}
              max={100}
              value={formState.contingencyBufferPercent}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  contingencyBufferPercent: Math.min(100, parseNum(e.target.value)),
                }))
              }
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-proj-hours`} className="text-sm font-semibold text-[#0D1117]">
              Horas estimadas del proyecto
            </label>
            <input
              id={`${baseId}-proj-hours`}
              name="projectHoursEstimate"
              type="number"
              inputMode="decimal"
              min={0}
              step={1}
              value={formState.projectHoursEstimate}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  projectHoursEstimate: parseNum(e.target.value),
                }))
              }
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-[#CBD5E1] pt-4">
          <label htmlFor={`${baseId}-concept`} className="text-sm font-semibold text-[#0D1117]">
            Concepto del servicio (opcional para cotizar)
          </label>
          <input
            id={`${baseId}-concept`}
            name="concept"
            type="text"
            maxLength={140}
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            className="min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
          />
        </div>
      </form>

      <div className="space-y-6 lg:col-span-6">
        <div
          aria-live="polite"
          className="rounded-lg border border-[#CBD5E1] bg-white p-5 sm:p-6"
        >
          <div className="border-b border-[#CBD5E1] pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#e73f11]">
              Resultado recomendado (antes de IVA)
            </span>
            <p className="font-mono-data mt-2 text-3xl font-bold text-[#0D1117] sm:text-4xl">
              {formatCurrency(result.suggestedProjectPrice)}
            </p>
            <p className="mt-1 text-xs text-[#64748b]">
              Precio sugerido para {formState.projectHoursEstimate} horas facturables ({result.monthlyBillableHours} h/mes disponibles).
            </p>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3.5">
              <dt className="font-mono text-xs uppercase text-[#64748b]">Tarifa por hora</dt>
              <dd className="font-mono-data mt-1 text-xl font-bold text-[#0D1117]">
                {formatCurrency(result.hourlyRate)}
              </dd>
            </div>
            <div className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-3.5">
              <dt className="font-mono text-xs uppercase text-[#64748b]">Tarifa por jornada</dt>
              <dd className="font-mono-data mt-1 text-xl font-bold text-[#0D1117]">
                {formatCurrency(result.dailyRate)}
              </dd>
            </div>
          </dl>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-[#CBD5E1] bg-white p-3">
              <p className="font-mono text-[11px] font-bold uppercase text-[#64748b]">
                Base (-10%)
              </p>
              <p className="font-mono-data mt-1 text-sm font-bold text-[#0D1117]">
                {formatCurrency(result.conservativeProjectPrice)}
              </p>
            </div>
            <div className="rounded-md border-2 border-[#0D1117] bg-[#F8FAFC] p-3">
              <p className="font-mono text-[11px] font-bold uppercase text-[#e73f11]">
                Estándar
              </p>
              <p className="font-mono-data mt-1 text-sm font-bold text-[#0D1117]">
                {formatCurrency(result.suggestedProjectPrice)}
              </p>
            </div>
            <div className="rounded-md border border-[#CBD5E1] bg-white p-3">
              <p className="font-mono text-[11px] font-bold uppercase text-[#64748b]">
                Urgente (+25%)
              </p>
              <p className="font-mono-data mt-1 text-sm font-bold text-[#0D1117]">
                {formatCurrency(result.urgentProjectPrice)}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#64748b]">
            Meta bruta mensual necesaria para cubrir costos y colchón:{" "}
            <strong className="font-mono-data text-[#0D1117]">
              {formatCurrency(result.requiredMonthlyGross)}
            </strong>
            .
          </p>
        </div>

        <EcosystemCtaBar
          cotizaGratis={{
            concepto: concept,
            monto: result.suggestedProjectPrice,
            moneda: "MXN",
            iva: 1,
          }}
          xiknalTriggerId="calc_tarifa_freelance"
          xiknalTitle="Envía este precio como propuesta con contrato y anticipo"
          xiknalDescription="En Xiknal puedes escalar tu tarifa en paquetes, firmar contrato digital SHA-256 y cobrar el 50% por SPEI con 0% comisión."
        />
      </div>
    </div>
  );
}
