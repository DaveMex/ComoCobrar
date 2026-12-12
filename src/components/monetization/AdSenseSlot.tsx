"use client";

import React, { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSenseSlotProps {
  slot: string;
  format?: "horizontal" | "rectangle";
  className?: string;
}

/**
 * Slot reservado UX-Safe para Google AdSense con altura mínima fija (CLS = 0).
 * No renderiza ningún contenedor vacío mientras NEXT_PUBLIC_ADSENSE_CLIENT_ID no esté definido.
 */
export function AdSenseSlot({
  slot,
  format = "horizontal",
  className = "",
}: AdSenseSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!clientId || initializedRef.current) return;
    initializedRef.current = true;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ignorar si un bloqueador de anuncios intercepta adsbygoogle
    }
  }, [clientId]);

  if (!clientId) {
    return null;
  }

  const minHeightClass = format === "rectangle" ? "min-h-[250px]" : "min-h-[100px]";

  return (
    <aside
      aria-label="Espacio publicitario"
      className={`rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-3 ${minHeightClass} ${className}`.trim()}
    >
      <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
        Publicidad
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format === "rectangle" ? "rectangle" : "horizontal"}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
