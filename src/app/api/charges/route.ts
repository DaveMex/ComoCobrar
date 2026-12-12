import { NextRequest, NextResponse } from "next/server";
import { createChargeRecord, isDatabaseConfigured } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  detectSafePreviewMime,
  isSafePublicHttpsUrl,
  isValidEmailFormat,
} from "@/lib/security";
import {
  generateManageToken,
  generateSlug,
  isBlobConfigured,
  MAX_DIRECT_FILE_BYTES,
  uploadPrivateDeliverable,
  uploadWatermarkedPreview,
} from "@/lib/vault";
import { toPublicChargeView, type TaxBreakdownSnapshot } from "@/lib/vault-types";

function parseTaxBreakdown(raw: unknown): TaxBreakdownSnapshot | null {
  if (!raw) return null;
  let obj: unknown = raw;
  if (typeof raw === "string") {
    try {
      obj = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!obj || typeof obj !== "object") return null;
  const r = obj as Record<string, unknown>;
  if (r.regime !== "RESICO" && r.regime !== "PFAE") return null;

  const subtotal = Number(r.subtotal);
  const vatRate = Number(r.vatRate);
  const vatAmount = Number(r.vatAmount);
  const retentionIsrAmount = Number(r.retentionIsrAmount);
  const retentionVatAmount = Number(r.retentionVatAmount);
  const bankDepositNet = Number(r.bankDepositNet);

  if (
    !Number.isFinite(subtotal) ||
    !Number.isFinite(vatRate) ||
    !Number.isFinite(vatAmount) ||
    !Number.isFinite(retentionIsrAmount) ||
    !Number.isFinite(retentionVatAmount) ||
    !Number.isFinite(bankDepositNet)
  ) {
    return null;
  }

  return {
    regime: r.regime,
    subtotal,
    vatRate,
    vatAmount,
    retentionIsrAmount,
    retentionVatAmount,
    bankDepositNet,
  };
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`charges:${ip}`, 15, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Demasiadas solicitudes. Espera unos segundos antes de crear otro cobro." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const rawContentLength = Number(request.headers.get("content-length") ?? 0);
    if (Number.isFinite(rawContentLength) && rawContentLength > 6_500_000) {
      return NextResponse.json(
        { error: "La carga útil supera el tamaño máximo permitido (4 MB por archivo)." },
        { status: 413 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "La base de datos Neon Postgres aún no está configurada (DATABASE_URL faltante).",
        },
        { status: 503 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let title = "";
    let description: string | null = null;
    let creatorName = "";
    let creatorEmail: string | null = null;
    let amountMxn = 0;
    let deliveryType: "file" | "url" = "file";
    let targetUrl: string | null = null;
    let taxBreakdown: TaxBreakdownSnapshot | null = null;
    let deliverableFile: File | null = null;
    let previewFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      title = String(formData.get("title") ?? "").trim();
      const rawDesc = String(formData.get("description") ?? "").trim();
      description = rawDesc ? rawDesc.slice(0, 600) : null;
      creatorName = String(formData.get("creatorName") ?? "").trim();
      const rawEmail = String(formData.get("creatorEmail") ?? "").trim();
      creatorEmail = rawEmail ? rawEmail.slice(0, 160) : null;
      amountMxn = Number(formData.get("amountMxn") ?? 0);
      deliveryType = formData.get("deliveryType") === "url" ? "url" : "file";
      const rawUrl = String(formData.get("targetUrl") ?? "").trim();
      targetUrl = rawUrl || null;
      taxBreakdown = parseTaxBreakdown(formData.get("taxBreakdown"));

      const f = formData.get("file");
      if (f instanceof File && f.size > 0) {
        deliverableFile = f;
      }
      const p = formData.get("preview");
      if (p instanceof File && p.size > 0) {
        previewFile = p;
      }
    } else {
      const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
      if (!body) {
        return NextResponse.json({ error: "Cuerpo JSON inválido." }, { status: 400 });
      }
      title = String(body.title ?? "").trim();
      const rawDesc = String(body.description ?? "").trim();
      description = rawDesc ? rawDesc.slice(0, 600) : null;
      creatorName = String(body.creatorName ?? "").trim();
      const rawEmail = String(body.creatorEmail ?? "").trim();
      creatorEmail = rawEmail ? rawEmail.slice(0, 160) : null;
      amountMxn = Number(body.amountMxn ?? 0);
      deliveryType = "url";
      targetUrl = String(body.targetUrl ?? "").trim() || null;
      taxBreakdown = parseTaxBreakdown(body.taxBreakdown);
    }

    if (!title || title.length < 3 || title.length > 140) {
      return NextResponse.json(
        { error: "El título del entregable debe tener entre 3 y 140 caracteres." },
        { status: 400 }
      );
    }

    if (!creatorName || creatorName.length < 2 || creatorName.length > 100) {
      return NextResponse.json(
        { error: "Ingresa tu nombre o nombre de estudio (mínimo 2 caracteres)." },
        { status: 400 }
      );
    }

    if (creatorEmail && !isValidEmailFormat(creatorEmail)) {
      return NextResponse.json(
        { error: "El formato de correo electrónico del creador no es válido." },
        { status: 400 }
      );
    }

    amountMxn = Math.round(amountMxn * 100) / 100;
    if (!Number.isFinite(amountMxn) || amountMxn <= 0 || amountMxn > 1_000_000) {
      return NextResponse.json(
        { error: "El monto en MXN debe ser mayor a $0.00 y menor a $1,000,000.00." },
        { status: 400 }
      );
    }

    const slug = generateSlug(title);
    const manageToken = generateManageToken();

    let storagePath: string | null = null;
    let previewStoragePath: string | null = null;
    let fileName: string | null = null;
    let fileMimeType: string | null = null;
    let fileSizeBytes: number | null = null;

    if (deliveryType === "url") {
      if (!targetUrl || !isSafePublicHttpsUrl(targetUrl)) {
        return NextResponse.json(
          { error: "Ingresa una URL pública HTTPS válida (https://...) sin IPs privadas." },
          { status: 400 }
        );
      }
    } else {
      if (!deliverableFile) {
        return NextResponse.json(
          { error: "Sube el archivo que deseas proteger o elige entrega por enlace." },
          { status: 400 }
        );
      }
      if (deliverableFile.size > MAX_DIRECT_FILE_BYTES) {
        return NextResponse.json(
          {
            error:
              "El archivo supera el límite de 4 MB para subida directa. Usa la opción de enlace privado (Drive/Dropbox/Figma).",
          },
          { status: 413 }
        );
      }
      if (!isBlobConfigured()) {
        return NextResponse.json(
          {
            error:
              "El almacenamiento privado Vercel Blob aún no está configurado (BLOB_READ_WRITE_TOKEN faltante).",
          },
          { status: 503 }
        );
      }

      const fileBuffer = Buffer.from(await deliverableFile.arrayBuffer());
      storagePath = await uploadPrivateDeliverable(
        slug,
        deliverableFile.name,
        fileBuffer,
        deliverableFile.type || "application/octet-stream"
      );
      fileName = deliverableFile.name;
      fileMimeType = deliverableFile.type || "application/octet-stream";
      fileSizeBytes = deliverableFile.size;

      if (previewFile && previewFile.size <= 1_500_000) {
        const previewBuffer = Buffer.from(await previewFile.arrayBuffer());
        const verifiedPreviewMime = detectSafePreviewMime(previewBuffer);
        if (verifiedPreviewMime) {
          previewStoragePath = await uploadWatermarkedPreview(
            slug,
            previewBuffer,
            verifiedPreviewMime
          );
        }
      }
    }

    const created = await createChargeRecord({
      slug,
      manageToken,
      title,
      description,
      creatorName,
      creatorEmail,
      amountMxn,
      taxBreakdown,
      deliveryType,
      storagePath,
      previewStoragePath,
      targetUrl: deliveryType === "url" ? targetUrl : null,
      fileName,
      fileMimeType,
      fileSizeBytes,
      isDemo: false,
    });

    return NextResponse.json(
      {
        charge: toPublicChargeView(created),
        slug: created.slug,
        manageToken: created.manage_token,
        publicUrl: `/p/${created.slug}`,
        manageUrl: `/p/${created.slug}?key=${created.manage_token}`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error en POST /api/charges:", err);
    return NextResponse.json(
      { error: "No se pudo crear la entrega protegida. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
