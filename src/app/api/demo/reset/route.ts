import { NextRequest, NextResponse } from "next/server";
import { createChargeRecord, isDatabaseConfigured } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  buildBuiltinDemoDeliverablePdf,
  BUILTIN_DEMO_STORAGE_PATH,
  generateManageToken,
  generateSlug,
} from "@/lib/vault";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`demo-reset:${ip}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Demasiadas instancias demo generadas. Espera unos segundos." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Configura DATABASE_URL (Neon Postgres) y ejecuta `npm run db:init` para activar la demo en vivo.",
        },
        { status: 503 }
      );
    }

    const demoPdf = buildBuiltinDemoDeliverablePdf();
    const slug = generateSlug("demo-hackaton-codi");
    const manageToken = generateManageToken();

    const created = await createChargeRecord({
      slug,
      manageToken,
      title: "Guía y Comprobante Demo CoDi ($1.00 MXN)",
      description:
        "Entrega protegida de demostración para evaluación en vivo de pey.build. Al acreditar $1.00 MXN vía CoDi (QR o Push), este archivo PDF se desbloquea al instante.",
      creatorName: "ComoCobrar.com • Demo Hackatón",
      creatorEmail: null,
      amountMxn: 1.0,
      taxBreakdown: {
        regime: "RESICO",
        subtotal: 0.86,
        vatRate: 0.16,
        vatAmount: 0.14,
        retentionIsrAmount: 0,
        retentionVatAmount: 0,
        bankDepositNet: 1.0,
      },
      deliveryType: "file",
      storagePath: BUILTIN_DEMO_STORAGE_PATH,
      previewStoragePath: null,
      targetUrl: null,
      fileName: "Guia-ComoCobrar-CoDi-Demo.pdf",
      fileMimeType: "application/pdf",
      fileSizeBytes: demoPdf.byteLength,
      isDemo: true,
    });

    return NextResponse.json(
      {
        slug: created.slug,
        url: `/p/${created.slug}`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error en POST /api/demo/reset:", err);
    return NextResponse.json(
      { error: "No se pudo generar una nueva instancia de demostración." },
      { status: 500 }
    );
  }
}
