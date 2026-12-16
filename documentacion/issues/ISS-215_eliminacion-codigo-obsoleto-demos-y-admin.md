# ISS-215: Eliminación Definitiva de Código Obsoleto, Demos y Panel Admin Ficticio

## Resumen
Eliminar definitivamente del repositorio los 9 demos de negocios ficticios, el comparador con métricas inventadas, el panel `/admin` ficticio con su login JWT, los componentes y hooks sin uso y todas sus referencias, dejando el sitio compilando y los tests verdes.

## Contexto y Motivación
- El usuario confirmó que lo obsoleto no se guarda: se borra definitivamente, sin carpeta `REVISAR/`.
- Los demos de `/ejemplos/*` (61 archivos, ~461 KB) presentan negocios ficticios y desenfocan el perfil de Ciencia de Datos e IA.
- `DataDecisionPreview` muestra porcentajes inventados ("+18 %", "-32 %", "-5 h/sem", "+24 %").
- `/admin` muestra datos falsos ("42 clientes", "+12 %", "18 tareas activas", "$1,240") y usa un login JWT paralelo que no se va a mantener.
- El login de `/login` (Supabase) debe pasar a apuntar a `/mi-panel`, que se construye en ISS-220.

## Archivos a Eliminar
- [DELETE] `src/app/ejemplos/**` — 9 demos ficticios (61 archivos).
- [DELETE] `src/app/servicios/pwa/page.tsx` — redirect a `/ejemplos/pwa`.
- [DELETE] `src/app/admin/**` — `layout.tsx`, `page.tsx`, `clientes/page.tsx`, `kanban/page.tsx`.
- [DELETE] `src/app/api/admin/login/route.ts` — login JWT admin.
- [DELETE] `src/components/admin/**` — `AdminSidebar.tsx`, `clientes/ClientsTable.tsx`, `kanban/KanbanBoard.tsx`, `kanban/KanbanCard.tsx`, `kanban/KanbanColumn.tsx`.
- [DELETE] `src/components/home/DataDecisionPreview.tsx` y `src/__tests__/components/DataDecisionPreview.test.tsx`.
- [DELETE] `src/components/home/ReadingProgress.tsx` — sin uso.
- [DELETE] `src/components/home/hooks/useMousePosition.ts` y `src/components/home/hooks/useAdmin.ts` — sin uso tras retirar admin.
- [DELETE] `src/lib/dashboard-data.ts`, `src/lib/automations-data.tsx`, `src/lib/pwa-ejemplos.tsx`, `src/lib/webapp-ejemplos.tsx` — datos de demos.
- [DELETE] `src/lib/auth.ts`, `src/lib/actions/clients.ts`, `src/lib/actions/kanban.ts` — auth y server actions del admin ficticio.

## Archivos a Modificar
- [MODIFY] `src/app/sitemap.ts` — quitar las 7 URLs `/ejemplos/*`.
- [MODIFY] `src/lib/services.tsx` — quitar `ejemploSlug`, `ejemploUrl` y los `examples[].benefit` inventados; ajustar `getCatalogPages()` y tipos si quedan referencias.
- [MODIFY] `src/components/servicios/ServiciosCatalogo.tsx` — la tarjeta enlaza siempre a `/servicios/${svc.id}` con etiqueta "Ver detalle"; quitar la rama de `ejemploUrl` y el texto "Ver ejemplo".
- [MODIFY] `src/app/servicios/[slug]/page.tsx` — quitar el bloque "Ejemplo real".
- [MODIFY] `src/components/home/HeroSection.tsx` — quitar import y render de `DataDecisionPreview`.
- [MODIFY] `src/components/home/HomeLayout.tsx` — quitar imports/render de componentes eliminados.
- [MODIFY] `src/lib/supabase/middleware.ts` — quitar la protección de `/admin`; el redireccionamiento de usuario autenticado desde `/login` pasa a `/mi-panel`.
- [MODIFY] `src/app/login/page.tsx` — cambiar título "Panel de Administración" por "Iniciar sesión" y redirigir a `/mi-panel` tras autenticar.
- [MODIFY] `src/__tests__/components/HomeEditorialSections.test.tsx` — quitar aserciones sobre `DataDecisionPreview`.
- [MODIFY] `src/__tests__/components/HeroSection.test.tsx` — actualizar aserciones afectadas por la retirada del comparador.
- [MODIFY] `src/__tests__/components/Sidebar.test.tsx` — mantener los tests coherentes con la sección de acceso (el texto final "Iniciar sesión" se define en ISS-219).

## Tareas
- [ ] Crear rama `feature/ISS-215-eliminacion-obsoletos`.
- [ ] Verificar con búsqueda global que no queden imports a los archivos eliminados.
- [ ] Borrar los archivos y carpetas listados en "Archivos a Eliminar".
- [ ] Limpiar `sitemap.ts`, `services.tsx`, `ServiciosCatalogo.tsx` y `servicios/[slug]/page.tsx`.
- [ ] Limpiar `HeroSection.tsx` y `HomeLayout.tsx` de referencias a componentes retirados.
- [ ] Actualizar `middleware.ts` y `login/page.tsx` para redirigir a `/mi-panel`.
- [ ] Actualizar tests afectados.
- [ ] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
