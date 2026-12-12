import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { MxTaxCalculator } from "@/components/calculators/MxTaxCalculator";
import { serializeJsonLd } from "@/lib/security";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com";
const pagePath = "/calculadoras/impuestos-resico-retenciones";

export const metadata: Metadata = {
  title: "Calculadora RESICO, PFAE, IVA 16% y Retenciones México",
  description:
    "Calcula de bruto a neto o inverso (Gross-Up) para RESICO (1.25% ISR) y PFAE (10% ISR), IVA 16%/8%/0% y retención de 2/3 de IVA al facturar a Personas Morales.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "Calculadora Fiscal RESICO / PFAE y Retenciones — ComoCobrar.com",
    description:
      "Desglosa IVA, retención de ISR y 2/3 de IVA en segundos. Calcula cuánto facturar para recibir exactamente tu neto deseado.",
    url: `${siteUrl}${pagePath}`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Calculadora Fiscal México RESICO y Retenciones",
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
        { "@type": "ListItem", position: 3, name: "RESICO / PFAE e IVA", item: `${siteUrl}${pagePath}` },
      ],
    },
  ],
};

export default function ImpuestosResicoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <CalculatorShell
        currentPath={pagePath}
        badge="Pilar A // Impuestos SAT México"
        title="Calculadora Fiscal: Bruto ↔ Neto, RESICO y Retenciones"
        subtitle="Calcula exactamente cuánto te depositará tu cliente en el banco y cuánto facturar para quedarte con tu neto deseado, incluyendo retención de 1.25% / 10% ISR y 2/3 de IVA."
      >
        <MxTaxCalculator />
      </CalculatorShell>
    </>
  );
}
