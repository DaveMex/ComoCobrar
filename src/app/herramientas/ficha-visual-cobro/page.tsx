import type { Metadata } from "next";
import { WhatsAppToolShell } from "@/components/tools/WhatsAppToolShell";
import { PaymentCardTool } from "@/components/tools/PaymentCardTool";
import { serializeJsonLd } from "@/lib/security";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com";
const pagePath = "/herramientas/ficha-visual-cobro";

export const metadata: Metadata = {
  title: "Generador de Ficha Visual de Cobro SPEI en PNG para WhatsApp",
  description:
    "Crea una tarjeta visual PNG limpia con tu monto, concepto, fecha límite y CLABE interbancaria validada en México. 100% en tu navegador, sin enviar tu CLABE a servidores.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "Generador de Ficha Visual de Cobro PNG — ComoCobrar.com",
    description:
      "Deja de mandar tu CLABE en texto plano: descarga o comparte una ficha visual limpia por WhatsApp al instante.",
    url: `${siteUrl}${pagePath}`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Generador de Ficha Visual de Cobro SPEI PNG",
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
        { "@type": "ListItem", position: 2, name: "Kit WhatsApp", item: `${siteUrl}/#kit-whatsapp` },
        {
          "@type": "ListItem",
          position: 3,
          name: "Ficha Visual de Cobro PNG",
          item: `${siteUrl}${pagePath}`,
        },
      ],
    },
  ],
};

export default function FichaVisualCobroPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <WhatsAppToolShell
        currentPath={pagePath}
        badge="Pilar B // Canvas 2D Local-First"
        title="Generador de Ficha Visual de Cobro (PNG)"
        subtitle="Renderiza en tu propio navegador una tarjeta visual profesional con tu monto, concepto y CLABE validada (18 dígitos) lista para enviar como imagen por WhatsApp."
      >
        <PaymentCardTool />
      </WhatsAppToolShell>
    </>
  );
}
