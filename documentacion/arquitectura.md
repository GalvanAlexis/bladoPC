# Arquitectura técnica — BladoPC

Documento de referencia del estado real del repositorio. Última actualización: 2026-12-05.

## Vista general

```
┌──────────────────────────────────────────────────────────────────────┐
│                        NEXT.JS 16 — APP ROUTER                       │
│                                                                      │
│  src/app/layout.tsx        Root layout, metadata y JSON-LD           │
│    └── src/components/AppShell.tsx (cliente)                         │
│          ├── AppProvider          Preferencias visuales              │
│          ├── tracking              POST /api/analytics/track         │
│          └── {children}                                              │
│                                                                      │
│  Páginas estáticas y SSG                                             │
│    /                              Home (secciones del portfolio)     │
│    /servicios, /servicios/[slug]   Catálogo y pilares                │
│    /ejemplos/*                     Demos de negocio                  │
│    /admin, /login                  Panel y login                     │
│                                                                      │
│  Rutas dinámicas                                                     │
│    /admin/clientes, /admin/kanban  Datos del panel                   │
│    /api/admin/login                Autenticación                     │
│    /api/analytics/track            Analítica                         │
│    /ejemplos/delivery/[itemId]     Detalle de pedido                 │
└──────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────────┐
│                    POSTGRESQL (SUPABASE) + PRISMA                    │
│                                                                      │
│  Prisma 7 + @prisma/adapter-pg                                       │
│    ├── Pool pg (max 1 si pgbouncer=true, max 5 si directo)           │
│    └── Modelos: Visitor, PageView, ChatSession*, Message*            │
│                                                                      │
│  * Sin consumidores en producción desde ISS-202.                     │
└──────────────────────────────────────────────────────────────────────┘
```

## Renderizado por ruta

| Modo | Rutas |
|---|---|
| Estático | `/`, `/login`, `/admin`, `/servicios`, `/servicios/pwa`, `/ejemplos/*` (los que no dependen de parámetros), `robots.txt`, `sitemap.xml` |
| SSG | `/servicios/[slug]` (12), `/ejemplos/[slug]` (5), `/ejemplos/blog/[postId]` (8) |
| Dinámico | `/admin/clientes`, `/admin/kanban`, `/api/admin/login`, `/api/analytics/track`, `/ejemplos/delivery/[itemId]` |

La home y las demos no consultan la base de datos en el render: los datos de los ejemplos viven en
`src/lib/*-data.tsx` y `src/lib/*-ejemplos.tsx`. La base se usa para analítica y para el panel.

## Flujo de analítica

1. `AppShell` genera un identificador de visitante en `localStorage` (`blado_visitor_id`).
2. En cada cambio de ruta hace `POST /api/analytics/track` con `page`, `title` y `sessionId`.
3. `src/app/api/analytics/track/route.ts` deriva país y ciudad de los headers de Vercel, y
   dispositivo, navegador y referrer del `User-Agent`.
4. Con Prisma hace upsert del `Visitor` e inserta un `PageView`.
5. Si `DATABASE_URL` no está configurada, el endpoint responde `{ ok: false }` sin romper la página.

## Autenticación de administración

```
POST /api/admin/login
  │
  ├── 1. Compara ADMIN_USER
  ├── 2. bcrypt.compare(password, hash)      hash desde ADMIN_PASS_HASH o ADMIN_PASS_HASH_B64
  ├── 3. jwt.sign({ username, role }, JWT_SECRET, { expiresIn: '24h' })
  └── 4. Cookie admin_token: httpOnly, sameSite=lax, secure en producción, 24 h
```

- `src/lib/auth.ts` concentra hash, verificación, firma y cookies.
- `JWT_SECRET` tiene un valor de desarrollo por defecto; en producción es obligatorio definirlo.
- El panel no usa sesiones de Supabase: usa el JWT propio en cookie.

## Proxy y sesión de Supabase

`src/proxy.ts` es el middleware de Next 16 (renombrado a `proxy`). Se ejecuta en casi todas las
rutas y delega en `src/lib/supabase/middleware.ts`, que refresca la sesión de Supabase leyendo y
reescribiendo cookies. Requiere `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

`src/lib/supabase/client.ts` y `server.ts` exponen clientes para componentes de cliente y servidor.

## Modelo de datos

| Modelo | Uso | Campos principales |
|---|---|---|
| `Visitor` | Visitante único | `id`, `createdAt`, `lastSeenAt`, `country`, `city`, `region`, `userAgent`, `device`, `browser`, `referrer` |
| `PageView` | Vista de página | `path`, `title`, `duration`, `visitorId`, `createdAt` |
| `ChatSession` | Legado del asistente retirado | `visitorId`, `createdAt` |
| `Message` | Legado del asistente retirado | `sessionId`, `role`, `content`, `createdAt` |

`ChatSession` y `Message` siguen en el esquema porque eliminarlos implica una migración con
pérdida de datos históricos. No tienen consumidores en producción desde ISS-202.

## Estructura de carpetas

```
src/
  app/                 Rutas y layouts (App Router)
    api/admin/login/   Autenticación
    api/analytics/     Tracking
    admin/             Panel protegido
    ejemplos/          Demos de negocio
    servicios/         Catálogo y pilares
  components/
    admin/             Sidebar y tablero kanban
    home/              Hero, Services, About, Skills, FAQ, Contact
    AppShell.tsx       Shell cliente con analítica y preferencias
    Navbar.tsx         Navegación principal
    Sidebar.tsx        Panel lateral
    WhatsAppStickyCTA.tsx  CTA fijo de contacto
  data/                Contenido estático (FAQ)
  lib/                 Clientes, datos y utilidades
  __tests__/           Tests de Jest
prisma/                Esquema y migraciones
public/                Assets estáticos
documentacion/         Workflow, arquitectura e issues
.agents/skills/        Skills del agente (Supabase, guías web)
```

## Dependencias clave

| Paquete | Versión | Para qué |
|---|---|---|
| `next` | 16.2.6 | Framework y App Router |
| `react` / `react-dom` | 19.2.4 | UI |
| `typescript` | 5 | Tipado estricto |
| `tailwindcss` | 4 | Estilos y design tokens |
| `prisma` / `@prisma/client` | 7.8.0 | ORM |
| `@prisma/adapter-pg` | 7.8.0 | Adaptador PostgreSQL con pool propio |
| `@supabase/ssr` / `@supabase/supabase-js` | 0.12.4 / 2.112.3 | Sesión Supabase en servidor y cliente |
| `bcryptjs` / `jsonwebtoken` | 3.0.3 / 9.0.3 | Autenticación del panel |
| `recharts` | 3.9.1 | Gráficos del tablero |
| `embla-carousel-react` | 8.6.0 | Carruseles |
| `@hello-pangea/dnd` | 18.0.1 | Tablero kanban |
| `jest` / `@testing-library/react` | 30 / 16 | Tests |

## Variables de entorno

```env
# PostgreSQL — conexión con pooler (Vercel/Serverless)
DATABASE_URL="postgresql://postgres.[REF]:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# PostgreSQL — conexión directa (solo migraciones)
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"

# Panel de administración
ADMIN_USER=admin
ADMIN_PASS_HASH_B64=<base64 del hash bcrypt>

# JWT del panel (obligatorio en producción)
JWT_SECRET=<secreto largo y aleatorio>

# Supabase SSR (proxy y clientes)
NEXT_PUBLIC_SUPABASE_URL=https://[REF].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
```

El pool de Prisma detecta `pgbouncer=true` y baja `max` a 1 para no agotar conexiones en entornos
serverless.

## Deuda técnica conocida

- Modelos `ChatSession` y `Message` sin consumidores (ISS-202).
- El `proxy` de Supabase corre en todas las rutas, incluidas las estáticas.
- El proyecto no ejecuta deploy a Vercel salvo pedido explícito; ISS-016 sigue abierta.
