import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppDeepLink,
  formatEmailCopy,
  getTemplateByScenarioAndTone,
  MESSAGE_TONES,
  PAYMENT_SCENARIOS,
  renderMessageTemplate,
  sanitizeWhatsAppPhone,
  WHATSAPP_TEMPLATES,
} from "../src/lib/whatsapp/templates.ts";
import {
  formatCardAmount,
  formatClabeBlocks,
  formatDueDateLabel,
  sanitizeClabe,
  validateClabe,
} from "../src/lib/canvas/paymentCard.ts";

describe("Kit Anti-Incomodidad WhatsApp — ComoCobrar.com", () => {
  it("contiene exactamente 18 plantillas (6 escenarios × 3 tonos) y renderiza sin placeholders residuales", () => {
    assert.equal(PAYMENT_SCENARIOS.length, 6);
    assert.equal(MESSAGE_TONES.length, 3);
    assert.equal(WHATSAPP_TEMPLATES.length, 18);

    for (const scenario of PAYMENT_SCENARIOS) {
      for (const tone of MESSAGE_TONES) {
        const tpl = getTemplateByScenarioAndTone(scenario.id, tone.id);
        assert.equal(tpl.scenario, scenario.id);
        assert.equal(tpl.tone, tone.id);

        const rendered = renderMessageTemplate(tpl, {
          clientName: "Sofía Ramírez",
          senderName: "Taller Norte",
          concept: "Identidad corporativa",
          amountFormatted: "$12,500.00 MXN",
          dueDateLabel: "20 dic 2026",
          paymentInstructions: "CLABE 012180015012345672",
        });

        assert.ok(rendered.subject.includes("Identidad corporativa"));
        assert.ok(rendered.body.includes("Sofía Ramírez"));
        assert.ok(rendered.body.includes("$12,500.00 MXN"));
        assert.ok(!rendered.subject.includes("{{"));
        assert.ok(!rendered.body.includes("{{"));
      }
    }

    const minimal = renderMessageTemplate(WHATSAPP_TEMPLATES[0], {
      clientName: "Carlos",
      senderName: "Ana",
      concept: "Consultoría",
      amountFormatted: "$3,000.00 MXN",
    });
    assert.ok(!minimal.body.includes("{{"));
    assert.ok(!minimal.body.includes("\n\n\n"));

    const emailCopy = formatEmailCopy(minimal.subject, minimal.body);
    assert.ok(emailCopy.startsWith("Asunto: "));
  });

  it("normaliza teléfonos MX y construye enlaces wa.me correctamente", () => {
    assert.equal(sanitizeWhatsAppPhone("55 1234 5678"), "525512345678");
    assert.equal(sanitizeWhatsAppPhone("+52 1 33 1234 5678"), "5213312345678");
    assert.equal(sanitizeWhatsAppPhone("12345"), "");

    const withPhone = buildWhatsAppDeepLink("Hola prueba", "5512345678");
    assert.equal(withPhone, "https://wa.me/525512345678?text=Hola%20prueba");

    const withoutPhone = buildWhatsAppDeepLink("Hola prueba", "");
    assert.equal(withoutPhone, "https://wa.me/?text=Hola%20prueba");
  });

  it("valida dígito verificador CLABE Banxico, detecta banco y formatea bloques 4-4-4-4-2", () => {
    const valid = validateClabe("012180015012345672");
    assert.equal(valid.isComplete, true);
    assert.equal(valid.isValidCheckDigit, true);
    assert.equal(valid.detectedBank, "BBVA México");
    assert.equal(formatClabeBlocks("012180015012345672"), "0121 8001 5012 3456 72");

    const wrongDigit = validateClabe("012180015012345679");
    assert.equal(wrongDigit.isComplete, true);
    assert.equal(wrongDigit.isValidCheckDigit, false);

    const shortClabe = validateClabe("646180-001");
    assert.equal(shortClabe.isComplete, false);
    assert.equal(shortClabe.length, 9);
    assert.equal(shortClabe.detectedBank, "STP (Sistema de Transferencias y Pagos)");
    assert.equal(sanitizeClabe("012-180 abc"), "012180");
  });

  it("formatea montos y fechas YYYY-MM-DD sin desfase de zona horaria", () => {
    assert.equal(formatCardAmount(7500, "MXN"), "$7,500.00 MXN");
    assert.equal(formatDueDateLabel("2026-12-18"), "18 dic 2026");
    assert.equal(formatDueDateLabel(""), "");
  });
});
