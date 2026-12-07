# ISS-212: Fix de Rotación del Titular Hero en Móvil y Escritorio

## Resumen
Corregir el bloqueo del rotador `HeroHeadlineRotator` provocado por `onMouseEnter`/`onFocus` sobre el contenedor completo y por la anulación total ante `prefers-reduced-motion`, ajustando el ritmo de rotación a 3 segundos.

## Causa Raíz
1. `onMouseEnter` y `onFocus` en el `<div>` contenedor de ancho completo pausaban el intervalo al apoyar el puntero en la columna izquierda o tras un toque sintético en móvil sin `mouseleave`.
2. `canRotate = animationsEnabled && !prefersReduced` deshabilitaba por completo el cambio de frases y ocultaba el botón de pausa cuando el sistema reportaba `prefers-reduced-motion: reduce`.
3. El intervalo inicial de `3800 ms` + `280 ms` de fade demoraba más de 4 segundos en mostrar el primer cambio.

## Archivos a Modificar
- [MODIFY] `src/components/home/HeroHeadlineRotator.tsx`
- [MODIFY] `src/__tests__/components/HeroSection.test.tsx`
- [MODIFY] `documentacion/ISSUES.md`

## Tareas
- [x] Eliminar `interactionPaused` (`onMouseEnter`/`onMouseLeave`/`onFocus`/`onBlur`) dejando el control explícito mediante el botón `Pausar`/`Reanudar` (WCAG 2.2.2).
- [x] Mantener la rotación de las 4 frases cuando `prefers-reduced-motion: reduce` está activo, anulando únicamente el desplazamiento espacial `translateY` y la transición animada.
- [x] Ajustar `ROTATION_INTERVAL_MS` a `3000`.
- [x] Ampliar `HeroSection.test.tsx` para cubrir hover/focus y `prefers-reduced-motion: reduce`.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
