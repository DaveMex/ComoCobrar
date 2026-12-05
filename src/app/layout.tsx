import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ComoCobrar.com — Calculadoras, Kit WhatsApp y Guías para Cobrar en México",
    template: "%s | ComoCobrar.com",
  },
  description:
    "Calcula tarifas freelance, retenciones RESICO e IVA, comisiones de pasarelas vs SPEI y genera mensajes o fichas de cobro por WhatsApp gratis y sin registro. By Xiknal.",
  keywords: [
    "cómo cobrar",
    "calculadora resico retenciones",
    "tarifa freelance méxico",
    "comisiones stripe mercado pago paypal spei",
    "mensajes para cobrar por whatsapp",
    "xiknal",
  ],
  authors: [{ name: "Xiknal", url: "https://www.xiknal.com" }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon-xiknal.svg",
    shortcut: "/icon-xiknal.svg",
  },
  openGraph: {
    title: "ComoCobrar.com — Calcula cuánto cobrar y pide tu pago sin incomodidad",
    description:
      "Calculadoras fiscales para México, comparador SPEI 0% y kit gratuito de mensajes y fichas visuales para WhatsApp. Sin registro ni servidores externos.",
    url: siteUrl,
    siteName: "ComoCobrar.com",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ComoCobrar.com — Herramientas gratuitas para cobrar bien en México",
    description:
      "Tarifas freelance, RESICO, comparador SPEI 0% y kit anti-incomodidad para WhatsApp. By Xiknal.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1117",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.xiknal.com/#organization",
      name: "Xiknal",
      url: "https://www.xiknal.com",
      logo: `${siteUrl}/icon-xiknal.svg`,
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/#webapp`,
      name: "ComoCobrar.com",
      url: siteUrl,
      description:
        "Suite gratuita de calculadoras fiscales, tarifas freelance, comparador SPEI y herramientas de cobro por WhatsApp para México.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "All",
      inLanguage: "es-MX",
      isAccessibleForFree: true,
      publisher: {
        "@id": "https://www.xiknal.com/#organization",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "MXN",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#contenido-principal" className="skip-link">
          Ir al contenido principal
        </a>
        <Header />
        <main id="contenido-principal" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
