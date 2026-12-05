import { clampNonNegative, roundCurrency } from "./math.ts";

export type UsdChannelId = "wise" | "payoneer" | "paypal_intl" | "bank_swift";

export interface UsdChannelPreset {
  id: UsdChannelId;
  name: string;
  percentFee: number;
  fixedUsdFee: number;
  spreadPercent: number;
  note: string;
}

export interface UsdCollectionInput {
  amountUsd: number;
  exchangeRateMxn: number;
  channel: UsdChannelId;
  channelSpreadPercent: number;
  channelFixedUsdFee: number;
  channelPercentFee: number;
  isExportOfServicesZeroVat: boolean;
}

export interface UsdCollectionResult {
  grossUsd: number;
  channelFeeUsd: number;
  netUsdAfterFees: number;
  effectiveExchangeRate: number;
  grossMxnAtSpot: number;
  netMxnEstimated: number;
  totalLossMxn: number;
  appliedVatRate: 0 | 0.16;
}

export const DEFAULT_USD_CHANNELS: ReadonlyArray<UsdChannelPreset> = [
  {
    id: "wise",
    name: "Wise",
    percentFee: 0.006,
    fixedUsdFee: 1.5,
    spreadPercent: 0.004,
    note: "Tipo de cambio cercano al medio de mercado",
  },
  {
    id: "payoneer",
    name: "Payoneer",
    percentFee: 0.01,
    fixedUsdFee: 0,
    spreadPercent: 0.02,
    note: "Recepción USD + retiro a banco MX (~2% spread)",
  },
  {
    id: "paypal_intl",
    name: "PayPal Internacional",
    percentFee: 0.054,
    fixedUsdFee: 0.3,
    spreadPercent: 0.035,
    note: "5.4% + $0.30 USD + margen cambiario al convertir",
  },
  {
    id: "bank_swift",
    name: "Transferencia Bancaria SWIFT",
    percentFee: 0,
    fixedUsdFee: 35,
    spreadPercent: 0.025,
    note: "Comisión fija bancaria + tipo de cambio de ventanilla",
  },
];

export function calculateUsdCollection(input: UsdCollectionInput): UsdCollectionResult {
  const grossUsd = clampNonNegative(input.amountUsd);
  const spotRate = Math.max(1, clampNonNegative(input.exchangeRateMxn));
  const percentFee = Math.min(0.25, clampNonNegative(input.channelPercentFee));
  const fixedUsdFee = clampNonNegative(input.channelFixedUsdFee);
  const spreadPercent = Math.min(0.2, clampNonNegative(input.channelSpreadPercent));

  if (grossUsd === 0) {
    return {
      grossUsd: 0,
      channelFeeUsd: 0,
      netUsdAfterFees: 0,
      effectiveExchangeRate: roundCurrency(spotRate),
      grossMxnAtSpot: 0,
      netMxnEstimated: 0,
      totalLossMxn: 0,
      appliedVatRate: input.isExportOfServicesZeroVat ? 0 : 0.16,
    };
  }

  const channelFeeUsd = roundCurrency(Math.min(grossUsd, grossUsd * percentFee + fixedUsdFee));
  const netUsdAfterFees = roundCurrency(Math.max(0, grossUsd - channelFeeUsd));
  const conversionRate = spotRate * (1 - spreadPercent);
  const grossMxnAtSpot = roundCurrency(grossUsd * spotRate);
  const netMxnEstimated = roundCurrency(netUsdAfterFees * conversionRate);
  const effectiveExchangeRate =
    grossUsd > 0 ? roundCurrency(netMxnEstimated / grossUsd) : roundCurrency(conversionRate);
  const totalLossMxn = roundCurrency(Math.max(0, grossMxnAtSpot - netMxnEstimated));

  return {
    grossUsd,
    channelFeeUsd,
    netUsdAfterFees,
    effectiveExchangeRate,
    grossMxnAtSpot,
    netMxnEstimated,
    totalLossMxn,
    appliedVatRate: input.isExportOfServicesZeroVat ? 0 : 0.16,
  };
}
