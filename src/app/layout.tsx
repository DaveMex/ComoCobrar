import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AdSenseScript } from "@/components/monetization/AdSenseScript";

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
    default: "ComoCobrar.com — Bóveda CoDi 0% y Calculadoras para Cobrar en México",
    template: "%s | ComoCobrar.com",
  },
  description:
    "Crea cobros con entrega protegida vía CoDi 0% (Pey.mx) sin registro y calcula tarifas freelance, retenciones RESICO/PFAE, IVA y comisiones de pasarelas vs SPEI en México. By Xiknal.",
  keywords: [
    "cómo cobrar",
    "bóveda codi",
    "cobrar con codi",
    "pey.mx",
    "calculadora resico retenciones",
    "tarifa freelance méxico",
    "comisiones stripe mercado pago paypal spei",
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
    title: "ComoCobrar.com — Bóveda CoDi 0% y Calculadoras para Cobrar en México",
    description:
      "Calculadoras fiscales para México (RESICO, PFAE, SPEI 0%, USD) y Bóveda de Entregables con cobro CoDi sin comisiones vía Pey.mx, sin crear cuenta.",
    url: siteUrl,
    siteName: "ComoCobrar.com",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ComoCobrar.com — Bóveda CoDi 0% y Calculadoras para Cobrar en México",
    description:
      "Cobra entregables por CoDi 0% con Pey.mx sin registro y calcula tarifas freelance, RESICO, retenciones y SPEI vs pasarelas. By Xiknal.",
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
        "Suite gratuita para cobrar en México: calculadoras fiscales (RESICO/PFAE, tarifas, pasarelas vs SPEI 0%, USD) y Bóveda de Entregables con cobro CoDi 0% vía Pey.mx.",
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
        <AdSenseScript />
      </body>
    </html>
  );
}
