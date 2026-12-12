import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const hasAdSense = Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim());

const adSenseScriptHosts = hasAdSense
  ? " https://pagead2.googlesyndication.com https://ep2.adtrafficquality.google"
  : "";
const adSenseFrameHosts = hasAdSense
  ? "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://ep2.adtrafficquality.google"
  : "";
const adSenseConnectHosts = hasAdSense
  ? " https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep1.adtrafficquality.google"
  : "";
const adSenseImgHosts = hasAdSense
  ? " https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com"
  : "";

const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}${adSenseScriptHosts}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${adSenseImgHosts}`,
  "font-src 'self' data:",
  `connect-src 'self'${adSenseConnectHosts}`,
  ...(adSenseFrameHosts ? [adSenseFrameHosts] : []),
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
];

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: cspDirectives.join("; "),
  },
];

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.comocobrar.com" }],
        destination: "https://comocobrar.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
