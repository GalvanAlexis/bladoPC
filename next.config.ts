import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";
import { withSentryConfig } from "@sentry/nextjs/config";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  compress: true,
  headers: async () => [
    {
      source: '/:all*(svg|jpg|png|webp|woff2|css)',
      locale: false,
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
    {
      source: '/video/:all*',
      locale: false,
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=86400, stale-while-revalidate=604800',
        },
      ],
    },
  ],
};

export default withSentryConfig(withBundleAnalyzer(nextConfig), {
  org: "bladopc",
  project: "bladopc",
  // Necesario solo al compilar para subir source maps a Sentry. Nunca commitear el token.
  authToken: process.env.SENTRY_AUTH_TOKEN,
  // Sube más archivos cliente (chunks lazy) para stack traces más legibles.
  widenClientFileUpload: true,
  // Evita ruido en desarrollo; en CI/Vercel muestra el progreso de subida.
  silent: !process.env.CI,
});
