# ISS-209: Comparador Interactivo de Datos en Vivo y Micro-Animaciones GPU

## Resumen
Crear una pieza visual protagonista que demuestre en vivo el valor de la Ciencia de Datos para PyMEs: un comparador interactivo por rubro (*Comercio local*, *Distribuidora*, *Servicios*) con gráfico SVG animado y transición fluida, acompañado de animaciones de entrada y scroll ligeras a 60 FPS.

## Contexto y Motivación
- El portfolio afirma que ayuda a tomar decisiones con datos, pero hoy no muestra ningún gráfico ni evidencia interactiva en la página principal.
- Un dueño de PyME no técnico entiende instantáneamente el valor si puede tocar su rubro y ver el cambio visual entre "decidir a ojo con planillas sueltas" y "decidir con 3 indicadores claros y tendencia proyectada".
- Debe funcionar velozmente en 9:16 vertical sin librerías pesadas en el bundle inicial de `/` (SVG puro + CSS transitions + `startViewTransition` opcional).

## Skills Obligatorios a Consultar Antes de Codificar
- `modern-web-guidance` (`motion`, `same-document-transitions`, `tabs`)
- `views-pro-style` (`.agents/skills/views-pro-style/SKILL.md` — `prefers-reduced-motion` y touch targets)

## Especificación Funcional y Visual
1. **Componente `src/components/home/DataDecisionPreview.tsx`:**
   - Selector táctil accesible (`role="tablist"`, botones `>= 44px`) con 3 casos reales argentinos:
     1. **Comercio local** (stock inmovilizado vs. rotación y margen real por categoría).
     2. **Distribuidora** (rutas y clientes inactivos vs. reposición anticipada).
     3. **Servicios / Oficios** (horas perdidas en planillas vs. seguimiento automático y agenda).
   - Toggle o comparativa clara **"Sin orden de datos" vs "Con BladoPC"**.
   - **Mini gráfico SVG animado:** barras comparativas o curva de tendencia que animan altura/trazo (`transform`/`stroke-dashoffset`) al cambiar de pestaña o entrar al viewport.
   - **Indicadores en `Geist Mono` tabular:** 3 cifras simples + 1 frase concreta de impacto de negocio.
   - Botón discreto hacia `/ejemplos/dashboard` (*"Ver tablero completo de ejemplo"*) para quienes quieran profundizar.
2. **Coreografía de Animaciones (`globals.css` + `RevealObserver.tsx`):**
   - Entrada escalonada sutil en el Hero (`transform`, `opacity`).
   - Barras/líneas de métricas y separadores editoriales que se dibujan suavemente al entrar en pantalla (`IntersectionObserver`).
   - Respeto total a `@media (prefers-reduced-motion: reduce)` y al toggle de animaciones de `AppContext`.

## Archivos a Modificar / Crear
- [NEW] `src/components/home/DataDecisionPreview.tsx`
- [MODIFY] `src/components/home/HeroSection.tsx` — integrar `DataDecisionPreview` en layout asimétrico (escritorio) / flujo vertical inmediato (9:16).
- [MODIFY] `src/app/globals.css` — keyframes compositor-only y estilos para tabs y gráfico SVG animado.
- [NEW] `src/__tests__/components/DataDecisionPreview.test.tsx` — validar cambio de rubro accesible y renderizado de métricas.

## Tareas
- [ ] Consultar `modern-web-guidance` (`motion`, `tabs`).
- [ ] Diseñar e implementar `DataDecisionPreview.tsx` con datos claros para no técnicos y SVG animado ligero.
- [ ] Integrar el comparador en `HeroSection.tsx` cuidando 9:16 (sin desbordes horizontales).
- [ ] Añadir micro-animaciones GPU y respetar `prefers-reduced-motion`.
- [ ] Crear tests unitarios en `DataDecisionPreview.test.tsx`.
- [ ] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
