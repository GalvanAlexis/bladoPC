# ISS-242: Auditoría de seguridad y reducción de superficie del sitio estático

## Resumen
Retirar del sitio toda la superficie sin uso (autenticación con Supabase, panel personal, proxy de sesión, analítica con Prisma/PostgreSQL) y aplicar las correcciones de seguridad detectadas: actualizar Next.js a 16.5.3, sumar cabeceras de seguridad, eliminar el registro de consola de Sentry, escapar el JSON-LD y limpiar variables y artefactos locales obsoletos.

## Contexto y Motivación
- La auditoría de `https://bladopc.vercel.app/tecnologias` detectó que el sitio es una landing estática, pero aún conserva restos de etapas anteriores:
  - `/login` y `/mi-panel` dependen de Supabase Auth; el host del proyecto (`ymmtqzaypvgolkvqwrgm.supabase.co`) devuelve NXDOMAIN, por lo que el acceso no funciona.
  - `src/proxy.ts` ejecuta `supabase.auth.getUser()` en cada ruta HTML, sumando trabajo de red en cada solicitud.
  - `POST /api/analytics/track` tarda 2,8–4,4 s, responde `{ ok: false }` y está abierto sin autenticación, rate limit ni validación de entrada; `src/lib/prisma.ts` además desactiva la validación TLS (`rejectUnauthorized: false`).
- El panel admin, las tablas `clients`/`kanban_tasks`/`landing_settings`, Groq y JWT ya se habían eliminado en ISS-215/ISS-221. La carpeta local `supabase/` nunca estuvo versionada.
- Seguridad:
  - Crítica: Next.js 16.2.6 concentra vulnerabilidades críticas corregidas en 16.5.3 (optimizador de imágenes, `next/og`, `use cache`, proxy, entre otras).
  - Alta: validación TLS desactivada en el pool de Prisma.
  - Media: endpoint de analítica sin controles, ausencia de cabeceras de seguridad (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) y Sentry con `consoleLoggingIntegration` habilitado en cliente, servidor y edge.
  - Baja: JSON-LD con `JSON.stringify` sin escapar `<`, preconnects a Google Fonts sin uso, secretos obsoletos en `.env.local` y grants locales de Supabase.
- Rendimiento: el tiempo de carga de `/tecnologias` está dominado por el render/hidratación de JavaScript; eliminar el tracking y las dependencias de auth reduce trabajo en cliente y servidor.

## Decisiones de Diseño
- Eliminar por completo `/login`, `/mi-panel`, `src/components/mi-panel/`, `src/lib/supabase/`, `src/proxy.ts` y `src/lib/auth-errors.ts`; retirar los enlaces "Iniciar sesión" de `Navbar` y `Sidebar`.
- Redirigir `/login` y `/mi-panel` a `/` con redirecciones permanentes en `next.config.ts`, para no dejar enlaces muertos.
- Eliminar `POST /api/analytics/track`, `src/lib/prisma.ts`, `prisma/`, `prisma.config.ts`, la dependencia de Prisma/PostgreSQL y el aviso de privacidad asociado al tracking.
- En `next.config.ts`: actualizar Next.js, desactivar `X-Powered-By` y la optimización de imágenes (`images.unoptimized`), y aplicar cabeceras de seguridad a todas las rutas. La CSP mantiene `'unsafe-inline'` en scripts por los scripts inline de hidratación de Next.js, pero bloquea orígenes externos, objetos, `<base>` y framing.
- Quitar `consoleLoggingIntegration` de las tres configuraciones de Sentry; se conserva la captura de errores y trazas, con `dataCollection` restringida (sin datos de usuario, cookies ni query params).
- Añadir `serializeJsonLd` para escapar `<` como `\u003c` en los datos estructurados de `layout.tsx` y `FAQSection.tsx`.
- Retirar los preconnects a `fonts.googleapis.com`/`fonts.gstatic.com` (las fuentes se sirven con `next/font`).
- Limpiar `.env.local.example`, `.env.local` y `.env` de variables obsoletas; conservar solo Sentry. Eliminar la carpeta local `supabase/` y los artefactos generados de Prisma.
- No hacer deploy a Vercel.

## Archivos a Modificar
- `package.json`, `package-lock.json`: Next.js/eslint-config-next/bundle-analyzer a 16.5.3; quitar Prisma, `pg`, `@types/pg`, `@supabase/ssr` y `@supabase/supabase-js`; quitar `postinstall`. `jest.config.ts` pasa a `jest.config.mjs` para no depender de `ts-node` (antes aportado por Prisma).
- `next.config.ts`: cabeceras de seguridad, redirecciones, `poweredByHeader: false`, `images.unoptimized: true`.
- `src/components/AppShell.tsx`: quitar tracking y aviso de privacidad.
- `src/components/Navbar.tsx`, `src/components/Sidebar.tsx`: quitar enlaces a `/login`.
- `src/app/layout.tsx`: quitar preconnects de Google y usar JSON-LD escapado.
- `src/components/home/FAQSection.tsx`: JSON-LD escapado.
- `src/lib/structured-data.ts`: helper `serializeJsonLd`.
- `src/app/robots.ts`: dejar de bloquear `/api/` y `/mi-panel/`.
- `src/instrumentation.ts`: actualizar comentario sin referencia al proxy.
- `src/instrumentation-client.ts`, `src/sentry.server.config.ts`, `src/sentry.edge.config.ts`: quitar `consoleLoggingIntegration`.
- `src/data/tech-stack-data.ts`, `src/app/tecnologias/page.tsx`, `src/__tests__/app/NewPages.test.tsx`: stack real sin Prisma/Supabase/analítica.
- `src/__tests__/lib/seo.test.ts`, `Navbar.test.tsx`, `Sidebar.test.tsx`: actualizar expectativas y cubrir JSON-LD escapado.
- Eliminar `src/app/login/`, `src/app/mi-panel/`, `src/app/api/analytics/track/`, `src/components/mi-panel/`, `src/components/PrivacyNotice.tsx`, `src/lib/supabase/`, `src/lib/auth-errors.ts`, `src/lib/prisma.ts`, `src/proxy.ts`, `prisma/`, `prisma.config.ts`.
- Eliminar tests de funcionalidades retiradas: `LoginPage.test.tsx`, `MiPanelEmptyState.test.tsx`, `PrivacyNotice.test.tsx`.
- `.env.local.example`, `.env.local`, `.env`, `.gitignore`, `supabase/` (local, no versionada), `AGENTS.md`.
- `Readme.md`, `documentacion/README.md`, `documentacion/arquitectura.md`, `documentacion/ISSUES.md`.

## Tareas
- [x] Crear la rama `fix/ISS-242-auditoria-seguridad`.
- [x] Consultar `modern-web-guidance` (guía `security`) antes de codificar.
- [x] Eliminar auth, panel, proxy, analítica y Prisma; ajustar tests y navegación.
- [x] Actualizar Next.js y dependencias; aplicar cabeceras y redirecciones.
- [x] Corregir Sentry, JSON-LD, preconnects y limpiar variables/artefactos locales.
- [x] Actualizar documentación técnica.
- [x] Ejecutar `npm run lint && npm test && npm run build`.
- [x] Verificar cabeceras y rutas retiradas con el build local.
- [x] Commit, PR #256, merge a `master` y `git pull`.
- [x] Registrar aprendizaje en ECC Memory Vault (`mem_20261227_17a5976cad5b419eb75f`).
- [ ] Deploy a Vercel: no realizado (no solicitado).

## Quality Gate Determinista
`npm run lint && npm test && npm run build` en verde, y comprobación local de cabeceras HTTP y rutas retiradas.
