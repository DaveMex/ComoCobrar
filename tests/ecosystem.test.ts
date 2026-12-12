import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildCotizaGratisUrl,
  buildXiknalUrl,
  getHandoffMode,
  sanitizeNonPiiConcept,
} from "../src/lib/ecosystem.ts";

describe("Puentes del Ecosistema (ComoCobrar → CotizaGratis / Xiknal)", () => {
  it("sanitizeNonPiiConcept elimina correos, CLABEs/tarjetas de 16-18 dígitos y recorta a 140 caracteres", () => {
    const dirty =
      "Diseño web para cliente@correo.mx con depósito a 012180015012345672 y tarjeta 4152 3130 1234 5678   extra";
    const clean = sanitizeNonPiiConcept(dirty);
    assert.ok(!clean.includes("cliente@correo.mx"));
    assert.ok(!clean.includes("012180015012345672"));
    assert.ok(!clean.includes("4152 3130 1234 5678"));
    assert.ok(clean.startsWith("Diseño web para"));

    const longText = "A".repeat(200);
    assert.equal(sanitizeNonPiiConcept(longText).length, 140);
  });

  it("buildCotizaGratisUrl construye parámetros de pre-llenado sin PII y soporta plantillaSlug", () => {
    const urlStr = buildCotizaGratisUrl({
      concepto: "Identidad corporativa cliente@empresa.com",
      monto: 12500.456,
      moneda: "MXN",
      iva: 1,
      regimen: "resico",
      utmMedium: "tool",
    });
    const parsed = new URL(urlStr);
    assert.equal(parsed.origin, "https://cotizagratis.com");
    assert.equal(parsed.pathname, "/");
    assert.equal(parsed.searchParams.get("concepto"), "Identidad corporativa");
    assert.equal(parsed.searchParams.get("monto"), "12500.46");
    assert.equal(parsed.searchParams.get("moneda"), "MXN");
    assert.equal(parsed.searchParams.get("iva"), "1");
    assert.equal(parsed.searchParams.get("regimen"), "resico");
    assert.equal(parsed.searchParams.get("utm_source"), "comocobrar");
    assert.equal(parsed.searchParams.get("utm_medium"), "tool");

    const zeroAmountUrl = new URL(
      buildCotizaGratisUrl({
        concepto: "Consultoría",
        monto: 0,
        plantillaSlug: "desarrollo-web",
      })
    );
    assert.equal(zeroAmountUrl.pathname, "/plantilla/desarrollo-web");
    assert.equal(zeroAmountUrl.searchParams.get("monto"), null);
  });

  it("buildXiknalUrl respeta el interruptor waitlist vs direct y preserva atribución UTM", () => {
    const prevMode = process.env.NEXT_PUBLIC_XIKNAL_HANDOFF_MODE;
    try {
      delete process.env.NEXT_PUBLIC_XIKNAL_HANDOFF_MODE;
      assert.equal(getHandoffMode(), "waitlist");
      const waitlistUrl = new URL(
        buildXiknalUrl({
          utmMedium: "tool",
          triggerId: "calculadora_resico",
          regime: "626",
        })
      );
      assert.equal(waitlistUrl.hostname, "www.xiknal.com");
      assert.equal(waitlistUrl.searchParams.get("waitlist"), "true");
      assert.equal(waitlistUrl.searchParams.get("utm_source"), "comocobrar");
      assert.equal(waitlistUrl.searchParams.get("utm_medium"), "tool");
      assert.equal(waitlistUrl.searchParams.get("utm_campaign"), "waitlist_early_access");
      assert.equal(waitlistUrl.searchParams.get("trigger_id"), "calculadora_resico");
      assert.equal(waitlistUrl.searchParams.get("regime"), "626");

      process.env.NEXT_PUBLIC_XIKNAL_HANDOFF_MODE = "direct";
      assert.equal(getHandoffMode(), "direct");
      const directUrl = new URL(
        buildXiknalUrl({
          utmMedium: "footer",
          triggerId: "footer_link",
        })
      );
      assert.equal(directUrl.hostname, "app.xiknal.com");
      assert.equal(directUrl.searchParams.get("utm_campaign"), "direct_handoff");
      assert.equal(directUrl.searchParams.get("trigger_id"), "footer_link");
    } finally {
      if (prevMode === undefined) {
        delete process.env.NEXT_PUBLIC_XIKNAL_HANDOFF_MODE;
      } else {
        process.env.NEXT_PUBLIC_XIKNAL_HANDOFF_MODE = prevMode;
      }
    }
  });
});
