import { clampNonNegative, roundCurrency } from "./math.ts";

export type MxTaxRegime = "RESICO" | "PFAE";
export type MxClientType = "PERSONA_MORAL" | "PERSONA_FISICA" | "EXTRANJERO";
export type MxTaxDirection =
  | "subtotal_to_net"
  | "bank_net_to_subtotal"
  | "free_net_to_subtotal";

export interface MxTaxInput {
  amount: number;
  direction: MxTaxDirection;
  regime: MxTaxRegime;
  clientType: MxClientType;
  vatRate: 0.16 | 0.08 | 0;
  applyTwoThirdsVatRetention: boolean;
  estimatedMonthlyIsrRate?: number;
}

export interface MxTaxResult {
  subtotal: number;
  effectiveVatRate: number;
  vatAmount: number;
  retentionIsrRate: number;
  retentionIsrAmount: number;
  retentionVatRate: number;
  retentionVatAmount: number;
  bankDepositNet: number;
  vatPayableToSat: number;
  estimatedOwnIsrToReserve: number;
  estimatedFreeCash: number;
}

export const DEFAULT_MX_TAX_INPUT: MxTaxInput = {
  amount: 10000,
  direction: "subtotal_to_net",
  regime: "RESICO",
  clientType: "PERSONA_MORAL",
  vatRate: 0.16,
  applyTwoThirdsVatRetention: true,
  estimatedMonthlyIsrRate: 0.015,
};

export function calculateMxTax(input: MxTaxInput): MxTaxResult {
  const safeAmount = clampNonNegative(input.amount);
  const effectiveVatRate =
    input.clientType === "EXTRANJERO" && input.vatRate === 0 ? 0 : input.vatRate;

  const retentionIsrRate =
    input.clientType === "PERSONA_MORAL"
      ? input.regime === "RESICO"
        ? 0.0125
        : 0.1
      : 0;

  const retentionVatRate =
    input.clientType === "PERSONA_MORAL" &&
    input.applyTwoThirdsVatRetention &&
    effectiveVatRate > 0
      ? (2 / 3) * effectiveVatRate
      : 0;

  const defaultOwnIsrRate = input.regime === "RESICO" ? 0.015 : 0.2;
  const ownIsrRate =
    input.estimatedMonthlyIsrRate !== undefined && Number.isFinite(input.estimatedMonthlyIsrRate)
      ? Math.min(0.45, clampNonNegative(input.estimatedMonthlyIsrRate))
      : defaultOwnIsrRate;

  let subtotal = 0;
  if (input.direction === "subtotal_to_net") {
    subtotal = roundCurrency(safeAmount);
  } else if (input.direction === "bank_net_to_subtotal") {
    const bankFactor = Math.max(0.05, 1 + effectiveVatRate - retentionIsrRate - retentionVatRate);
    subtotal = roundCurrency(safeAmount / bankFactor);
  } else {
    const freeCashFactor = Math.max(0.05, 1 - ownIsrRate);
    subtotal = roundCurrency(safeAmount / freeCashFactor);
  }

  const vatAmount = roundCurrency(subtotal * effectiveVatRate);
  const retentionIsrAmount = roundCurrency(subtotal * retentionIsrRate);
  const retentionVatAmount = roundCurrency(vatAmount * (retentionVatRate > 0 ? 2 / 3 : 0));

  const bankDepositNet = roundCurrency(
    subtotal + vatAmount - retentionIsrAmount - retentionVatAmount
  );

  const vatPayableToSat = roundCurrency(Math.max(0, vatAmount - retentionVatAmount));
  const estimatedOwnIsrToReserve = roundCurrency(
    Math.max(0, subtotal * ownIsrRate - retentionIsrAmount)
  );
  const estimatedFreeCash = roundCurrency(
    Math.max(0, bankDepositNet - vatPayableToSat - estimatedOwnIsrToReserve)
  );

  return {
    subtotal,
    effectiveVatRate,
    vatAmount,
    retentionIsrRate,
    retentionIsrAmount,
    retentionVatRate,
    retentionVatAmount,
    bankDepositNet,
    vatPayableToSat,
    estimatedOwnIsrToReserve,
    estimatedFreeCash,
  };
}
