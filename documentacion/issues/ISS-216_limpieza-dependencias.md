# ISS-216: Limpieza de Dependencias sin Uso

## Resumen
Quitar de `package.json` y del lockfile las dependencias que quedaron sin uso tras ISS-215: `recharts`, `embla-carousel-react`, `@hello-pangea/dnd`, `bcryptjs`, `jsonwebtoken`, `@types/bcryptjs`, `@types/jsonwebtoken`, `@supabase/supabase-js` (previa verificación con `npm ls`) y `react-is` si no es requerida por otra dependencia.

## Contexto y Motivación
- `recharts` solo se usaba en `src/app/ejemplos/dashboard/page.tsx`.
- `embla-carousel-react` solo se usaba en `src/app/ejemplos/landing/components/Galeria.tsx`.
- `@hello-pangea/dnd` solo se usaba en los componentes del kanban admin.
- `bcryptjs` y `jsonwebtoken` solo se usaban en `src/lib/auth.ts` (eliminado en ISS-215).
- `@supabase/supabase-js` no se importa directamente en el código (se usa `@supabase/ssr`); verificar antes de quitar si `@supabase/ssr` lo declara como peer.
- Se mantienen Prisma, `@prisma/client`, `@prisma/adapter-pg` y `pg` porque los usa la analítica de visitas.

## Archivos a Modificar
- [MODIFY] `package.json` — quitar dependencias sin uso.
- [MODIFY] `package-lock.json` — actualizar con `npm uninstall`.

## Decisiones
- `@supabase/supabase-js` se conserva: `@supabase/ssr` lo declara como peer dependency (`^2.111.0`) y el cliente lo necesita para funcionar.
- `react-is` se quita: solo era peer de `recharts`; `@testing-library/dom` y `eslint-config-next` traen sus propias versiones transitivas.

## Tareas
- [x] Crear rama `feature/ISS-216-limpieza-dependencias`.
- [x] Verificar usos residuales con búsqueda global y `npm ls recharts embla-carousel-react @hello-pangea/dnd bcryptjs jsonwebtoken @supabase/supabase-js react-is`.
- [x] Quitar las dependencias confirmadas sin uso con `npm uninstall`.
- [x] Confirmar que `@supabase/supabase-js` no es requerida como peer por `@supabase/ssr`; si lo fuera, documentar la decisión de conservarla o no.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
