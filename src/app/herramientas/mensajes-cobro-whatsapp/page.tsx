import type { Metadata } from "next";
import { WhatsAppToolShell } from "@/components/tools/WhatsAppToolShell";
import { WhatsAppMessagesTool } from "@/components/tools/WhatsAppMessagesTool";
import { serializeJsonLd } from "@/lib/security";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com";
const pagePath = "/herramientas/mensajes-cobro-whatsapp";

export const metadata: Metadata = {
  title: "Generador de Mensajes para Cobrar por WhatsApp y Correo (México)",
  description:
    "18 plantillas editables en tono cercano, profesional o firme para pedir anticipo, entregar trabajo, recordar pagos vencidos y cobrar a conocidos por WhatsApp sin registro.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "Generador de Mensajes para Cobrar por WhatsApp — ComoCobrar.com",
    description:
      "Copia en 1 clic o abre directo en WhatsApp mensajes profesionales para pedir anticipos y recordar pagos en México.",
    url: `${siteUrl}${pagePath}`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Generador de Mensajes de Cobro WhatsApp México",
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
          name: "Mensajes de Cobro WhatsApp",
          item: `${siteUrl}${pagePath}`,
        },
      ],
    },
  ],
};

export default function MensajesCobroWhatsappPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <WhatsAppToolShell
        currentPath={pagePath}
        badge="Pilar B // Kit WhatsApp"
        title="Generador de Mensajes de Cobro (WhatsApp y Correo)"
        subtitle="Elige entre 6 escenarios reales y 3 tonos para pedir anticipos, entregar avances o dar seguimiento a facturas vencidas sin incomodidad ni pérdida de tiempo."
      >
        <WhatsAppMessagesTool />
      </WhatsAppToolShell>
    </>
  );
}
