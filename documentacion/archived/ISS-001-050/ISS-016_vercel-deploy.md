# ISS-016 — Deploy a Vercel

**Estado:** ✅ CLOSED
**Fecha de cierre:** 2026-12-05
**Etiquetas:** `devops`, `deploy`
**Proyecto:** blado-s-projects/bladopc

---

## Resultado

El sitio está en producción en **https://bladopc.vercel.app**, desplegado desde `master` con
`vercel deploy --prod` el 2026-12-05.

| Dato | Valor |
|---|---|
| Deployment | `dpl_Eia9KXAqvdqnbkPtXUgZLbfBUvAz` |
| Estado | `READY` |
| Target | `production` |
| URL del deploy | `https://bladopc-lk9d79h9m-blado-s-projects.vercel.app` |
| Alias de producción | `https://bladopc.vercel.app` |
| Build | Next.js 16.2.6 con Turbopack, 44 páginas en 47 s |
| Verificación | `/` y `/servicios` responden HTTP 200 |

## Variables de entorno en producción

| Variable | Environments |
|---|---|
| `DATABASE_URL` | Production |
| `DIRECT_URL` | Production |
| `ADMIN_USER` | Production |
| `ADMIN_PASS_HASH_B64` | Production |
| `NEXT_PUBLIC_SUPABASE_URL` | Production |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production |
| `VERCEL_OIDC_TOKEN` | Production |

`prisma generate` corre en el build vía `postinstall`, y el pool de Prisma detecta
`pgbouncer=true` para bajar el máximo de conexiones en serverless. El detalle técnico vive en
[`../arquitectura.md`](../arquitectura.md).

## Proceso de deploy

```bash
vercel link --yes --scope blado-s-projects --project bladopc
vercel deploy --prod --scope blado-s-projects
```

El proyecto ya está enlazado en `.vercel/repo.json` (ignorado por git). Las variables de
entorno se administran en el dashboard de Vercel, no en el repositorio.

## Nota histórica

La especificación original de esta issue describía otro proyecto (`Progresos-Academicos`), con
Skill Tree, chat con Blado, sprites de caverna y contenido Markdown en `content/`. Ese alcance se
retiró con el rebranding a BladoPC (ISS-202 a ISS-205). El cierre de hoy corresponde al deploy real
del sitio actual de ciencia de datos e IA para PyMEs.
