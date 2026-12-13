import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  detectSafePreviewMime,
  getSafeDownloadContentType,
  isSafePublicHttpsUrl,
  isValidEmailFormat,
  isWebhookAmountAcceptable,
  serializeJsonLd,
  timingSafeEqualStrings,
} from "../src/lib/security.ts";
import { checkRateLimit } from "../src/lib/rate-limit.ts";

describe("Seguridad y Endurecimiento — ComoCobrar.com", () => {
  it("detectSafePreviewMime valida magic bytes PNG/WebP y rechaza SVG/HTML/texto falsificado", () => {
    const pngMagic = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    ]);
    assert.equal(detectSafePreviewMime(pngMagic), "image/png");

    const webpMagic = Buffer.from("RIFF1234WEBP", "ascii");
    assert.equal(detectSafePreviewMime(webpMagic), "image/webp");

    const fakeSvg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    assert.equal(detectSafePreviewMime(fakeSvg), null);

    const fakeHtml = Buffer.from("<html><body><script>alert(1)</script></body></html>");
    assert.equal(detectSafePreviewMime(fakeHtml), null);
  });

  it("getSafeDownloadContentType neutraliza MIME activos/scriptables", () => {
    assert.equal(getSafeDownloadContentType("text/html; charset=utf-8"), "application/octet-stream");
    assert.equal(getSafeDownloadContentType("image/svg+xml"), "application/octet-stream");
    assert.equal(getSafeDownloadContentType("application/javascript"), "application/octet-stream");
    assert.equal(getSafeDownloadContentType("application/pdf"), "application/pdf");
    assert.equal(getSafeDownloadContentType("application/zip"), "application/zip");
  });

  it("isSafePublicHttpsUrl acepta HTTPS público y bloquea http, localhost, credenciales e IPs privadas", () => {
    assert.equal(isSafePublicHttpsUrl("https://drive.google.com/drive/folders/abc"), true);
    assert.equal(isSafePublicHttpsUrl("http://drive.google.com/file"), false);
    assert.equal(isSafePublicHttpsUrl("javascript:alert(1)"), false);
    assert.equal(isSafePublicHttpsUrl("https://user:pass@example.com/file"), false);
    assert.equal(isSafePublicHttpsUrl("https://localhost:3000/secret"), false);
    assert.equal(isSafePublicHttpsUrl("https://127.0.0.1/admin"), false);
    assert.equal(isSafePublicHttpsUrl("https://169.254.169.254/latest/meta-data/"), false);
    assert.equal(isSafePublicHttpsUrl("https://192.168.1.10/intranet"), false);
  });

  it("timingSafeEqualStrings, isValidEmailFormat, serializeJsonLd e isWebhookAmountAcceptable funcionan con rigor", () => {
    assert.equal(timingSafeEqualStrings("abc123", "abc123"), true);
    assert.equal(timingSafeEqualStrings("abc123", "abc124"), false);
    assert.equal(timingSafeEqualStrings("short", "muchlonger"), false);

    assert.equal(isValidEmailFormat("freelancer@xiknal.com"), true);
    assert.equal(isValidEmailFormat("no-es-correo"), false);

    const serialized = serializeJsonLd({ title: "</script><script>alert(1)</script>" });
    assert.ok(!serialized.includes("</script>"));
    assert.ok(serialized.includes("\\u003c/script>"));

    assert.equal(isWebhookAmountAcceptable(100, 100), true);
    assert.equal(isWebhookAmountAcceptable(99.99, 100), true);
    assert.equal(isWebhookAmountAcceptable(1, 1000), false);
    assert.equal(isWebhookAmountAcceptable(null, 1000), false);
    assert.equal(isWebhookAmountAcceptable(0, 1000), false);
    assert.equal(isWebhookAmountAcceptable(Number.NaN, 1000), false);
    assert.equal(isWebhookAmountAcceptable(100, 0), false);
  });

  it("checkRateLimit aplica tope por clave dentro de la ventana temporal", () => {
    const key = `test-rl-${Date.now()}`;
    assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
    assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
    const third = checkRateLimit(key, 2, 10_000);
    assert.equal(third.allowed, false);
    assert.ok(third.retryAfterSec >= 1);
  });
});
