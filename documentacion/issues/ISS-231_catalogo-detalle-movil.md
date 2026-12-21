# ISS-231: Catálogo y detalle de servicio orientados a móvil

## Resumen
Migrar `/servicios` y `/servicios/[slug]` al shell compartido (`PageShell`), acortar el catálogo en móvil con tarjetas compactas y filtros por categoría, y sumar breadcrumbs, servicios relacionados y CTA reutilizable en el detalle.

## Contexto y Motivación
- En móvil 390×844 el catálogo mide cerca de 9 892 px de alto: 19 tarjetas grandes, cada una con enlace de detalle y botón de WhatsApp propio.
- `/servicios` y `/servicios/[slug]` usan `AppShell` + `Navbar` + `Sidebar` + `<main>` directo: no tienen skip link, footer ni CTA fijo de WhatsApp.
- Las utilidades `py-20` y `py-24 sm:py-28` aplicadas junto a `.section-container` computan `0px`: la regla `.section-container { padding: 0 clamp(...) }` no está en una capa y pisa a las utilidades de Tailwind v4. El contenido arranca debajo del header fijo de 65 px.
- El detalle no tiene breadcrumbs semánticos ni servicios relacionados, y su cierre no reutiliza `PageCTA`.
- El 99,9 % de las visitas es móvil: el catálogo debe ser corto, filtrable y con una única acción clara por tarjeta.

## Alcance
- `src/app/servicios/page.tsx`: usar `PageShell` y dejar el catálogo dentro del shell compartido; agregar canonical `/servicios`.
- `src/components/servicios/ServiciosCatalogo.tsx`:
  - Convertir en componente cliente con filtros por categoría (`Todas`, `Soluciones`, `Sistemas web`) usando `role="group"`, botones nativos con `aria-pressed`, `min-h-11` y conteo en región `aria-live="polite"`.
  - Reutilizar `PageHero` con CTA de WhatsApp y enlace secundario a `/problemas`; reutilizar `PageCTA` para el cierre.
  - Tarjetas compactas de un solo destino: `<article>` con un único `<Link>` que cubre toda la tarjeta, badge de complejidad, descripción limitada a dos líneas y sin botón de WhatsApp por tarjeta.
  - Quitar el padding vertical defectuoso y usar `.section-padding-compact`.
- `src/app/servicios/[slug]/page.tsx`:
  - Migrar a `PageShell` y reemplazar `py-24 sm:py-28` por `.section-padding-compact`.
  - Sumar breadcrumbs semánticos (`Inicio` → `Servicios` → servicio actual con `aria-current="page"`).
  - Mantener problema, qué incluye, cómo se mide, para quién es y qué necesita; compactar espaciados en móvil.
  - Sumar sección de servicios relacionados y cerrar con `PageCTA`.
- `src/components/Breadcrumbs.tsx` (nuevo): `<nav aria-label="Breadcrumbs">` con `<ol>`, enlaces nativos y separadores decorativos por CSS.
- `src/app/globals.css`: estilos `.breadcrumb` (flex, separador `/` generado por CSS con texto alternativo vacío, foco visible y áreas táctiles de 44 px).
- `src/lib/services.tsx`: helper `getRelatedServices(slug, limit)` que devuelve servicios de la misma categoría ordenados por cercanía.
- Tests: actualizar `ServiciosCatalogo.test.tsx` y `services.test.ts`; agregar test de la página de detalle.

## Fuera de Alcance
- QA transversal de textos y accesibilidad de todo el sitio (ISS-232).
- Tracking de eventos de interacción (ISS-233).
- Cambios en el contenido de las soluciones S1–S8 y sistemas web.

## Archivos a Modificar / Crear
- `src/app/servicios/page.tsx`
- `src/app/servicios/[slug]/page.tsx`
- `src/components/servicios/ServiciosCatalogo.tsx`
- `src/components/Breadcrumbs.tsx` (nuevo)
- `src/app/globals.css`
- `src/lib/services.tsx`
- `src/__tests__/components/ServiciosCatalogo.test.tsx`
- `src/__tests__/lib/services.test.ts`
- `src/__tests__/app/ServicioDetalle.test.tsx` (nuevo)
- `documentacion/ISSUES.md`

## Decisiones Técnicas
- Guías `modern-web-guidance` consultadas: `breadcrumbs`, `card` y `search-hidden-content`.
  - Tarjeta de un solo destino: un único enlace nativo que envuelve el `<article>` sin otros controles dentro.
  - Breadcrumbs: `<nav aria-label="Breadcrumbs">` con `<ol>`, último ítem como enlace con `aria-current="page"` y separador decorativo por CSS (`content: "/" / ""`).
- Los filtros replican el patrón de `CaseFinder`: botones nativos con `aria-pressed`, estado activo con `var(--accent)` y conteo en `aria-live="polite"`.
- No se usa `order` de CSS que contradiga el orden del DOM; las categorías se renderizan en el orden de `CATEGORIAS`.
- `PageCTA` usa un `id` propio (`servicios-cta`, `servicio-cta`) para no interferir con el ancla `#contacto` del home.
- Los servicios relacionados se ordenan por cercanía de `order` dentro de la misma categoría, con desempate por `order` ascendente.

## Tareas
- [x] Crear rama `feature/ISS-231-catalogo-detalle-movil`.
- [x] Consultar `modern-web-guidance` y aplicar las guías.
- [x] Agregar `getRelatedServices` y sus tests.
- [x] Crear `Breadcrumbs` y estilos `.breadcrumb`.
- [x] Rediseñar `ServiciosCatalogo` y migrar `/servicios` a `PageShell`.
- [x] Migrar `/servicios/[slug]` a `PageShell`, breadcrumbs, relacionados y `PageCTA`.
- [x] Actualizar y agregar tests.
- [x] Verificar en móvil 390×844 (alto total, sin desborde horizontal, áreas táctiles) y escritorio 1280×800.
- [x] Ejecutar `npx tsc --noEmit && npm run lint && npm test && npm run build`.

## Verificación
- Gate local: `npx tsc --noEmit` OK, `npm run lint` OK, `npm test` 18 suites / 94 tests OK, `npm run build` OK (todas las rutas estáticas y 19 slugs SSG).
- Móvil 390×844 (`/servicios`): alto total 5 819 px (antes 9 892 px), `scrollWidth` 390, primera tarjeta 201 px (antes 459 px), 19 `article` con un único enlace cada uno, filtros `Todas (19)` / `Soluciones (8)` / `Sistemas web (11)` con `aria-pressed` y 44 px de alto, región `aria-live` "Mostrando 19 de 19 servicios", skip link, footer y sticky CTA presentes, `main#main-content` con `paddingTop: 64px` y `paddingBottom: 84px`, `h1` en `top: 148` (debajo del header de 65 px).
- Filtro interactivo: al pulsar `Soluciones (8)` quedan 8 tarjetas, se oculta la categoría de sistemas web, el conteo pasa a "Mostrando 8 de 19 servicios" y el alto baja a 3 618 px; sin desborde horizontal.
- Móvil 390×844 (`/servicios/dashboard`): alto total 2 504 px, `scrollWidth` 390, breadcrumbs `Inicio` / `Servicios` / `Tablero de rentabilidad y ventas` con `aria-current="page"` y enlaces de 44 px, secciones Problema / Qué incluye / Cómo se mide / Para quién es / Qué necesito / También te puede servir (3 relacionados) / CTA, `h1` en `top: 225`, sticky CTA y footer presentes, sin desborde horizontal.
- Escritorio 1280×800: `/servicios` con 3 columnas, alto 3 190 px, `scrollWidth` 1 275; `/servicios/dashboard` con relacionados en 3 columnas, alto 1 749 px, `h1` en `top: 188`.
- Capturas: `iss231-catalogo-despues.png`, `iss231-detalle-despues.png`, `iss231-catalogo-escritorio.png`, `iss231-detalle-escritorio.png`.
- Sin deploy a Vercel.

## Quality Gate Determinista
`npx tsc --noEmit && npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel.
- Al cerrar, actualizar `documentacion/ISSUES.md` y guardar memoria en ECC Memory Vault.
