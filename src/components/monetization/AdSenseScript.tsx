import React from "react";
import Script from "next/script";

/**
 * Cargador diferido (lazyOnload) de Google Consent Mode v2 y AdSense.
 * Permanece inactivo hasta configurar NEXT_PUBLIC_ADSENSE_CLIENT_ID.
 */
export function AdSenseScript() {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  if (!clientId) {
    return null;
  }

  const consentInitScript = [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('consent', 'default', {",
    "  ad_storage: 'denied',",
    "  ad_user_data: 'denied',",
    "  ad_personalization: 'denied',",
    "  analytics_storage: 'denied',",
    "  wait_for_update: 500",
    "});",
  ].join("\n");

  return (
    <>
      <Script id="google-consent-mode-v2" strategy="lazyOnload">
        {consentInitScript}
      </Script>
      <Script
        id="google-adsense-loader"
        strategy="lazyOnload"
        async
        crossOrigin="anonymous"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
          clientId
        )}`}
      />
    </>
  );
}
