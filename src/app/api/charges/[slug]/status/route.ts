import { NextRequest, NextResponse } from "next/server";
import { getChargeBySlug, isDatabaseConfigured } from "@/lib/db";
import { toPublicChargeView } from "@/lib/vault-types";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "Base de datos no configurada." },
        { status: 503 }
      );
    }

    const { slug } = await params;
    const charge = await getChargeBySlug(slug);
    if (!charge) {
      return NextResponse.json({ error: "Cobro no encontrado." }, { status: 404 });
    }

    return NextResponse.json(
      { charge: toPublicChargeView(charge) },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (err) {
    console.error("Error en GET /api/charges/[slug]/status:", err);
    return NextResponse.json(
      { error: "No se pudo consultar el estado del cobro." },
      { status: 500 }
    );
  }
}
