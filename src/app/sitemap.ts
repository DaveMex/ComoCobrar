import type { MetadataRoute } from "next";
import { GUIDES_CATALOG } from "@/lib/guides/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://comocobrar.com").replace(/\/$/, "");
  const lastModified = new Date("2026-12-12T00:00:00.000Z");

  const guideEntries: MetadataRoute.Sitemap = GUIDES_CATALOG.map((guide) => ({
    url: `${siteUrl}/como-cobrar/${guide.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/nuevo`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/demo`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/calculadoras/tarifa-freelance`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/calculadoras/impuestos-resico-retenciones`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/calculadoras/comisiones-pasarelas`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/calculadoras/cobrar-en-dolares`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/herramientas/mensajes-cobro-whatsapp`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/herramientas/ficha-visual-cobro`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...guideEntries,
    {
      url: `${siteUrl}/acerca`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/terminos-y-privacidad`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
