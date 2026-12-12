import type { Metadata } from "next";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { GatewayFeesCalculator } from "@/components/calculators/GatewayFeesCalculator";
import { serializeJsonLd } from "@/lib/security";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com";
const pagePath = "/calculadoras/comisiones-pasarelas";

export const metadata: Metadata = {
  title: "Comparador de Comisiones: Stripe, Mercado Pago, PayPal, Clip vs SPEI 0%",
  description:
    "Calcula la comisión real con IVA de Stripe México, Mercado Pago, PayPal y Clip frente a SPEI directo (0%), con modo Gross-Up y proyección de ahorro anual.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "Comparador de Pasarelas de Pago vs SPEI 0% — ComoCobrar.com",
    description:
      "Descubre cuánto pagas en comisiones + IVA por cobrar con tarjeta y calcula exactamente cuánto cobrar (Gross-Up) para no perder margen.",
    url: `${siteUrl}${pagePath}`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Comparador de Comisiones de Pasarelas en México",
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
        { "@type": "ListItem", position: 3, name: "Pasarelas vs SPEI", item: `${siteUrl}${pagePath}` },
      ],
    },
  ],
};

export default function ComisionesPasarelasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <CalculatorShell
        currentPath={pagePath}
        badge="Pilar A // Comisiones y SPEI 0%"
        title="Comparador de Comisiones: Pasarelas vs SPEI Directo"
        subtitle="Compara el costo real (incluyendo 16% de IVA sobre comisión) entre Stripe, Mercado Pago, PayPal, Clip y transferencia SPEI directa sin intermediarios."
      >
        <GatewayFeesCalculator />
      </CalculatorShell>
    </>
  );
}
