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
- [ ] Crear rama `feature/ISS-223-qa-visual-accesibilidad`.
- [ ] Ejecutar revisión visual en los cinco tamaños definidos.
- [ ] Probar navegación completa con teclado.
- [ ] Verificar contraste y `prefers-reduced-motion`.
- [ ] Buscar porcentajes o métricas inventadas en todo el sitio.
- [ ] Probar el flujo de menú, inicio de sesión, `/mi-panel` y cierre de sesión.
- [ ] Corregir los hallazgos encontrados.
- [ ] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
