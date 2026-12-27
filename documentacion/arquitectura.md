# Arquitectura técnica — BladoPC

Documento de referencia del estado real del repositorio. Última actualización: 2026-12-26.

## Vista general

```
┌──────────────────────────────────────────────────────────────────────┐
│                     NEXT.JS 16.5.3 — APP ROUTER                       │
│                                                                      │
│  src/app/layout.tsx        Root layout, metadata, JSON-LD y fuentes  │
│    └── src/components/AppShell.tsx (cliente)                         │
│          ├── AppProvider          Preferencias visuales              │
│          ├── MobileMenuProvider   Estado del menú móvil              │
│          └── {children}                                              │
│                                                                      │
│  Páginas estáticas y SSG (sin backend ni cookies)                    │
│    /                              Home y bloques de solución        │
│    /servicios                     Catálogo de soluciones             │
│    /servicios/[slug]              Detalle por servicio (SSG)        │
│    /tecnologias, /problemas, /como-trabajo, /sobre-mi, /contacto    │
│    /preguntas-frecuentes                                             │
│    robots.txt, sitemap.xml                                           │
│                                                                      │
│  /login y /mi-panel ──► redirección permanente a /                   │
└──────────────────────────────────────────────────────────────────────┘
```

No hay API Routes, middleware, base de datos, autenticación ni analítica propia. Todo el
contenido se prerenderiza al compilar y se sirve desde la CDN de Vercel.

## Renderizado por ruta

| Modo | Rutas |
|---|---|
| Estático | `/`, `/servicios`, `/tecnologias`, `/problemas`, `/como-trabajo`, `/sobre-mi`, `/contacto`, `/preguntas-frecuentes`, `robots.txt`, `sitemap.xml` |
| SSG | `/servicios/[slug]` con `generateStaticParams` y `dynamicParams = false` |
| Redirecciones | `/login` y `/mi-panel` → `/` (308, definidas en `next.config.ts`) |

Los contenidos viven en `src/lib/services.tsx`, `src/data/faq-data.ts`,
`src/data/tech-stack-data.ts` y los componentes de `src/components/home/`. El render no hace
peticiones de red ni consultas a bases de datos.

## Seguridad

`next.config.ts` aplica estas cabeceras a todas las rutas:

- `Content-Security-Policy`: `default-src 'self'`; scripts propios e inline de hidratación de
  Next.js (`'unsafe-inline'`; `'unsafe-eval'` solo en desarrollo), `object-src 'none'`,
  `base-uri 'none'`, `form-action 'self'`, `frame-ancestors 'none'`, `frame-src 'none'`.
  `connect-src` permite únicamente el propio origen y los dominios de ingesta de Sentry.
- `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictiva,
  `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin` y
  `X-DNS-Prefetch-Control: off`.
- `poweredByHeader: false` y `images.unoptimized: true` (el sitio no usa `next/image` ni
  optimizador de imágenes).
- Las fuentes se autoalojan con `next/font`; no se hacen preconnect a Google Fonts.
- El JSON-LD se serializa con `serializeJsonLd()` (`src/lib/structured-data.ts`), que escapa
  `<` como `\u003c` para no cerrar la etiqueta `script`.

## Observabilidad

Sentry (`@sentry/nextjs`) se inicializa en cliente (`src/instrumentation-client.ts`), servidor
(`src/sentry.server.config.ts`) y edge (`src/sentry.edge.config.ts`) con `dataCollection`
restringida (sin datos de usuario, cookies ni query params) y `tracesSampleRate` de 1.0 en
desarrollo y 0.1 en producción. No se registra consola ni se capturan logs. `withSentryConfig` sube source maps solo durante el build con
`SENTRY_AUTH_TOKEN`.

## Estructura de carpetas

```
src/
  app/                 Rutas y layouts (App Router), robots.ts y sitemap.ts
    layout.tsx         Root layout, metadata, JSON-LD y fuentes next/font
    servicios/         Catálogo de soluciones y detalle por slug
    tecnologias/       Stack técnico
    ...                Resto de páginas estáticas
  components/
    home/              Hero, HeroHeadlineRotator, Problems, Services, Process, About, FAQ, Contact, RevealObserver
    servicios/         ServiciosCatalogo
    AppShell.tsx       Shell cliente con preferencias y menú móvil
    Navbar.tsx         Navegación principal (desktop + trigger móvil)
    Sidebar.tsx        Panel lateral móvil (Popover API)
    WhatsAppStickyCTA.tsx  CTA fijo de contacto
  data/                Contenido estático (FAQ, casos, stack)
  lib/                 Contextos cliente, catálogo, constantes, SEO y datos estructurados
  __tests__/           Tests unitarios y de componentes (Jest)
public/                Assets estáticos
documentacion/         Workflow, arquitectura, plan maestro e issues
.agents/skills/        Skills del agente (guías web)
```

## Dependencias clave

| Paquete | Versión | Para qué |
|---|---|---|
| `next` | 16.5.3 | Framework, App Router y salida estática |
| `react` / `react-dom` | 19.2.4 | UI |
| `typescript` | 5 | Tipado estricto |
| `tailwindcss` | 4 | Estilos y design tokens |
| `@sentry/nextjs` | 11.28.0 | Errores y trazas en producción |
| `eslint` / `eslint-config-next` | 9 / 16.5.3 | Lint |
| `jest` / `@testing-library/react` | 30 / 16 | Tests unitarios y de componentes |

## Variables de entorno

```env
# Sentry (opcional): DSN público para errores y trazas en el cliente.
NEXT_PUBLIC_SENTRY_DSN=https://[PUBLIC_KEY]@o[ORG_ID].ingest.us.sentry.io/[PROJECT_ID]

# Token de subida de source maps: solo build, nunca se expone al cliente.
SENTRY_AUTH_TOKEN=
```

No se requieren variables de base de datos, autenticación ni analítica.
