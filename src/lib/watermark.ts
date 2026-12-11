"use client";

const SUPPORTED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
]);

/**
 * Genera en el navegador una copia redimensionada, ligeramente difuminada y con
 * marca de agua diagonal para proteger imágenes antes del pago CoDi.
 */
export async function createWatermarkedPreviewBlob(file: File): Promise<Blob | null> {
  if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
    return null;
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("No se pudo leer la imagen para vista previa."));
      el.src = objectUrl;
    });

    const maxSide = 900;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const width = Math.max(120, Math.round(img.width * scale));
    const height = Math.max(120, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.filter = "blur(4px) brightness(0.88)";
    ctx.drawImage(img, 0, 0, width, height);
    ctx.filter = "none";

    // Velo oscuro sutil para legibilidad de marca de agua
    ctx.fillStyle = "rgba(13, 17, 23, 0.28)";
    ctx.fillRect(0, 0, width, height);

    // Patrón diagonal repetido
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(-Math.PI / 6);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fontSize = Math.max(18, Math.round(width / 26));
    ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, monospace`;

    const label = "BLOQUEADO • PAGA CON CODI EN COMOCOBRAR.COM";
    const stepY = fontSize * 4;
    for (let y = -height; y <= height; y += stepY) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.fillText(label, 0, y);
    }
    ctx.restore();

    return await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/webp", 0.75);
    });
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
