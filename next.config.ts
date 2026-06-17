import type { NextConfig } from "next";

/**
 * İçerik Güvenliği Politikası (CSP).
 * Statik pazarlama sitesi: inline stil/script (Next hydration + style={{...}}) ve
 * yalnızca güvenilir görsel/yazı kaynaklarına izin verilir.
 * Not: Bir şey bloklanırsa ilgili kaynağı buraya eklemeniz yeterli.
 */
const isDev = process.env.NODE_ENV === "development";

// Geliştirmede React/Turbopack `eval()` kullanır → 'unsafe-eval' yalnızca dev'de eklenir.
// Üretimde React eval KULLANMAZ; bu yüzden prod CSP'de 'unsafe-eval' yoktur.
const scriptSrc = isDev
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  : "script-src 'self' 'unsafe-inline'";

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "img-src 'self' data: https://www.adanex.com.tr https://flagcdn.com",
  "media-src 'self'",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  scriptSrc,
  // Dev'de Turbopack HMR WebSocket'i için connect-src genişletilir.
  isDev ? "connect-src 'self' ws: wss:" : "connect-src 'self'",
  "form-action 'self' mailto:",
  "upgrade-insecure-requests",
].join("; ");

/** Tüm rotalara uygulanan güvenlik başlıkları. */
const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.adanex.com.tr",
        pathname: "/wp-content/**",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
