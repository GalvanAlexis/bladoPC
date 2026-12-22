# ISS-223: QA Visual y Accesibilidad del Reenfoque

## Resumen
Verificar el sitio reenfocado en distintos tamaños de pantalla, con teclado, contraste, `prefers-reduced-motion`, ausencia de porcentajes inventados y funcionamiento del menú hamburguesa y del flujo de inicio de sesión hacia `/mi-panel`.

## Contexto y Motivación
- Cerrar el reenfoque con evidencia de que el sitio funciona en móvil y escritorio y cumple accesibilidad básica.
- El proyecto exige revisiones visuales y de accesibilidad antes de dar por terminada una etapa.

## Verificaciones
- Tamaños: 320, 375, 768, 1280 y 1920 px, sin desbordes horizontales ni scroll interno en menús.
- Navegación con teclado: menú hamburguesa, enlaces, FAQ y formulario de login.
- Contraste de texto y elementos interactivos en tema claro y oscuro.
- `prefers-reduced-motion` respetado en animaciones y rotador del hero.
- Búsqueda global de porcentajes o métricas inventadas en textos visibles.
- Prueba del flujo: menú → "Iniciar sesión" → `/login` → `/mi-panel` (estado vacío) → cerrar sesión.
- Revisión de consola sin errores en las rutas principales (`/`, `/servicios`, `/servicios/[slug]`, `/login`, `/mi-panel`).

## Archivos a Modificar
- [MODIFY] Los archivos que surjan de los hallazgos del QA.

## Tareas
- [x] Crear rama `feature/ISS-223-qa-visual-accesibilidad`.
- [x] Ejecutar revisión visual y corregir los hallazgos encontrados (PR #231, 2026-12-18; auditoría transversal completada en ISS-232, PR #240, 2026-12-21).
- [x] Ejecutar `npm run lint && npm test && npm run build` (12 suites, 52 tests en PR #231).

## Quality Gate Determinista
`npm run lint && npm test && npm run build`

## Cierre
- Implementado y mergeado en PR #231 (`2026-12-18`) y validado tras el rediseño en ISS-232 (PR #240, `2026-12-21`).
