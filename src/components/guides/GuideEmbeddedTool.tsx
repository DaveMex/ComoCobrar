import React from "react";
import { FreelanceRateCalculator } from "@/components/calculators/FreelanceRateCalculator";
import { MxTaxCalculator } from "@/components/calculators/MxTaxCalculator";
import { GatewayFeesCalculator } from "@/components/calculators/GatewayFeesCalculator";
import { UsdCollectionCalculator } from "@/components/calculators/UsdCollectionCalculator";
import { WhatsAppMessagesTool } from "@/components/tools/WhatsAppMessagesTool";
import { PaymentCardTool } from "@/components/tools/PaymentCardTool";
import type { GuidePageData } from "@/lib/guides/catalog";

interface GuideEmbeddedToolProps {
  guide: GuidePageData;
}

export function GuideEmbeddedTool({ guide }: GuideEmbeddedToolProps) {
  switch (guide.embeddedTool) {
    case "freelance_rate":
      return (
        <FreelanceRateCalculator
          initialPreset={{
            defaultConcept: guide.defaultConcept ?? guide.title,
            ...(guide.defaultHours ? { projectHoursEstimate: guide.defaultHours } : {}),
          }}
        />
      );
    case "mx_tax":
      return (
        <MxTaxCalculator
          initialPreset={
            guide.defaultAmount ? { amount: guide.defaultAmount } : undefined
          }
        />
      );
    case "gateway_fees":
      return <GatewayFeesCalculator initialAmount={guide.defaultAmount ?? 10000} />;
    case "usd_collection":
      return <UsdCollectionCalculator initialAmountUsd={guide.defaultAmount ?? 1500} />;
    case "whatsapp_messages":
      return <WhatsAppMessagesTool />;
    case "payment_card":
      return <PaymentCardTool />;
  }
}
