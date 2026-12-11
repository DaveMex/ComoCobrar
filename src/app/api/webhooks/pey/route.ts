import { NextRequest, NextResponse } from "next/server";
import {
  isDatabaseConfigured,
  markChargeAsPaid,
  recordWebhookEventIdempotent,
} from "@/lib/db";
import { isPeyWebhookConfigured, verifyPeyWebhookSignature } from "@/lib/pey";
import { parsePeyPaymentWebhook } from "@/lib/pey-parser";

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
      await markChargeAsPaid({
        peyChargeId: parsed.peyChargeId,
        metadataSlug: parsed.metadataSlug,
        metadataChargeId: parsed.metadataChargeId,
        transactionId: parsed.transactionId,
        paidAtIso: parsed.paidAtIso,
      });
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
