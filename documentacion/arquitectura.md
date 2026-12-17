# Arquitectura técnica — BladoPC

Documento de referencia del estado real del repositorio. Última actualización: 2026-12-16.

## Vista general

```
┌──────────────────────────────────────────────────────────────────────┐
│                        NEXT.JS 16 — APP ROUTER                       │
│                                                                      │
│  src/proxy.ts              Refresco de sesión y guardas de ruta      │
│  src/app/layout.tsx        Root layout, metadata y JSON-LD           │
│    └── src/components/AppShell.tsx (cliente)                         │
│          ├── AppProvider          Preferencias visuales              │
│          ├── tracking             POST /api/analytics/track          │
│          └── {children}                                              │
│                                                                      │
│  Páginas estáticas y SSG                                             │
│    /                              Home (problemas P1–P8, S1–S8)      │
│    /servicios, /servicios/[slug]  Catálogo de soluciones y vehículo  │
│    /login                         Inicio de sesión Supabase          │
│                                                                      │
│  Rutas dinámicas                                                     │
│    /mi-panel                      Panel personal protegido (vacío)   │
│    /api/analytics/track           Analítica anónima de visitas       │
└──────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    POSTGRESQL (SUPABASE) + PRISMA                    │
│                                                                      │
│  Supabase Auth (@supabase/ssr)                                       │
│    └── Sesión en cookies HTTP gestionada por proxy y Server Comp.    │
│                                                                      │
│  Prisma 7 + @prisma/adapter-pg                                       │
│    ├── Pool pg (max 1 si pgbouncer=true, max 5 si directo)           │
│    └── Modelos: Visitor, PageView                                    │
└──────────────────────────────────────────────────────────────────────┘
```

## Renderizado por ruta

| Modo | Rutas |
|---|---|
| Estático | `/`, `/login`, `/servicios`, `robots.txt`, `sitemap.xml` |
| SSG | `/servicios/[slug]` (generadas desde `CATALOGO` en `src/lib/services.tsx`) |
| Dinámico | `/mi-panel` (`force-dynamic` con verificación de sesión), `/api/analytics/track` |

El home y el catálogo no consultan la base de datos en el render: los contenidos estructurados viven en `src/lib/services.tsx`, `src/data/faq-data.ts` y los componentes de `src/components/home/`. La base se usa para analítica de visitas y autenticación de usuarios en Supabase.

## Flujo de analítica

1. `AppShell` genera un identificador de visitante en `localStorage` (`blado_visitor_id`).
2. En cada cambio de ruta hace `POST /api/analytics/track` con `page`, `title` y `sessionId`.
3. `src/app/api/analytics/track/route.ts` deriva país y ciudad de los headers de Vercel, y dispositivo, navegador y referrer del `User-Agent`.
4. Con Prisma consulta/actualiza `Visitor` e inserta un `PageView`.
5. Si `DATABASE_URL` no está configurada, el endpoint responde `{ ok: false }` sin romper la página.

## Autenticación y panel personal (`/login` y `/mi-panel`)

```
GET /mi-panel
  │
  ├── 1. src/proxy.ts -> updateSession() valida usuario con supabase.auth.getUser()
  ├── 2. Si no hay sesión -> redirect('/login')
  └── 3. src/app/mi-panel/page.tsx vuelve a validar en servidor con getUser()
         └── Renderiza MiPanelEmptyState + LogoutButton (supabase.auth.signOut())
```

- `src/proxy.ts` es el middleware de Next.js 16 y delega en `src/lib/supabase/middleware.ts`, que refresca la sesión de Supabase leyendo y reescribiendo cookies.
- Si un usuario autenticado visita `/login`, `updateSession()` lo redirige a `/mi-panel`.
- `src/lib/supabase/client.ts` y `src/lib/supabase/server.ts` exponen los clientes browser y server con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Modelo de datos (Prisma)

| Modelo | Uso | Campos principales |
|---|---|---|
| `Visitor` | Visitante único | `id`, `createdAt`, `lastSeenAt`, `country`, `city`, `region`, `userAgent`, `device`, `browser`, `referrer` |
| `PageView` | Vista de página | `id`, `path`, `title`, `duration`, `visitorId`, `createdAt` |

Los modelos legacy `ChatSession` y `Message` (del asistente retirado en ISS-202) se eliminaron del esquema en `ISS-221`. `prisma/migration_add_pageview.sql` conserva la referencia idempotente de creación de `PageView` con RLS habilitado sobre `"Visitor"` y `"PageView"` en el esquema `public`.

## Estructura de carpetas

```
src/
  proxy.ts             Proxy de Next 16 (sesión Supabase y redirecciones)
  app/                 Rutas y layouts (App Router)
    api/analytics/     Endpoint de tracking de visitas
    login/             Inicio de sesión Supabase
    mi-panel/          Dashboard personal protegido (estado vacío)
    servicios/         Catálogo de soluciones y detalle por slug
  components/
    home/              Hero, HeroHeadlineRotator, Problems, Services, Process, About, FAQ, Contact, RevealObserver
    mi-panel/          MiPanelEmptyState, LogoutButton
    servicios/         ServiciosCatalogo
    AppShell.tsx       Shell cliente con analítica y preferencias
    Navbar.tsx         Navegación principal (desktop + trigger móvil)
    Sidebar.tsx        Panel lateral móvil (Popover API)
    WhatsAppStickyCTA.tsx  CTA fijo de contacto
  data/                Contenido estático (FAQ)
  lib/                 Clientes (Prisma, Supabase), catálogo, constantes y datos estructurados
  __tests__/           Tests unitarios y de componentes (Jest)
prisma/                Esquema Prisma y referencia SQL de PageView
supabase/              Configuración local y migraciones SQL históricas
public/                Assets estáticos
documentacion/         Workflow, arquitectura, plan maestro e issues
.agents/skills/        Skills del agente (Supabase, Postgres, guías web)
```

## Dependencias clave

| Paquete | Versión | Para qué |
|---|---|---|
| `next` | 16.2.6 | Framework, App Router y Proxy |
| `react` / `react-dom` | 19.2.4 | UI |
| `typescript` | 5 | Tipado estricto |
| `tailwindcss` | 4 | Estilos y design tokens |
| `prisma` / `@prisma/client` | 7.8.0 | ORM para analítica |
| `@prisma/adapter-pg` / `pg` | 7.8.0 / 8.20.0 | Adaptador y pool PostgreSQL |
| `@supabase/ssr` / `@supabase/supabase-js` | 0.12.4 / 2.112.3 | Autenticación y sesión SSR |
| `jest` / `@testing-library/react` | 30 / 16 | Tests unitarios y de componentes |

## Variables de entorno

```env
# PostgreSQL — conexión con pooler (Vercel/Serverless)
DATABASE_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# PostgreSQL — conexión directa (solo migraciones/CLI Prisma)
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"

# Supabase SSR (proxy, /login, /mi-panel)
NEXT_PUBLIC_SUPABASE_URL=https://[REF].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
```

El pool de Prisma detecta `pgbouncer=true` y baja `max` a `1` para no agotar conexiones en entornos serverless.
