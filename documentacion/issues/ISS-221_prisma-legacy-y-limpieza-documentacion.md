# ISS-221: Prisma Legacy y Limpieza de Documentación

## Resumen
Quitar los modelos `ChatSession` y `Message` de `prisma/schema.prisma`, revisar `prisma/migration_add_pageview.sql` con el skill `supabase`, eliminar de `documentacion/` todo lo que no corresponde al proyecto y actualizar la documentación vigente al stack y enfoque reales.

## Contexto y Motivación
- `ChatSession` y `Message` son restos del chat IA eliminado en ISS-202/207.
- El usuario confirmó la eliminación definitiva de archivos obsoletos de `documentacion/`.
- `README.md`, `arquitectura.md` e `ISSUES.md` mencionan JWT, bcrypt, Recharts, Embla, dnd y enlaces a issues que van a dejar de existir.

## Archivos a Eliminar
- [DELETE] `documentacion/clase-01-interactivo.html`
- [DELETE] `documentacion/clase-01-roles-referencia.html`
- [DELETE] `documentacion/pwa-ejemplos.md`
- [DELETE] `documentacion/webapp-interactiva.md`
- [DELETE] `documentacion/archived/**` (ISS-001–095)
- [DELETE] `documentacion/issues/ISS-096_sabor-academy-elearning.md`
- [DELETE] `documentacion/issues/ISS-180_auth-y-base-de-datos.md` a `ISS-197_perf-mobile-landing.spec.md` (issues legacy sueltos: 180, 181, 182, 184, 186, 187, 189, 190, 192, 193 x2, 194, 195, 196, 197).

## Archivos a Modificar
- [MODIFY] `prisma/schema.prisma` — quitar `ChatSession` y `Message`.
- [MODIFY] `prisma/migration_add_pageview.sql` — revisar si corresponde conservarla o ajustarla según el skill `supabase`.
- [MODIFY] `documentacion/README.md` — actualizar stack real y workflow sin referencias a JWT/bcrypt/Recharts/Embla/dnd.
- [MODIFY] `documentacion/arquitectura.md` — actualizar arquitectura al reenfoque y al panel `/mi-panel`.
- [MODIFY] `documentacion/ISSUES.md` — limpiar la tabla CLOSED de enlaces muertos y reflejar el historial vigente.
- [MODIFY] `Readme.md` — revisar y corregir si menciona dependencias o rutas retiradas.

## Tareas
- [x] Crear rama `feature/ISS-221-prisma-legacy-y-documentacion`.
- [x] Leer `.agents/skills/supabase/SKILL.md` antes de tocar el esquema.
- [x] Quitar `ChatSession` y `Message` de `prisma/schema.prisma` y regenerar el cliente.
- [x] Revisar `prisma/migration_add_pageview.sql` y decidir su destino con el skill (se conserva como referencia histórica endurecida con constraint idempotente y `ENABLE ROW LEVEL SECURITY` en `"Visitor"` y `"PageView"`).
- [x] Eliminar los archivos de documentación listados.
- [x] Actualizar `README.md`, `arquitectura.md`, `ISSUES.md` y `Readme.md`.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
