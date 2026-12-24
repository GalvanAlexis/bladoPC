# ISS-237: Personalidad visual, WhatsApp verde y táctil en el buscador de casos

## Resumen
Rediseñar puntos de fricción detectados por Blado: logo circular de WhatsApp en verde con botón de texto eliminado, buscador y selección de tipo de negocio más cómodos, carrusel de casos deslizable con el dedo (sin flechas), y una versión de tema claro con dorado más visible y mayor uso del rojo.

## Contexto y Motivación
- Feedback posterior al deploy de ISS-236:
  - El logo de WhatsApp debe ser verde; hay que eliminar los botones grandes "Contame tu problema por WhatsApp" y conservar solo el logo circular flotante.
  - El buscador "Contame tu caso en pocas palabras" resulta incómodo.
  - La elección del tipo de negocio necesita mejorar.
  - El carrusel de tarjetas de problemas debe poder girarse con el dedo, sin flechas de navegación.
  - El tema claro "le falta algo": dorado más visible y mayor uso del rojo.
- Se solicita auditoría UI/UX con Playwright en viewport vertical 9:16 apto para móvil.

## Decisiones de Diseño
- **WhatsApp verde:** el botón circular flotante (`WhatsAppStickyCTA`) pasa a verde WhatsApp `#25d366` con ícono blanco (estándar de marca, contraste AA). Se eliminan todos los botones grandes `btn-whatsapp` del sitio (home, catálogo, problemas, FAQ, cómo trabajo, CTA final); se conservan enlaces contextuales pequeños dentro de diálogos y estados vacíos.
- **Buscador de casos:** campo de 52-56 px con `enterKeyHint="search"`, foco dorado y tipografía de 16 px (evita el zoom en iOS); botón de limpiar contextual.
- **Tipo de negocio:** chips `.catalog-filter-btn` con objetivo >= 44 px, marca de check `::before` en estado activo (no solo color, WCAG 1.4.1) y envolvente.
- **Carrusel táctil:** scroll horizontal nativo con `scroll-snap-type: x mandatory`, `overscroll-behavior-x: contain` y `touch-action: pan-x pan-y`; el primer `pointerdown` pausa la rotación (pasa a modo manual) para que el dedo pueda deslizar; sin flechas manuales; pista "Deslizá con el dedo" visible solo en `pointer: coarse`.
- **Tema claro con más personalidad:** `.btn-primary` pasa a rojo (`--red`) como acción de conversión; retícula dorada reforzada (`--grid-line` 0.09, `--grid-line-major` 0.18); acento y chips dorados. Verde de marca WhatsApp como tokens `--whatsapp`/`--whatsapp-hover` (`#25d366`/`#1ebe5b`) y `--wa-text` AA (`#0b7d39` claro, `#4ade80` oscuro) para los enlaces contextuales `.link-whatsapp`.

## Archivos a Modificar
- `src/components/WhatsAppStickyCTA.tsx` — verde con logo blanco.
- `src/app/globals.css` — tokens de tema claro (dorado visible, más rojo), estilos del buscador, chips y carrusel táctil.
- `src/components/home/CaseFinder.tsx` — buscador, chips de negocio y carrusel con swipe.
- `src/components/home/HeroSection.tsx`, `ContactSection.tsx`, `HomeLayout.tsx` — quitar botones grandes de WhatsApp.
- `src/components/servicios/ServiciosCatalogo.tsx`, `src/app/problemas/page.tsx`, `src/app/preguntas-frecuentes/page.tsx`, `src/app/como-trabajo/page.tsx`, `src/app/servicios/[slug]/page.tsx` — quitar botones grandes de WhatsApp.
- `src/__tests__/` — actualizar tests que referencien los botones eliminados y agregar verificación del logo verde.
- `documentacion/ISSUES.md` — registro.

## Tareas
- [x] Crear rama `feature/ISS-237-personalidad-tactil-whatsapp-verde`.
- [x] Consultar `modern-web-guidance` (gestos táctiles, formularios, color) antes de codificar.
- [x] Botón circular de WhatsApp verde con logo blanco.
- [x] Eliminar botones grandes de WhatsApp en todo el sitio.
- [x] Rediseñar buscador y chips de tipo de negocio en `CaseFinder`.
- [x] Carrusel de casos deslizable con el dedo y sin flechas.
- [x] Tema claro: dorado más visible y mayor uso del rojo.
- [x] Auditoría UI/UX con Playwright en 9:16 vertical móvil.
- [x] `npm run lint && npm test && npm run build`.
- [x] Commit, PR, merge a `master`, `git pull` y deploy a Vercel.
- [x] Registrar aprendizaje en ECC Memory Vault.

## Quality Gate Determinista
`npm run lint && npm test && npm run build` + auditoría Playwright 9:16 sin desbordes horizontales críticos.

## Notas
- Deploy a Vercel autorizado explícitamente por Blado al cierre de esta issue.
- Verificación visual final también a cargo de Blado con `npm run dev` o producción.
