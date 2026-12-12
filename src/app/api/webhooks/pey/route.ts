import { NextRequest, NextResponse } from "next/server";
import {
  findChargeForWebhook,
  isDatabaseConfigured,
  markChargeAsPaid,
  recordWebhookEventIdempotent,
} from "@/lib/db";
import { isPeyWebhookConfigured, verifyPeyWebhookSignature } from "@/lib/pey";
import { parsePeyPaymentWebhook } from "@/lib/pey-parser";
import { isWebhookAmountAcceptable } from "@/lib/security";

export async function POST(request: NextRequest) {
  try {
    if (!isDatabaseConfigured() || !isPeyWebhookConfigured()) {
      return NextResponse.json(
        { error: "Webhook de Pey o base de datos no configurados." },
        { status: 503 }
      );
    }

    const rawBody = await request.text();
    let verified: { webhookId: string; payload: unknown };
    try {
      verified = verifyPeyWebhookSignature(rawBody, request.headers);
    } catch (err) {
      console.warn("Firma inválida en webhook de Pey:", err);
      return NextResponse.json({ error: "Firma de webhook inválida." }, { status: 401 });
    }

    const parsed = parsePeyPaymentWebhook(verified.payload);

    const { isDuplicate } = await recordWebhookEventIdempotent({
      providerEventId: verified.webhookId,
      eventType: parsed.eventType,
      peyChargeId: parsed.peyChargeId,
      peyTransactionId: parsed.transactionId,
      payload: verified.payload,
    });

    if (isDuplicate) {
      return NextResponse.json({ ok: true, duplicate: true }, { status: 200 });
    }

    if (parsed.isPaymentReceived) {
      const targetCharge = await findChargeForWebhook({
        peyChargeId: parsed.peyChargeId,
        metadataSlug: parsed.metadataSlug,
        metadataChargeId: parsed.metadataChargeId,
      });

      if (targetCharge) {
        const expectedAmountMxn = Number(targetCharge.amount_mxn);
        if (!isWebhookAmountAcceptable(parsed.amount, expectedAmountMxn)) {
          console.warn(
            `Monto de webhook Pey menor al esperado en ${targetCharge.slug}: recibido=${parsed.amount}, esperado=${expectedAmountMxn}`
          );
          return NextResponse.json(
            { ok: true, ignored: "amount_mismatch" },
            { status: 200 }
          );
        }

        await markChargeAsPaid({
          peyChargeId: parsed.peyChargeId,
          metadataSlug: parsed.metadataSlug,
          metadataChargeId: parsed.metadataChargeId,
          transactionId: parsed.transactionId,
          paidAtIso: parsed.paidAtIso,
        });
      }
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Error en POST /api/webhooks/pey:", err);
    return NextResponse.json(
      { error: "Error interno procesando webhook de Pey." },
      { status: 500 }
    );
  }
}
