"use client";

import React, { useId, useMemo, useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import {
  calculateGatewayComparison,
  DEFAULT_GATEWAY_RULES,
  type GatewayId,
} from "@/lib/calculators/gatewayFees";
import { formatCurrency, formatPercent } from "@/lib/calculators/math";
import { EcosystemCtaBar } from "./EcosystemCtaBar";

interface GatewayFeesCalculatorProps {
  initialAmount?: number;
}

function parseAmount(value: string): number {
  const cleaned = value.replace(/,/g, "").trim();
  if (!cleaned) return 0;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function GatewayFeesCalculator({ initialAmount = 10000 }: GatewayFeesCalculatorProps) {
  const baseId = useId();
  const [targetAmount, setTargetAmount] = useState(initialAmount);
  const [mode, setMode] = useState<"absorb_fee" | "pass_fee_to_client">("pass_fee_to_client");
  const [monthlyTransactions, setMonthlyTransactions] = useState(4);
  const [showCustomRates, setShowCustomRates] = useState(false);
  const [customRules, setCustomRules] = useState<
    Partial<Record<GatewayId, { percentageRate: number; fixedFeeMxn: number }>>
  >({});

  const rows = useMemo(
    () =>
      calculateGatewayComparison({
        targetAmount,
        mode,
        monthlyTransactions,
        customRules,
      }),
    [targetAmount, mode, monthlyTransactions, customRules]
  );

  const nonSpeiRows = rows.filter((r) => r.gatewayId !== "spei");
  const maxAnnualSavings = nonSpeiRows.reduce(
    (max, r) => Math.max(max, r.annualSavingsWithSpei),
    0
  );

  const handleReset = () => {
    setTargetAmount(initialAmount);
    setMode("pass_fee_to_client");
    setMonthlyTransactions(4);
    setCustomRules({});
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-labelledby={`${baseId}-form-title`}
        className="rounded-lg border border-[#CBD5E1] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBD5E1] pb-4">
          <h2 id={`${baseId}-form-title`} className="text-base font-bold text-[#0D1117]">
            Parámetros del cobro en México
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

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-amount`} className="text-sm font-semibold text-[#0D1117]">
              Monto del proyecto o venta (MXN)
            </label>
            <input
              id={`${baseId}-amount`}
              name="targetAmount"
              type="number"
              inputMode="decimal"
              min={0}
              step={100}
              value={targetAmount}
              onChange={(e) => setTargetAmount(parseAmount(e.target.value))}
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base font-bold text-[#0D1117]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${baseId}-tx`} className="text-sm font-semibold text-[#0D1117]">
              Cobros promedio al mes
            </label>
            <input
              id={`${baseId}-tx`}
              name="monthlyTransactions"
              type="number"
              inputMode="numeric"
              min={1}
              max={500}
              value={monthlyTransactions}
              onChange={(e) =>
                setMonthlyTransactions(Math.max(1, Math.min(500, parseAmount(e.target.value) || 1)))
              }
              className="font-mono-data min-h-11 w-full rounded-md border border-[#94a3b8] bg-white px-3 py-2 text-base text-[#0D1117]"
            />
          </div>

          <fieldset className="space-y-1.5">
            <legend className="text-sm font-semibold text-[#0D1117]">¿Quién absorbe la comisión?</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label
                htmlFor={`${baseId}-mode-pass`}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${
                  mode === "pass_fee_to_client"
                    ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                    : "border-[#CBD5E1] bg-white text-[#475569]"
                }`}
              >
                <input
                  id={`${baseId}-mode-pass`}
                  type="radio"
                  name={`${baseId}-mode`}
                  value="pass_fee_to_client"
                  checked={mode === "pass_fee_to_client"}
                  onChange={() => setMode("pass_fee_to_client")}
                  className="h-4 w-4 shrink-0"
                />
                <span>Trasladar (Gross-Up)</span>
              </label>
              <label
                htmlFor={`${baseId}-mode-absorb`}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${
                  mode === "absorb_fee"
                    ? "border-[#0D1117] bg-[#F1F5F9] text-[#0D1117]"
                    : "border-[#CBD5E1] bg-white text-[#475569]"
                }`}
              >
                <input
                  id={`${baseId}-mode-absorb`}
                  type="radio"
                  name={`${baseId}-mode`}
                  value="absorb_fee"
                  checked={mode === "absorb_fee"}
                  onChange={() => setMode("absorb_fee")}
                  className="h-4 w-4 shrink-0"
                />
                <span>Absorber comisión</span>
              </label>
            </div>
          </fieldset>
        </div>

        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            aria-expanded={showCustomRates}
            aria-controls={`${baseId}-custom-rates`}
            onClick={() => setShowCustomRates((v) => !v)}
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0D1117]"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${showCustomRates ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
            <span>Personalizar porcentajes o cuotas fijas de pasarelas</span>
          </button>

          {showCustomRates && (
            <div
              id={`${baseId}-custom-rates`}
              className="mt-4 grid gap-3 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {DEFAULT_GATEWAY_RULES.filter((r) => r.id !== "spei").map((rule) => {
                const current = customRules[rule.id] ?? {
                  percentageRate: rule.percentageRate,
                  fixedFeeMxn: rule.fixedFeeMxn,
                };
                return (
                  <div key={rule.id} className="space-y-2 rounded border border-[#CBD5E1] bg-white p-3">
                    <p className="text-xs font-bold text-[#0D1117]">{rule.name}</p>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={`${baseId}-pct-${rule.id}`}
                        className="font-mono text-[11px] text-[#64748b]"
                      >
                        Tasa (%)
                      </label>
                      <input
                        id={`${baseId}-pct-${rule.id}`}
                        type="number"
                        inputMode="decimal"
                        step={0.05}
                        min={0}
                        max={25}
                        value={Math.round(current.percentageRate * 10000) / 100}
                        onChange={(e) =>
                          setCustomRules((prev) => ({
                            ...prev,
                            [rule.id]: {
                              percentageRate: Math.min(0.25, parseAmount(e.target.value) / 100),
                              fixedFeeMxn: current.fixedFeeMxn,
                            },
                          }))
                        }
                        className="font-mono-data min-h-9 rounded border border-[#94a3b8] px-2 text-sm text-[#0D1117]"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={`${baseId}-fix-${rule.id}`}
                        className="font-mono text-[11px] text-[#64748b]"
                      >
                        Fijo (MXN)
                      </label>
                      <input
                        id={`${baseId}-fix-${rule.id}`}
                        type="number"
                        inputMode="decimal"
                        step={0.5}
                        min={0}
                        value={current.fixedFeeMxn}
                        onChange={(e) =>
                          setCustomRules((prev) => ({
                            ...prev,
                            [rule.id]: {
                              percentageRate: current.percentageRate,
                              fixedFeeMxn: parseAmount(e.target.value),
                            },
                          }))
                        }
                        className="font-mono-data min-h-9 rounded border border-[#94a3b8] px-2 text-sm text-[#0D1117]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </form>

      {/* Banner de ahorro anual SPEI 0% */}
      <div
        aria-live="polite"
        className="flex flex-col justify-between gap-3 rounded-lg border border-[#a7f3d0] bg-[#ecfdf5] p-5 sm:flex-row sm:items-center"
      >
        <div className="space-y-1">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
            Ahorro potencial cobrando vía SPEI directo (0%)
          </span>
          <p className="text-sm text-[#0D1117]">
            Con {monthlyTransactions} cobros mensuales de {formatCurrency(targetAmount)}, ahorrarías hasta{" "}
            <strong className="font-mono-data text-[#15803D]">
              {formatCurrency(maxAnnualSavings)}
            </strong>{" "}
            al año en comisiones + IVA.
          </p>
        </div>
      </div>

      {/* Tabla comparativa responsiva */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={`${baseId}-table-caption`}
        className="table-wrapper"
      >
        <table className="responsive-table">
          <caption
            id={`${baseId}-table-caption`}
            className="border-b border-[#CBD5E1] bg-white px-4 py-3 text-left text-sm font-bold text-[#0D1117]"
          >
            Comparativa de comisiones reales (incluye 16% IVA sobre comisión de pasarela)
          </caption>
          <thead>
            <tr>
              <th scope="col">Medio de cobro</th>
              <th scope="col">Cobro al cliente</th>
              <th scope="col">Comisión base</th>
              <th scope="col">IVA comisión (16%)</th>
              <th scope="col">Costo total</th>
              <th scope="col">Neto que recibes</th>
              <th scope="col">Ahorro anual con SPEI</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isSpei = row.gatewayId === "spei";
              return (
                <tr key={row.gatewayId} className={isSpei ? "bg-[#ecfdf5]/40" : ""}>
                  <th scope="row">
                    <div>
                      <span className="font-semibold text-[#0D1117]">{row.name}</span>
                      <p className="mt-0.5 text-xs font-normal text-[#64748b]">{row.note}</p>
                    </div>
                  </th>
                  <td data-label="Cobro al cliente" className="font-mono-data font-semibold text-[#0D1117]">
                    {formatCurrency(row.chargeToClient)}
                  </td>
                  <td data-label="Comisión base" className="font-mono-data text-[#475569]">
                    {formatCurrency(row.baseFee)}
                  </td>
                  <td data-label="IVA comisión" className="font-mono-data text-[#475569]">
                    {formatCurrency(row.feeVat)}
                  </td>
                  <td data-label="Costo total" className="font-mono-data font-semibold text-[#c9340c]">
                    {formatCurrency(row.totalFee)}{" "}
                    <span className="text-xs font-normal text-[#64748b]">
                      ({formatPercent(row.effectiveFeePercent)})
                    </span>
                  </td>
                  <td data-label="Neto que recibes" className="font-mono-data font-bold text-[#15803D]">
                    {formatCurrency(row.netReceived)}
                  </td>
                  <td data-label="Ahorro anual SPEI" className="font-mono-data font-semibold text-[#0D1117]">
                    {isSpei ? "Base 0%" : formatCurrency(row.annualSavingsWithSpei)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <EcosystemCtaBar
        cotizaGratis={{
          concepto: "Servicios profesionales",
          monto: targetAmount,
          moneda: "MXN",
          iva: 1,
        }}
        xiknalTriggerId="calc_comisiones_spei"
        xiknalTitle="Cobra por SPEI directo con 0% comisión dentro de Xiknal"
        xiknalDescription="Ofrece a tus clientes transferencia SPEI directa a tu CLABE (sin intermediarios) junto con pago con tarjeta opcional y factura CFDI 4.0."
      />
    </div>
  );
}
