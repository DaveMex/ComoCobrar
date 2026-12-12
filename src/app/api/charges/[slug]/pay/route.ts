import { NextRequest, NextResponse } from "next/server";
import { getChargeBySlug, isDatabaseConfigured, updateChargePeyAttempt } from "@/lib/db";
import { createPeyCodiPush, createPeyCodiQr, isPeyConfigured } from "@/lib/pey";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { generateNumRef } from "@/lib/vault";
import { toPublicChargeView } from "@/lib/vault-types";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`pay:${ip}`, 12, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Demasiados intentos de cobro seguidos. Espera unos segundos." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Base de datos Neon Postgres no configurada." },
        { status: 503 }
      );
    }
    if (!isPeyConfigured()) {
      return NextResponse.json(
        {
          error:
            "Falta configurar PEY_API_KEY en el servidor para generar cobros reales CoDi.",
        },
        { status: 503 }
      );
    }

    const { slug } = await params;
    const charge = await getChargeBySlug(slug);
    if (!charge) {
      return NextResponse.json({ error: "Cobro no encontrado." }, { status: 404 });
    }

    if (charge.status === "paid") {
      return NextResponse.json({
        alreadyPaid: true,
        charge: toPublicChargeView(charge),
      });
    }

    const body = (await request.json().catch(() => null)) as {
      method?: string;
      phone?: string;
    } | null;

    const method = body?.method === "push" ? "push" : "qr";
    const expiresAtMs = charge.pey_expires_at ? new Date(charge.pey_expires_at).getTime() : 0;
    const msLeft = expiresAtMs - Date.now();

    // Reutilizar QR vigente si aún tiene más de 60 segundos de vida
    if (
      method === "qr" &&
      charge.pey_payment_method === "qr" &&
      charge.pey_qr_image &&
      msLeft > 60_000
    ) {
      return NextResponse.json({
        alreadyPaid: false,
        reused: true,
        charge: toPublicChargeView(charge),
      });
    }

    // Cooldown por slug para evitar Push bombing o regeneración en ráfaga (< 30s)
    if (charge.pey_charge_id && msLeft > 570_000) {
      return NextResponse.json(
        { error: "Ya enviamos una solicitud CoDi recientemente. Espera 30 segundos antes de reintentar." },
        { status: 429, headers: { "Retry-After": "30" } }
      );
    }

    const amountMxn = Number(charge.amount_mxn);
    const numRef = charge.pey_num_ref || generateNumRef();
    const metadata = {
      slug: charge.slug,
      charge_id: charge.id,
      source: "comocobrar",
    };

    if (method === "push") {
      const phone = String(body?.phone ?? "").replace(/\D/g, "");
      if (!/^\d{10}$/.test(phone)) {
        return NextResponse.json(
          { error: "Ingresa un número celular de 10 dígitos para enviar la solicitud CoDi." },
          { status: 400 }
        );
      }

      const pn = await createPeyCodiPush({
        phoneNumber: phone,
        amountMxn,
        concept: charge.title,
        numRef,
        expirationSeconds: 600,
        metadata,
      });

      const updated = await updateChargePeyAttempt({
        slug: charge.slug,
        peyChargeId: pn.peyChargeId,
        peyNumRef: pn.numRef,
        peyPaymentMethod: "push",
        peyQrData: null,
        peyQrImage: null,
        peyExpiresAt: pn.expiresAtIso,
      });

      return NextResponse.json({
        alreadyPaid: false,
        charge: toPublicChargeView(updated ?? charge),
      });
    }

    const qr = await createPeyCodiQr({
      amountMxn,
      concept: charge.title,
      numRef,
      expirationSeconds: 600,
      metadata,
    });

    const updated = await updateChargePeyAttempt({
      slug: charge.slug,
      peyChargeId: qr.peyChargeId,
      peyNumRef: qr.numRef,
      peyPaymentMethod: "qr",
      peyQrData: qr.qrData,
      peyQrImage: qr.qrImage,
      peyExpiresAt: qr.expiresAtIso,
    });

    return NextResponse.json({
      alreadyPaid: false,
      charge: toPublicChargeView(updated ?? charge),
    });
  } catch (err) {
    console.error("Error en POST /api/charges/[slug]/pay:", err);
    return NextResponse.json(
      { error: "No fue posible conectar con el servicio CoDi en este momento. Intenta en unos segundos." },
      { status: 502 }
    );
  }
}
