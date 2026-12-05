import { clampNonNegative, roundCurrency } from "./math.ts";

export interface FreelanceRateInput {
  desiredMonthlyNet: number;
  monthlyFixedCosts: number;
  workingDaysPerMonth: number;
  billableHoursPerDay: number;
  contingencyBufferPercent: number;
  projectHoursEstimate: number;
}

export interface FreelanceRateResult {
  requiredMonthlyGross: number;
  monthlyBillableHours: number;
  hourlyRate: number;
  dailyRate: number;
  suggestedProjectPrice: number;
  conservativeProjectPrice: number;
  urgentProjectPrice: number;
}

export const DEFAULT_FREELANCE_RATE_INPUT: FreelanceRateInput = {
  desiredMonthlyNet: 35000,
  monthlyFixedCosts: 6500,
  workingDaysPerMonth: 20,
  billableHoursPerDay: 5,
  contingencyBufferPercent: 20,
  projectHoursEstimate: 30,
};

export function calculateFreelanceRate(input: FreelanceRateInput): FreelanceRateResult {
  const desiredMonthlyNet = clampNonNegative(input.desiredMonthlyNet);
  const monthlyFixedCosts = clampNonNegative(input.monthlyFixedCosts);
  const workingDaysPerMonth = Math.max(1, clampNonNegative(input.workingDaysPerMonth));
  const billableHoursPerDay = Math.max(0.5, clampNonNegative(input.billableHoursPerDay));
  const contingencyBufferPercent = clampNonNegative(input.contingencyBufferPercent);
  const projectHoursEstimate = clampNonNegative(input.projectHoursEstimate);

  const monthlyBillableHours = roundCurrency(workingDaysPerMonth * billableHoursPerDay);
  const requiredMonthlyGross = roundCurrency(
    (desiredMonthlyNet + monthlyFixedCosts) * (1 + contingencyBufferPercent / 100)
  );
  const hourlyRate = roundCurrency(requiredMonthlyGross / Math.max(1, monthlyBillableHours));
  const dailyRate = roundCurrency(hourlyRate * billableHoursPerDay);
  const suggestedProjectPrice = roundCurrency(hourlyRate * projectHoursEstimate);
  const conservativeProjectPrice = roundCurrency(suggestedProjectPrice * 0.9);
  const urgentProjectPrice = roundCurrency(suggestedProjectPrice * 1.25);

  return {
    requiredMonthlyGross,
    monthlyBillableHours,
    hourlyRate,
    dailyRate,
    suggestedProjectPrice,
    conservativeProjectPrice,
    urgentProjectPrice,
  };
}
