import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getAllGuideSlugs,
  getGuideBySlug,
  getGuidesByCategory,
  GUIDES_CATALOG,
} from "../src/lib/guides/catalog.ts";

describe("Hub SEO Programático — 12 Guías Iniciales (ComoCobrar.com)", () => {
  it("contiene 12 guías únicas (6 de oficios sincronizados + 6 situacionales MX)", () => {
    assert.equal(GUIDES_CATALOG.length, 12);

    const oficios = getGuidesByCategory("oficio");
    const situacionales = getGuidesByCategory("situacion");
    assert.equal(oficios.length, 6);
    assert.equal(situacionales.length, 6);

    const slugs = getAllGuideSlugs();
    assert.equal(new Set(slugs).size, 12);

    const expectedOficioSlugs = [
      "diseno-grafico",
      "desarrollo-web",
      "fotografia-y-video",
      "marketing-digital",
      "arquitectura-y-planos",
      "remodelacion-y-albanileria",
    ];
    for (const expectedSlug of expectedOficioSlugs) {
      const guide = getGuideBySlug(expectedSlug);
      assert.ok(guide, `Falta guía de oficio: ${expectedSlug}`);
      assert.equal(guide.cotizaGratisSlug, expectedSlug);
    }

    assert.ok(getGuideBySlug("por-spei-sin-comisiones"));
  });

  it("cada guía cumple estructura anti-thin-content y enlaces relacionados válidos", () => {
    const slugSet = new Set(getAllGuideSlugs());

    for (const guide of GUIDES_CATALOG) {
      assert.ok(guide.h1.length >= 20, `${guide.slug}: H1 muy corto`);
      assert.ok(guide.metaDescription.length >= 80, `${guide.slug}: metaDescription corta`);
      assert.ok(guide.pricingModels.length >= 3, `${guide.slug}: faltan pricingModels`);
      assert.ok(guide.howToSteps.length >= 4, `${guide.slug}: faltan howToSteps`);
      assert.ok(guide.checklist.length >= 4, `${guide.slug}: falta checklist`);
      assert.ok(guide.commonMistakes.length >= 3, `${guide.slug}: faltan commonMistakes`);
      assert.ok(guide.faqs.length >= 3, `${guide.slug}: faltan FAQs`);
      assert.ok(guide.relatedSlugs.length >= 2, `${guide.slug}: faltan relatedSlugs`);

      for (const rel of guide.relatedSlugs) {
        assert.ok(slugSet.has(rel), `${guide.slug}: relatedSlug inválido ${rel}`);
        assert.notEqual(rel, guide.slug, `${guide.slug}: se enlaza a sí mismo`);
      }
    }
  });
});
