import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { UsdCollectionCalculator } from "@/components/calculators/UsdCollectionCalculator";
import { serializeJsonLd } from "@/lib/security";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com";
const pagePath = "/calculadoras/cobrar-en-dolares";

export const metadata: Metadata = {
  title: "Calculadora para Cobrar en Dólares desde México (Wise, PayPal, SWIFT)",
  description:
    "Calcula cuánto recibirás en pesos mexicanos al cobrar en USD desde México considerando comisiones, spread cambiario y exportación de servicios tasa 0% IVA.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "Calculadora de Cobro en Dólares desde México — ComoCobrar.com",
    description:
      "Compara Wise, Payoneer, PayPal Internacional y SWIFT en segundos y revisa los requisitos básicos de exportación tasa 0% IVA.",
    url: `${siteUrl}${pagePath}`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Calculadora de Cobro en Dólares desde México",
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
        { "@type": "ListItem", position: 3, name: "Cobrar en USD", item: `${siteUrl}${pagePath}` },
      ],
    },
  ],
};

export default function CobrarEnDolaresPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <CalculatorShell
        currentPath={pagePath}
        badge="Pilar A // Cobros Internacionales"
        title="Calculadora de Cobro en Dólares (USD) desde México"
        subtitle="Estima el monto neto en pesos mexicanos tras comisiones y diferencial cambiario, y revisa cuándo aplica la tasa 0% de IVA por exportación de servicios."
      >
        <UsdCollectionCalculator />
      </CalculatorShell>
    </>
  );
}
