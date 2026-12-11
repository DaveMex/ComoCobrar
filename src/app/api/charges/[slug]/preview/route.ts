import { NextRequest, NextResponse } from "next/server";
import { getChargeBySlug, isDatabaseConfigured } from "@/lib/db";
import { readPrivateBlob } from "@/lib/vault";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json({ error: "Base de datos no configurada." }, { status: 503 });
    }

    const { slug } = await params;
    const charge = await getChargeBySlug(slug);
    if (!charge || !charge.preview_storage_path) {
      return NextResponse.json({ error: "Vista previa no disponible." }, { status: 404 });
    }

    const blobResult = await readPrivateBlob(charge.preview_storage_path);
    if (!blobResult || blobResult.statusCode !== 200 || !blobResult.stream) {
      return NextResponse.json({ error: "Vista previa no encontrada." }, { status: 404 });
    }

    return new NextResponse(blobResult.stream, {
      status: 200,
      headers: {
        "Content-Type": blobResult.blob.contentType || "image/webp",
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch (err) {
    console.error("Error en GET /api/charges/[slug]/preview:", err);
    return NextResponse.json({ error: "Error cargando vista previa." }, { status: 500 });
  }
}
