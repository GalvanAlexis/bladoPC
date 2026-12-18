import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  // 100% de trazas en desarrollo para poder verificarlas; 10% en producción.
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,
  integrations: [
    Sentry.consoleLoggingIntegration({
      levels: ["log", "info", "warn", "error"],
    }),
  ],
});

// Necesario para trazar transiciones de ruta del App Router.
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
