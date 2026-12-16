# ISS-220: Dashboard Personal Vacío (`/mi-panel`)

## Resumen
Crear la ruta protegida `/mi-panel` con un estado vacío honesto para usuarios autenticados por Supabase, con mensaje de panel en construcción, botón de cerrar sesión y redirección de `/login` hacia esta ruta.

## Contexto y Motivación
- El usuario pidió que "Iniciar sesión" lleve a un dashboard personal vacío por ahora.
- Se reutiliza el login Supabase de `/login` (skill `supabase` obligatorio para tocar auth).
- No se deben mostrar métricas ni datos ficticios: solo un estado vacío claro y útil.

## Contenido del Estado Vacío
- Saludo con el correo o nombre del usuario autenticado.
- Explicación de que el panel personal está en construcción y qué va a mostrar más adelante (mis datos, mis tableros, mis solicitudes).
- Botón "Cerrar sesión".
- Enlaces para volver a las soluciones (`/servicios`) o escribir por WhatsApp.

## Archivos a Crear / Modificar
- [CREATE] `src/app/mi-panel/page.tsx` — página server que verifica sesión con `@/lib/supabase/server` y redirige a `/login` si no hay usuario; renderiza el estado vacío.
- [CREATE] `src/components/mi-panel/MiPanelEmptyState.tsx` — estado vacío honesto con saludo, próximas secciones y acciones.
- [CREATE] `src/components/mi-panel/LogoutButton.tsx` — cliente que ejecuta `supabase.auth.signOut()` y redirige al inicio.
- [MODIFY] `src/lib/supabase/middleware.ts` — proteger `/mi-panel` y redirigir a `/login` sin sesión; mantener redirección de usuario autenticado desde `/login` hacia `/mi-panel`.
- [MODIFY] `src/app/login/page.tsx` — confirmar redirección a `/mi-panel` (ya preparada en ISS-215) y asociar etiquetas `htmlFor`/`id` accesibles en el formulario.
- [CREATE] `src/__tests__/components/MiPanelEmptyState.test.tsx` — test de render del estado vacío y cierre de sesión.

## Tareas
- [x] Crear rama `feature/ISS-220-dashboard-personal-vacio`.
- [x] Leer `.agents/skills/supabase/SKILL.md` antes de implementar.
- [x] Consultar `modern-web-guidance` para el estado vacío y accesibilidad.
- [x] Crear `src/app/mi-panel/page.tsx` con verificación de sesión y estado vacío honesto.
- [x] Crear `LogoutButton.tsx` con cierre de sesión.
- [x] Ajustar middleware para `/mi-panel`.
- [x] Crear tests del estado vacío.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
