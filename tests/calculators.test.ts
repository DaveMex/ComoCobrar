import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateFreelanceRate } from "../src/lib/calculators/freelanceRate.ts";
import { calculateMxTax } from "../src/lib/calculators/mxTax.ts";
import { calculateGatewayComparison } from "../src/lib/calculators/gatewayFees.ts";
import { calculateUsdCollection, DEFAULT_USD_CHANNELS } from "../src/lib/calculators/usdCollection.ts";

describe("Motor Matemático MX — ComoCobrar.com", () => {
  it("calcula tarifa freelance por hora, día y proyecto con rangos", () => {
    const res = calculateFreelanceRate({
      desiredMonthlyNet: 35000,
      monthlyFixedCosts: 5000,
      workingDaysPerMonth: 20,
      billableHoursPerDay: 5,
      contingencyBufferPercent: 20,
      projectHoursEstimate: 25,
    });

    // (35000 + 5000) * 1.2 = 48000 / 100h = $480/h
    assert.equal(res.monthlyBillableHours, 100);
    assert.equal(res.requiredMonthlyGross, 48000);
    assert.equal(res.hourlyRate, 480);
    assert.equal(res.dailyRate, 2400);
    assert.equal(res.suggestedProjectPrice, 12000);
    assert.equal(res.conservativeProjectPrice, 10800);
    assert.equal(res.urgentProjectPrice, 15000);
  });

  it("RESICO a Persona Moral ($10,000 subtotal con 2/3 IVA) -> $10,408.33 en banco", () => {
    const res = calculateMxTax({
      amount: 10000,
      direction: "subtotal_to_net",
      regime: "RESICO",
      clientType: "PERSONA_MORAL",
      vatRate: 0.16,
      applyTwoThirdsVatRetention: true,
    });

    assert.equal(res.subtotal, 10000);
    assert.equal(res.vatAmount, 1600);
    assert.equal(res.retentionIsrAmount, 125);
    assert.equal(res.retentionVatAmount, 1066.67);
    assert.equal(res.bankDepositNet, 10408.33);
  });

  it("RESICO a Persona Moral ($10,000 subtotal solo retención ISR 1.25%) -> $11,475.00 en banco", () => {
    const res = calculateMxTax({
      amount: 10000,
      direction: "subtotal_to_net",
      regime: "RESICO",
      clientType: "PERSONA_MORAL",
      vatRate: 0.16,
      applyTwoThirdsVatRetention: false,
    });

    assert.equal(res.retentionIsrAmount, 125);
    assert.equal(res.retentionVatAmount, 0);
    assert.equal(res.bankDepositNet, 11475);
  });

  it("PFAE / Honorarios a Persona Moral ($10,000 subtotal con 2/3 IVA) -> $9,533.33 en banco", () => {
    const res = calculateMxTax({
      amount: 10000,
      direction: "subtotal_to_net",
      regime: "PFAE",
      clientType: "PERSONA_MORAL",
      vatRate: 0.16,
      applyTwoThirdsVatRetention: true,
    });

    assert.equal(res.retentionIsrAmount, 1000);
    assert.equal(res.retentionVatAmount, 1066.67);
    assert.equal(res.bankDepositNet, 9533.33);
  });

  it("RESICO Gross-Up inverso: $10,408.33 en banco -> $10,000.00 subtotal", () => {
    const res = calculateMxTax({
      amount: 10408.33,
      direction: "bank_net_to_subtotal",
      regime: "RESICO",
      clientType: "PERSONA_MORAL",
      vatRate: 0.16,
      applyTwoThirdsVatRetention: true,
    });

    assert.equal(res.subtotal, 10000);
    assert.equal(res.bankDepositNet, 10408.33);
  });

  it("Stripe MX Gross-Up ($10,000 netos) -> $10,439.43 cargo al cliente", () => {
    const rows = calculateGatewayComparison({
      targetAmount: 10000,
      mode: "pass_fee_to_client",
      monthlyTransactions: 4,
    });

    const spei = rows.find((r) => r.gatewayId === "spei");
    const stripe = rows.find((r) => r.gatewayId === "stripe_mx");

    assert.ok(spei);
    assert.equal(spei.totalFee, 0);
    assert.equal(spei.netReceived, 10000);
    assert.equal(spei.annualSavingsWithSpei, 0);

    assert.ok(stripe);
    assert.equal(stripe.chargeToClient, 10439.43);
    assert.equal(stripe.baseFee, 378.82);
    assert.equal(stripe.feeVat, 60.61);
    assert.equal(stripe.totalFee, 439.43);
    assert.equal(stripe.netReceived, 10000);
    assert.equal(stripe.annualSavingsWithSpei, 21092.64);
  });

  it("Cobro en USD compara Wise vs PayPal Internacional y respeta IVA 0% exportación", () => {
    const wisePreset = DEFAULT_USD_CHANNELS.find((c) => c.id === "wise")!;
    const paypalPreset = DEFAULT_USD_CHANNELS.find((c) => c.id === "paypal_intl")!;

    const wise = calculateUsdCollection({
      amountUsd: 1000,
      exchangeRateMxn: 20,
      channel: "wise",
      channelPercentFee: wisePreset.percentFee,
      channelFixedUsdFee: wisePreset.fixedUsdFee,
      channelSpreadPercent: wisePreset.spreadPercent,
      isExportOfServicesZeroVat: true,
    });

    const paypal = calculateUsdCollection({
      amountUsd: 1000,
      exchangeRateMxn: 20,
      channel: "paypal_intl",
      channelPercentFee: paypalPreset.percentFee,
      channelFixedUsdFee: paypalPreset.fixedUsdFee,
      channelSpreadPercent: paypalPreset.spreadPercent,
      isExportOfServicesZeroVat: true,
    });

    assert.equal(wise.appliedVatRate, 0);
    assert.ok(wise.netMxnEstimated > paypal.netMxnEstimated);
    assert.ok(paypal.totalLossMxn > wise.totalLossMxn);
  });
});
