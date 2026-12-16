import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { toPublicChargeView, type ChargeRow } from "../src/lib/vault-types.ts";
import {
  extractPeyErrorMessage,
  parsePeyPaymentWebhook,
  sanitizeCodiConcept,
} from "../src/lib/pey-parser.ts";

describe("Bóveda CoDi & Parser Pey — ComoCobrar.com", () => {
  it("toPublicChargeView oculta storage_path, target_url y manage_token antes y después del pago", () => {
    const unpaidRow: ChargeRow = {
      id: "uuid-1",
      slug: "entrega-logo-abc123",
      manage_token: "secret-manage-token-999",
      title: "Entrega de logotipo vectorizado",
      description: "Archivos finales en ZIP",
      creator_name: "Estudio Norte",
      creator_email: "hola@estudionorte.mx",
      amount_mxn: "1500.00",
      tax_breakdown: null,
      delivery_type: "file",
      storage_path: "deliverables/secret-folder/logo.zip",
      preview_storage_path: "previews/logo-watermarked.webp",
      target_url: "https://drive.google.com/private-link",
      file_name: "logo-final.zip",
      file_mime_type: "application/zip",
      file_size_bytes: "204800",
      status: "awaiting_payment",
      pey_charge_id: "01HXYZQR123",
      pey_transaction_id: "01HXYZTXN999",
      pey_num_ref: "12345",
      pey_payment_method: "qr",
      pey_qr_data: "SEM0123",
      pey_qr_image: "data:image/png;base64,AAA",
      pey_expires_at: "2026-12-12T12:00:00.000Z",
      paid_at: null,
      is_demo: false,
      created_at: "2026-12-11T12:00:00.000Z",
    };

    const view = toPublicChargeView(unpaidRow);
    const serialized = JSON.stringify(view);

    assert.equal(view.amountMxn, 1500);
    assert.equal(view.fileSizeBytes, 204800);
    assert.equal(view.hasPreview, true);
    assert.equal(view.peyQrImage, "data:image/png;base64,AAA");
    assert.equal(view.peyTransactionId, null);
    assert.ok(!serialized.includes("secret-manage-token-999"));
    assert.ok(!serialized.includes("deliverables/secret-folder/logo.zip"));
    assert.ok(!serialized.includes("drive.google.com/private-link"));
    assert.ok(!serialized.includes("hola@estudionorte.mx"));

    const paidView = toPublicChargeView({
      ...unpaidRow,
      status: "paid",
      paid_at: "2026-12-11T12:05:00.000Z",
    });

    assert.equal(paidView.peyQrImage, null);
    assert.equal(paidView.peyTransactionId, "01HXYZTXN999");
  });

  it("sanitizeCodiConcept limpia acentos y limita a 40 caracteres", () => {
    const res = sanitizeCodiConcept("Diseño de Logotipo & Identidad Corporativa Completa 2026");
    assert.ok(res.length <= 40);
    assert.equal(res, "Diseno de Logotipo Identidad Corporativa");
    assert.equal(sanitizeCodiConcept("   "), "Cobro ComoCobrar");
  });

  it("parsePeyPaymentWebhook extrae datos de codi.qr.payment_received y codi.pn.payment_received", () => {
    const qrEvent = parsePeyPaymentWebhook({
      amount: 150,
      apiKeyId: "01M3QMMR6X9CBVDY1SF3G8QBJW",
      bankAccountId: "01HXYZACC1234567890ABCDEFG",
      codiQrId: "01HXYZQR1234567890ABCDEFGH",
      concept: "Pedido #12345",
      datePaid: 1790724818,
      metadata: { slug: "entrega-demo-123", charge_id: "uuid-1" },
      numRef: "12345",
      transactionId: "01HXYZTXN1234567890RSTUVWX",
      type: "codi.qr.payment_received",
    });

    assert.equal(qrEvent.isPaymentReceived, true);
    assert.equal(qrEvent.peyChargeId, "01HXYZQR1234567890ABCDEFGH");
    assert.equal(qrEvent.transactionId, "01HXYZTXN1234567890RSTUVWX");
    assert.equal(qrEvent.amount, 150);
    assert.equal(qrEvent.numRef, "12345");
    assert.equal(qrEvent.metadataSlug, "entrega-demo-123");
    assert.equal(qrEvent.metadataChargeId, "uuid-1");

    const pnEvent = parsePeyPaymentWebhook({
      type: "codi.pn.payment_received",
      codiPnId: "01HXYZPN999",
      transactionId: "01HXYZTXN888",
      amount: 1,
      datePaid: 1790724900000,
    });

    assert.equal(pnEvent.isPaymentReceived, true);
    assert.equal(pnEvent.peyChargeId, "01HXYZPN999");
    assert.equal(pnEvent.transactionId, "01HXYZTXN888");
  });

  it("extractPeyErrorMessage extrae errores anidados, planos y fallback", () => {
    assert.equal(
      extractPeyErrorMessage(
        {
          error: {
            message: "API key does not have CoDi enabled",
            type: "INVALID_STATE",
            requestId: "req_123",
          },
        },
        "fallback"
      ),
      "[INVALID_STATE] API key does not have CoDi enabled"
    );

    assert.equal(
      extractPeyErrorMessage({ error: "Solicitud inválida" }, "fallback"),
      "Solicitud inválida"
    );

    assert.equal(
      extractPeyErrorMessage({ message: "Timeout interno" }, "fallback"),
      "Timeout interno"
    );

    assert.equal(extractPeyErrorMessage({}, "fallback"), "fallback");
  });
});
