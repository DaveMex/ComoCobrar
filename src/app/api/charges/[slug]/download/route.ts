import { NextRequest, NextResponse } from "next/server";
import { getChargeBySlug, isDatabaseConfigured } from "@/lib/db";
import {
  buildBuiltinDemoDeliverablePdf,
  BUILTIN_DEMO_STORAGE_PATH,
  readPrivateBlob,
  sanitizeFilename,
} from "@/lib/vault";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json({ error: "Base de datos no configurada." }, { status: 503 });
    }

    const { slug } = await params;
    const charge = await getChargeBySlug(slug);
    if (!charge) {
      return NextResponse.json({ error: "Entrega no encontrada." }, { status: 404 });
    }

    if (charge.status !== "paid") {
      return NextResponse.json(
        { error: "El entregable sigue protegido hasta confirmar el pago CoDi." },
        { status: 403 }
      );
    }

    if (charge.delivery_type === "url" && charge.target_url) {
      const shouldRedirect = request.nextUrl.searchParams.get("redirect") === "1";
      if (shouldRedirect) {
        return NextResponse.redirect(charge.target_url, { status: 302 });
      }
      return NextResponse.json(
        {
          deliveryType: "url",
          targetUrl: charge.target_url,
        },
        {
          headers: { "Cache-Control": "private, no-store" },
        }
      );
    }

    if (charge.storage_path === BUILTIN_DEMO_STORAGE_PATH) {
      const pdfBytes = buildBuiltinDemoDeliverablePdf();
      return new NextResponse(new Uint8Array(pdfBytes), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="Guia-ComoCobrar-CoDi-Demo.pdf"',
          "Cache-Control": "private, no-store",
        },
      });
    }

    if (!charge.storage_path) {
      return NextResponse.json({ error: "Archivo no disponible." }, { status: 404 });
    }

    const blobResult = await readPrivateBlob(charge.storage_path);
    if (!blobResult || blobResult.statusCode !== 200 || !blobResult.stream) {
      return NextResponse.json(
        { error: "No se pudo leer el archivo de la bóveda privada." },
        { status: 404 }
      );
    }

    const safeFileName = sanitizeFilename(charge.file_name || "entregable");
    return new NextResponse(blobResult.stream, {
      status: 200,
      headers: {
        "Content-Type": charge.file_mime_type || blobResult.blob.contentType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${safeFileName}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("Error en GET /api/charges/[slug]/download:", err);
    return NextResponse.json(
      { error: "Error al descargar el archivo protegido." },
      { status: 500 }
    );
  }
}
