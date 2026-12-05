# ISS-207: Limpieza legacy — framer-motion, markdown y artefactos

## Resumen
Consolidar en un PR el pase de limpieza pendiente: purga total de `framer-motion`, eliminación
de `src/lib/markdown.ts` y componentes muertos, corrección de imports y configuración, y
versionado de `src/lib/supabase/` para que el repositorio compile desde un clon limpio.

## Contexto y Motivación
- ISS-193, ISS-194 e ISS-195 migraron las animaciones a view transitions nativas y purgaron
  `framer-motion` de las landing, pero quedaron restos sin commitear en el working tree.
- `src/proxy.ts` importa `@/lib/supabase/middleware`; la regla `supabase/` del `.gitignore`
  ignoraba también `src/lib/supabase/`, que nunca se versionó. Un clon limpio no compila.
- `src/lib/markdown.ts` quedó sin consumidores tras eliminar el chat en ISS-202.

## Archivos a Modificar / Crear
- [MODIFY] `eslint.config.mjs` — `@next/next/no-img-element` desactivado solo en `src/app/ejemplos/**`.
- [MODIFY] `next.config.ts` — `@next/bundle-analyzer` importado como ESM.
- [MODIFY] Componentes de `/ejemplos` (contable, dashboard, delivery, elearning, landing) —
  eliminar constantes sin uso y migrar `<a>` internos a `Link` de Next.
- [DELETE] `src/app/ejemplos/landing/components/CursorGlow.tsx`
- [DELETE] `src/app/ejemplos/landing/components/ScrollBackground.tsx`
- [DELETE] `src/lib/markdown.ts` y `src/__tests__/lib/markdown.test.ts`
- [MODIFY] `.gitignore` — `supabase/` pasa a `/supabase/`; `odd/` excluido del repo.
- [NEW] `src/lib/supabase/client.ts`, `server.ts`, `middleware.ts` — ya existían en disco, se versionan.
- [MOVE] `ISS-096.spec.md` → `documentacion/issues/`.

## Tareas
- [x] Purgar restos de `framer-motion` y componentes muertos.
- [x] Eliminar `markdown.ts` y su test.
- [x] Corregir configuración de lint y build.
- [x] Versionar `src/lib/supabase/` y corregir `.gitignore`.
- [x] Mover `ISS-096.spec.md` a `documentacion/issues/`.
- [x] `npm run lint && npm test && npm run build` en verde.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
