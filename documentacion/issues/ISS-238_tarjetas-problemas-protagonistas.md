# ISS-238: Tarjetas de problemas protagonistas, sin buscador ni selector de tipo de negocio

## Resumen
Quitar la sección de búsqueda por texto y el selector de tipo de negocio del bloque de problemas frecuentes, y dejar únicamente las tarjetas de problemas, más visibles y más grandes, dentro del carrusel deslizable.

## Contexto y Motivación
- Feedback de Blado tras ISS-237:
  - El buscador "Contame tu caso en pocas palabras" y la pregunta "¿Qué tipo de negocio tenés?" no aportan: identificar si el usuario es emprendedor, tiene empresa o PyME no debe resolverse con un formulario de filtros.
  - Preferencia explícita: sacar esa sección y dejar solo las tarjetas con los problemas, más visibles y grandes.
- Se mantiene el carrusel deslizable con el dedo (ISS-237) y el detalle modal al tocar una tarjeta.

## Decisiones de Diseño
- **Sin búsqueda ni filtros:** se eliminan el campo de texto, el botón Limpiar, los chips de tipo de negocio, el conteo ("N casos en carrusel") y el estado vacío. Las tarjetas muestran siempre todos los casos de `CASE_ITEMS`.
- **Tarjetas protagonistas:** se amplía el tamaño de tarjeta a `clamp(280px, 82vw, 380px)` de ancho y `min-height` de `clamp(196px, 24vw, 230px)`, con padding de 24×22 px, borde `--border-strong`, título más grande y llamada "Ver solución" más legible. En móvil se asoma parte de la tarjeta siguiente como pista natural de deslizamiento.
- **Accesibilidad:** se conserva el botón "Pausar rotación" (WCAG 2.2.2 para contenido en movimiento automático), la región del carrusel con `aria-roledescription="carousel"`, el detalle con `dialog` nativo, el enlace contextual de WhatsApp dentro del detalle y la pista "Deslizá con el dedo" visible solo en `pointer: coarse`.
- **Copy:** se actualiza la descripción de la sección en home y `/problemas`, el título/descripción SEO de `/problemas` y el enlace del home de "Abrir buscador completo" a "Ver todos los problemas".
- **Datos:** se retira la exportación `CASE_PROFILES` y la interfaz `CaseProfile`, que quedan sin uso.

## Archivos a Modificar
- `src/components/home/CaseFinder.tsx` — quitar buscador, chips y filtrado; agrandar tarjetas.
- `src/app/globals.css` — eliminar estilos del campo de búsqueda; ampliar `.case-card-btn`.
- `src/components/home/ProblemsSection.tsx` — nuevo copy de la sección sin mención al buscador.
- `src/app/problemas/page.tsx` — metadata, hero y etiqueta de la sección.
- `src/data/case-finder-data.ts` — retirar `CaseProfile` y `CASE_PROFILES`.
- `src/__tests__/components/CaseFinder.test.tsx`, `HomeEditorialSections.test.tsx`, `HomeLayout.test.tsx`, `src/__tests__/app/NewPages.test.tsx` — actualizar expectativas y cubrir la ausencia de buscador/filtros.
- `documentacion/ISSUES.md` — registro.

## Tareas
- [x] Crear rama `feature/ISS-238-tarjetas-problemas-protagonistas`.
- [x] Consultar `modern-web-guidance` antes de codificar.
- [x] Quitar buscador, chips de tipo de negocio, conteo y estado vacío de `CaseFinder`.
- [x] Agrandar y dar más visibilidad a las tarjetas de problemas.
- [x] Actualizar copy de home y `/problemas`.
- [x] Actualizar tests y ampliar cobertura de la ausencia de buscador.
- [x] `npm run lint && npm test && npm run build`.
- [ ] Commit, PR, merge a `master` y `git pull`.
- [ ] Registrar aprendizaje en ECC Memory Vault.

## Restricciones
- No usar Playwright hasta que Blado lo indique (pedido explícito durante esta issue).
- Deploy a Vercel solo si Blado lo pide explícitamente.

## Quality Gate Determinista
`npm run lint && npm test && npm run build` en verde.
