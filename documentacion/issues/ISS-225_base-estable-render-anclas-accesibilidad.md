# ISS-225: Base estable de render, anclas y accesibilidad del home

## Resumen
Eliminar el contenido invisible o tardío del home y garantizar que las secciones se rendericen completas, las anclas lleguen a destino y los enlaces cumplan el área táctil mínima.

## Contexto y Motivación
- El home usa `next/dynamic` y `Suspense` para cuatro secciones que son Server Components; el HTML inicial llega incompleto y las secciones aparecen después.
- `RevealObserver` corre una sola vez al montar y no observa secciones que se montan más tarde. Además `.reveal` oculta el contenido desde CSS (`opacity: 0`) aunque JavaScript no cargue o falle.
- `.section-lazy` aplica `content-visibility: auto` con `contain-intrinsic-size: 0 520px`: desvía las anclas, provoca saltos de altura y vacía regiones del árbol de accesibilidad.
- El enlace "GitHub" del footer mide 44×18 px, por debajo del objetivo táctil de 44×44 px.
- Se detectó un aviso de hidratación en `ProblemsSection` que debe verificarse en una carga limpia tras estabilizar el render.

## Alcance
- Render completo del home desde el servidor, sin `next/dynamic` ni `Suspense` en `HomeLayout` (las secciones son Server Components y Next ya las divide por ruta).
- Sistema de reveal progresivo: contenido visible por defecto, ocultamiento solo cuando hay JavaScript, `IntersectionObserver` y movimiento permitido; observación de nodos agregados después del montaje.
- Eliminación de `.section-lazy` y de `content-visibility` en las secciones del home.
- Área táctil de 44×44 px para el enlace "GitHub" del footer.
- Tests de regresión para el observer, el render completo y las secciones sin `content-visibility`.

## Fuera de Alcance
- Cambios de copy, marca "Blado", estética blanca cuadriculada, buscador de casos y páginas nuevas (ISS-226 en adelante).
- Navegación por rutas, `<dialog>` y `aria-current` (ISS-230).
- Corrección de textos de `AppShell`, `WhatsAppStickyCTA` o `/login` (ISS-232).

## Archivos a Modificar / Crear
- [MODIFY] `src/components/home/RevealObserver.tsx` - observación de nodos existentes y futuros, con fallback sin `IntersectionObserver`.
- [MODIFY] `src/components/home/HomeLayout.tsx` - imports estáticos de secciones, footer con enlace GitHub de 44×44 px.
- [MODIFY] `src/components/home/ProblemsSection.tsx` - quitar `section-lazy`.
- [MODIFY] `src/components/home/ServicesSection.tsx` - quitar `section-lazy`.
- [MODIFY] `src/components/home/ProcessSection.tsx` - quitar `section-lazy`.
- [MODIFY] `src/components/home/AboutSection.tsx` - quitar `section-lazy`.
- [MODIFY] `src/components/home/FAQSection.tsx` - quitar `section-lazy`.
- [MODIFY] `src/components/home/ContactSection.tsx` - quitar `section-lazy`.
- [MODIFY] `src/app/globals.css` - reveal progresivo y eliminación de `.section-lazy`.
- [MODIFY] `src/app/layout.tsx` - script de arranque que habilita el reveal solo si corresponde.
- [CREATE] `src/__tests__/components/RevealObserver.test.tsx` - observer y fallback.
- [CREATE] `src/__tests__/components/HomeLayout.test.tsx` - render completo, secciones sin `section-lazy` y footer accesible.
- [MODIFY] `documentacion/ISSUES.md` - registrar ISS-225.

## Decisiones Técnicas
- `modern-web-guidance` (motion, scroll-entry-exit-effects, defer-rendering-heavy-content): animar solo `opacity` y `transform`, respetar `prefers-reduced-motion` y no depender de JavaScript para mostrar contenido.
- El script inline del layout agrega `reveal-enabled` a `<html>` únicamente si existe `IntersectionObserver` y no está activo `prefers-reduced-motion`. El CSS oculta `.reveal` solo bajo `.reveal-enabled`; sin JavaScript o con movimiento reducido todo queda visible.
- `RevealObserver` usa `IntersectionObserver` + `MutationObserver`; si `IntersectionObserver` no existe, marca todo como visible.
- Las secciones del home se importan de forma estática: son Server Components y el documento de Next 16 indica que el code splitting automático ya aplica a Server Components y que `next/dynamic` está pensado para Client Components.
- Las anclas se resuelven con `scroll-padding-top` existente al eliminar `content-visibility`.

## Tareas
- [x] Crear rama `fix/ISS-225-base-render-anclas`.
- [x] Implementar el reveal progresivo y el observer de nodos dinámicos.
- [x] Pasar `HomeLayout` a imports estáticos y quitar `section-lazy` de las seis secciones.
- [x] Ajustar el enlace GitHub del footer a 44×44 px.
- [x] Agregar tests de `RevealObserver` y `HomeLayout`.
- [x] Verificar en navegador móvil (390×844) que no haya contenido invisible, errores de consola ni desvío de anclas.
- [x] Ejecutar `npm run lint && npm test && npm run build` (lint OK, 57 tests OK, build OK).

## Quality Gate Determinista
`npm run lint && npm test && npm run build`

## Verificación
- Navegador móvil emulado 390×844, sin movimiento reducido: 43 elementos `.reveal`/`.reveal-fade`, todos pasan a `in-view` al recorrer la página; 0 ocultos.
- Con `prefers-reduced-motion: reduce`: no se agrega `reveal-enabled` y todo el contenido queda visible.
- Sin `reveal-enabled` (sin JavaScript o fallo del observer): 0 elementos ocultos.
- Anclas `#problemas`, `#servicios`, `#como-trabajo`, `#about`, `#faq` y `#contacto` quedan a 72–78 px del borde superior.
- Enlace GitHub del footer: 59,8×44 px.
- Consola limpia en carga inicial: sin warnings de hidratación ni errores.

## Notas
- No se hace deploy a Vercel en esta tarea.
- Los IDs de las secciones del home se conservan para enlaces existentes.
