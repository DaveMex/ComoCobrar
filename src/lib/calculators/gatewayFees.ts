import { clampNonNegative, roundCurrency } from "./math.ts";

export type GatewayId = "spei" | "stripe_mx" | "mercadopago" | "paypal_mx" | "clip";

export interface GatewayRule {
  id: GatewayId;
  name: string;
  percentageRate: number;
  fixedFeeMxn: number;
  applyVatOnFee: boolean;
  note: string;
}

export interface GatewayComparisonInput {
  targetAmount: number;
  mode: "absorb_fee" | "pass_fee_to_client";
  monthlyTransactions?: number;
  customRules?: Partial<Record<GatewayId, { percentageRate: number; fixedFeeMxn: number }>>;
}

export interface GatewayFeeBreakdown {
  gatewayId: GatewayId;
  name: string;
  chargeToClient: number;
  baseFee: number;
  feeVat: number;
  totalFee: number;
  netReceived: number;
  effectiveFeePercent: number;
  annualSavingsWithSpei: number;
  note: string;
}

export const DEFAULT_GATEWAY_RULES: ReadonlyArray<GatewayRule> = [
  {
    id: "spei",
    name: "SPEI Directo (CLABE)",
    percentageRate: 0,
    fixedFeeMxn: 0,
    applyVatOnFee: false,
    note: "Transferencia bancaria directa sin intermediario",
  },
  {
    id: "stripe_mx",
    name: "Stripe México",
    percentageRate: 0.036,
    fixedFeeMxn: 3,
    applyVatOnFee: true,
    note: "Tarjetas nacionales (3.6% + $3.00 + IVA)",
  },
  {
    id: "mercadopago",
    name: "Mercado Pago",
    percentageRate: 0.0349,
    fixedFeeMxn: 4,
    applyVatOnFee: true,
    note: "Checkout acreditación inmediata (3.49% + $4.00 + IVA)",
  },
  {
    id: "paypal_mx",
    name: "PayPal México",
    percentageRate: 0.0395,
    fixedFeeMxn: 4,
    applyVatOnFee: true,
    note: "Comercio nacional estándar (3.95% + $4.00 + IVA)",
  },
  {
    id: "clip",
    name: "Clip (Link / Terminal)",
    percentageRate: 0.036,
    fixedFeeMxn: 0,
    applyVatOnFee: true,
    note: "Tarjetas crédito/débito estándar (3.6% + IVA)",
  },
];

export function calculateGatewayComparison(
  input: GatewayComparisonInput
): GatewayFeeBreakdown[] {
  const targetAmount = clampNonNegative(input.targetAmount);
  const monthlyTransactions = Math.max(1, clampNonNegative(input.monthlyTransactions ?? 4));

  return DEFAULT_GATEWAY_RULES.map((rule) => {
    const custom = input.customRules?.[rule.id];
    const percentageRate =
      custom && Number.isFinite(custom.percentageRate)
        ? Math.min(0.25, clampNonNegative(custom.percentageRate))
        : rule.percentageRate;
    const fixedFeeMxn =
      custom && Number.isFinite(custom.fixedFeeMxn)
        ? clampNonNegative(custom.fixedFeeMxn)
        : rule.fixedFeeMxn;
    const vatMult = rule.applyVatOnFee ? 1.16 : 1;

    if (targetAmount === 0) {
      return {
        gatewayId: rule.id,
        name: rule.name,
        chargeToClient: 0,
        baseFee: 0,
        feeVat: 0,
        totalFee: 0,
        netReceived: 0,
        effectiveFeePercent: 0,
        annualSavingsWithSpei: 0,
        note: rule.note,
      };
    }

    let chargeToClient = targetAmount;
    if (input.mode === "pass_fee_to_client") {
      const denom = Math.max(0.05, 1 - percentageRate * vatMult);
      chargeToClient = roundCurrency((targetAmount + fixedFeeMxn * vatMult) / denom);
    }

    const baseFee = roundCurrency(chargeToClient * percentageRate + fixedFeeMxn);
    const feeVat = rule.applyVatOnFee ? roundCurrency(baseFee * 0.16) : 0;
    const totalFee = roundCurrency(baseFee + feeVat);
    const netReceived =
      input.mode === "pass_fee_to_client"
        ? roundCurrency(chargeToClient - totalFee)
        : roundCurrency(Math.max(0, chargeToClient - totalFee));

    const effectiveFeePercent =
      chargeToClient > 0 ? roundCurrency((totalFee / chargeToClient) * 100) : 0;
    const annualSavingsWithSpei = roundCurrency(totalFee * monthlyTransactions * 12);

    return {
      gatewayId: rule.id,
      name: rule.name,
      chargeToClient,
      baseFee,
      feeVat,
      totalFee,
      netReceived,
      effectiveFeePercent,
      annualSavingsWithSpei,
      note: rule.note,
    };
  });
}
