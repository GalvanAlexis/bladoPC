# ISS-224: Integración de Sentry para monitoreo de errores y performance

## Resumen
Instrumentar la aplicación con `@sentry/nextjs` para capturar errores, trazas y logs en cliente, servidor y edge, con source maps legibles en producción.

## Contexto y Motivación
- Hoy no hay visibilidad de errores en producción: un fallo en un Server Component, en `src/proxy.ts` o en el cliente solo se detecta si el usuario lo reporta.
- El proyecto ya tiene Vercel y Prisma, pero ninguna capa de observabilidad de aplicación.
- Sentry agrupa los errores en issues, los vincula a la release y al request, y permite correlacionar un error con la traza y los logs que lo rodearon.

## Alcance
- Errores, Tracing y Logs. Sin Session Replay ni widget de Feedback (evaluado para una iteración futura).
- Source maps configurados para builds de producción mediante `SENTRY_AUTH_TOKEN`.

## Archivos a Modificar / Crear
- [CREATE] `src/instrumentation-client.ts` — inicialización del SDK en el cliente.
- [CREATE] `src/sentry.server.config.ts` — inicialización del SDK en el runtime Node.js.
- [CREATE] `src/sentry.edge.config.ts` — inicialización del SDK en el runtime edge.
- [CREATE] `src/instrumentation.ts` — `register()` y `onRequestError` para Server Components, proxy y server actions.
- [CREATE] `src/app/global-error.tsx` — captura de errores de render del App Router.
- [MODIFY] `next.config.ts` — envolver la config con `withSentryConfig`.
- [MODIFY] `.env.local.example` — documentar `NEXT_PUBLIC_SENTRY_DSN` y `SENTRY_AUTH_TOKEN`.
- [MODIFY] `package.json` — dependencia `@sentry/nextjs`.

## Decisiones Técnicas
- Proyecto Sentry: `bladopc/bladopc` (platform `javascript-nextjs`).
- DSN en `NEXT_PUBLIC_SENTRY_DSN` para que cliente, servidor y edge usen la misma variable.
- `tracesSampleRate`: `1.0` en desarrollo, `0.1` en producción.
- Logs mediante `Sentry.logger` y `consoleLoggingIntegration` en los tres runtimes.
- `SENTRY_AUTH_TOKEN` nunca se commitea: solo en `.env.local` y en el entorno de CI/Vercel.

## Tareas
- [x] Crear proyecto `bladopc` en la organización `bladopc` de Sentry.
- [x] Crear rama `feature/ISS-224-sentry`.
- [x] Instalar `@sentry/nextjs` (v11.28.0).
- [x] Crear los archivos de inicialización y `global-error.tsx`.
- [x] Configurar `withSentryConfig` con source maps.
- [x] Documentar variables de entorno en `.env.local.example`.
- [x] Verificar que un error real llegue a Sentry (BLADOPC-1, evento `237f8c81e9a3416a95ccdb9a3a291107`).
- [x] Ejecutar `npm run lint && npm test && npm run build` (lint OK, 52 tests OK, build OK).
- [ ] Cargar `SENTRY_AUTH_TOKEN` en `.env.local` y en Vercel para activar la subida de source maps (pendiente de que el usuario cree el token en Sentry).

## Quality Gate Determinista
`npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel en esta tarea.
- El error de verificación era una ruta temporal y se eliminó al confirmar la recepción en Sentry.
- Sin `SENTRY_AUTH_TOKEN`, el build compila igual y Sentry omite la subida de source maps; los stack traces de producción quedan minificados hasta cargar el token.
- Los source maps se generan y suben solo en builds de producción (`next build`).
