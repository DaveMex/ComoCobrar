import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { FreelanceRateCalculator } from "@/components/calculators/FreelanceRateCalculator";
import { serializeJsonLd } from "@/lib/security";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com";
const pagePath = "/calculadoras/tarifa-freelance";

export const metadata: Metadata = {
  title: "Calculadora de Tarifa Freelance por Hora y Proyecto (México)",
  description:
    "Calcula cuánto cobrar por hora, día o proyecto en México cubriendo tus gastos fijos, horas facturables reales y margen para vacaciones e imprevistos.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "Calculadora de Tarifa Freelance — ComoCobrar.com",
    description:
      "Descubre tu tarifa mínima por hora y precio sugerido por proyecto en segundos, sin registro.",
    url: `${siteUrl}${pagePath}`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Calculadora de Tarifa Freelance México",
      url: `${siteUrl}${pagePath}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "All",
      inLanguage: "es-MX",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Calculadoras", item: `${siteUrl}/#calculadoras` },
        { "@type": "ListItem", position: 3, name: "Tarifa Freelance", item: `${siteUrl}${pagePath}` },
      ],
    },
  ],
};

export default function TarifaFreelancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <CalculatorShell
        currentPath={pagePath}
        badge="Pilar A // Pricing Freelance"
        title="Calculadora de Tarifa Freelance (Hora y Proyecto)"
        subtitle="Estima tu tarifa real por hora y el precio recomendado de un proyecto considerando gastos fijos, horas facturables efectivas y colchón para imprevistos."
      >
        <FreelanceRateCalculator />
      </CalculatorShell>
    </>
  );
}
