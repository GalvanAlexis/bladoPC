# ISS-229: Home corto con teasers hacia páginas propias

## Resumen
Reducir el home a un hub breve y móvil-first: hero, buscador "Contame tu caso", tarjetas teaser hacia las páginas propias y un cierre de contacto, conservando las anclas `#hero`, `#problemas` y `#contacto`.

## Contexto y Motivación
- El home actual mide cerca de 11 970 px en móvil (390×844): repite el contenido completo de las páginas creadas en ISS-227.
- El plan aprobado propone un home de 3 a 4 pantallas con secciones que redirigen a páginas propias.
- El 99,9 % de las visitas es móvil: el recorrido debe ser corto, claro y con botones reales.

## Alcance
- `HomeLayout`: dejar solo `HeroSection`, `ProblemsSection` (buscador), `HomeTeasers` (nuevo), `PageCTA` de cierre con `id="contacto"` y `SiteFooter`.
- `HeroSection`: cambiar el CTA secundario para que apunte a `/servicios` (ya no existe `#servicios` en el home).
- `ProblemsSection`: usar `<CaseFinder previewCount={3} />` para mostrar 3 casos sugeridos en el home y conservar todos los resultados al buscar o filtrar.
- `CaseFinder`: prop opcional `previewCount`; botón "Ver los 14 casos" y enlace a `/problemas` para el listado completo.
- `PageCTA`: agregar `id` al `<section>` y variante `compact` para que `#contacto` siga siendo un ancla real (la usa `WhatsAppStickyCTA` y el menú).
- Crear `src/data/home-teasers.ts` y `src/components/home/HomeTeasers.tsx` con tarjetas a `/servicios`, `/problemas`, `/como-trabajo`, `/sobre-mi`, `/preguntas-frecuentes` y `/tecnologias`; el contacto queda cubierto por el CTA de cierre.
- Agregar `.section-padding-compact` en `globals.css` para reducir el alto del home sin tocar las subpáginas.
- Retirar del home `ServicesSection`, `ProcessSection`, `AboutSection`, `FAQSection` y `ContactSection`; su contenido sigue en las subpáginas. Eliminar `ServicesSection.tsx` y `ProcessSection.tsx` por quedar sin uso.
- `Navbar`: reemplazar anclas inexistentes (`/#servicios`, `/#about`, `/#faq`) por rutas reales (`/servicios`, `/sobre-mi`, `/preguntas-frecuentes`).
- `Sidebar`: dejar en "En esta página" solo `#hero`, `#problemas` y `#contacto`; pasar el resto a rutas propias en "Explorar".
- Actualizar `HomeLayout.test.tsx`, `HomeEditorialSections.test.tsx`, `HeroSection.test.tsx`, `CaseFinder.test.tsx` y `Navbar.test.tsx`; agregar pruebas de `HomeTeasers`.

## Fuera de Alcance
- Menú móvil en `<dialog>` nativo y reestructuración completa de navegación (ISS-230).
- Catálogo y detalle de servicio (ISS-231), QA transversal de textos (ISS-232) y tracking (ISS-233).

## Archivos a Modificar / Crear
- `src/components/home/HomeLayout.tsx`
- `src/components/home/HomeTeasers.tsx` (nuevo)
- `src/data/home-teasers.ts` (nuevo)
- `src/components/home/HeroSection.tsx`
- `src/components/home/ProblemsSection.tsx`
- `src/components/home/CaseFinder.tsx`
- `src/components/PageCTA.tsx`
- `src/components/Navbar.tsx`
- `src/components/Sidebar.tsx`
- `src/components/home/ServicesSection.tsx` (eliminar, sin uso)
- `src/components/home/ProcessSection.tsx` (eliminar, sin uso)
- `src/__tests__/components/HomeLayout.test.tsx`
- `src/__tests__/components/HomeEditorialSections.test.tsx`
- `src/__tests__/components/HeroSection.test.tsx`
- `src/__tests__/components/CaseFinder.test.tsx`
- `src/__tests__/components/Navbar.test.tsx`
- `src/__tests__/components/Sidebar.test.tsx`
- `documentacion/ISSUES.md` — registro del cierre.

## Decisiones Técnicas
- Consultar `modern-web-guidance` antes de escribir el frontend (tarjetas enlazables, foco visible, áreas táctiles de 44 px y una sola `h1`).
- Los teasers son `<Link>` nativos de Next.js dentro de tarjetas con título, descripción y llamada a la acción; sin librerías nuevas.
- El home no repite el acordeón de FAQ ni los pasos completos: las tarjetas llevan a las páginas propias.
- Se conserva el buscador en el home como interacción principal; `previewCount` solo afecta la vista sin filtros.
- El footer sigue siendo `SiteFooter` ("BladoPC · Blado") y no se toca la identidad ni el nombre real.

## Tareas
- [x] Crear rama `feature/ISS-229-home-corto-teasers`.
- [x] Consultar `modern-web-guidance` y aplicar las guías.
- [x] Crear datos y componente de teasers.
- [x] Ajustar `HomeLayout`, `HeroSection`, `ProblemsSection`, `CaseFinder`, `PageCTA`, `Navbar` y `Sidebar`.
- [x] Retirar secciones y componentes sin uso del home.
- [x] Actualizar y agregar tests.
- [x] Verificar en móvil 390×844 (alto total, sin desborde horizontal) y escritorio 1280×800.
- [x] Ejecutar `npx tsc --noEmit` y `npm run lint && npm test && npm run build`.

## Verificación
- Gate local: `npx tsc --noEmit` OK, `npm run lint` OK, `npm test -- --runInBand` 17 suites / 80 tests OK, `npm run build` OK (todas las rutas estáticas y 19 slugs SSG).
- Móvil 390×844: alto total 3 428 px (≤ 3 600), `scrollWidth` 390, una sola `h1`, `main#main-content`, secciones `hero` 602 px, `problemas` 1 144 px, `explorar` 1 124 px, `contacto` 325 px.
- Buscador en vista previa: 3 casos visibles, enlace "Abrir buscador completo" a `/problemas`; al pulsar un caso aparece la región "Cómo se resuelve tu caso" con WhatsApp contextual y `Ver servicio completo` a `/servicios/dashboard`.
- Teasers: 6 enlaces reales (`/servicios`, `/problemas`, `/como-trabajo`, `/sobre-mi`, `/preguntas-frecuentes`, `/tecnologias`); footer "© 2026 BladoPC · Blado".
- Escritorio 1280×800: `scrollWidth` 1 275, alto total 2 395 px, teasers en 2 columnas.
- Sin deploy a Vercel.

## Quality Gate Determinista
`npx tsc --noEmit && npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel.
- Al cerrar, actualizar `documentacion/ISSUES.md` y guardar memoria en ECC Memory Vault.
