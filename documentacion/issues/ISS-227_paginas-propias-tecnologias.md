# ISS-227: Páginas propias por sección y apartado técnico `/tecnologias`

## Resumen
Convertir las secciones del home en páginas propias navegables (`/problemas`, `/como-trabajo`, `/sobre-mi`, `/preguntas-frecuentes`, `/contacto`) y crear `/tecnologias`, un apartado técnico completo para reclutadores y equipos de tecnología.

## Contexto y Motivación
- El plan aprobado propone un home corto tipo hub cuyas secciones redirigen a páginas con contenido propio.
- Hoy las secciones viven solo como anclas del home; no existen rutas propias ni un lugar que muestre el stack completo a un entrevistador técnico.
- El 99,9 % de las visitas será móvil: las páginas deben mantener el sistema visual blanco cuadriculado, la navegación táctil y la identidad "BladoPC + Blado".

## Alcance
- Crear un `PageShell` reutilizable (AppShell, Navbar, Sidebar, enlace de salto, `RevealObserver`, footer con GitHub y CTA sticky de WhatsApp) para subpáginas estáticas.
- Crear `PageHero` con enlace "Volver al inicio", kicker, `h1` y descripción.
- Crear rutas estáticas con metadata propia (título, descripción y canonical):
  - `/problemas`: buscador "Contame tu caso" (`CaseFinder`) y CTA de contacto.
  - `/como-trabajo`: pasos del método (datos compartidos con `ProcessSection`), qué se necesita y CTA.
  - `/sobre-mi`: perfil de Blado con `AboutSection` y enlace al stack técnico.
  - `/preguntas-frecuentes`: `FAQSection` sin encabezado duplicado y CTA.
  - `/contacto`: `ContactSection` con los canales de contacto.
  - `/tecnologias`: stack completo para reclutadores (frontend, backend, datos e IA, infraestructura, calidad, proyectos, formación y enlaces profesionales), separando lo usado en este sitio de lo trabajado en otros proyectos.
- Agregar las nuevas rutas a `sitemap.ts`.
- Tests de renderizado de las seis páginas, metadata y datos del stack.

## Fuera de Alcance
- Navegación por rutas en `Navbar`/`Sidebar` (ISS-230).
- Home corto con teasers (ISS-229).
- Cambios al catálogo de servicios (ISS-231) y QA transversal de textos (ISS-232).

## Archivos a Modificar / Crear
- `src/components/PageShell.tsx` — shell de subpáginas.
- `src/components/PageHero.tsx` — cabecera de página.
- `src/components/SiteFooter.tsx` — footer compartido con el home.
- `src/data/process-data.ts` — pasos del método compartidos.
- `src/data/tech-stack-data.ts` — grupos de tecnologías, proyectos y formación.
- `src/app/problemas/page.tsx`
- `src/app/como-trabajo/page.tsx`
- `src/app/sobre-mi/page.tsx`
- `src/app/preguntas-frecuentes/page.tsx`
- `src/app/contacto/page.tsx`
- `src/app/tecnologias/page.tsx`
- `src/components/home/FAQSection.tsx` — prop `showHeading` para evitar `h2` duplicado.
- `src/components/home/HomeLayout.tsx` — usa `SiteFooter`.
- `src/app/sitemap.ts` — suma las nuevas rutas.
- `src/__tests__/app/NewPages.test.tsx` — pruebas de las páginas.
- `documentacion/ISSUES.md` — registro del cierre.

## Decisiones Técnicas
- `modern-web-guidance`: `nav` semántico con `aria-current` en `Navbar`, breadcrumb visual con `Link` de retorno, un solo `h1` por página y foco visible; las subpáginas montan `RevealObserver` para que los `.reveal` reutilizados sean visibles.
- `/tecnologias` muestra primero lo verificable en este repositorio y aparta las herramientas de otros proyectos (NestJS, FastAPI, Laravel, Go, Docker, etc.) para no mezclar stack del sitio con experiencia previa.
- El nombre visible sigue siendo "Blado"; el nombre real y la foto quedan en LinkedIn.
- No se agregan librerías de UI ni animación.

## Tareas
- [x] Crear rama `feature/ISS-227-paginas-propias-tecnologias`.
- [x] Crear `PageShell`, `PageHero`, `PageCTA` y `SiteFooter`.
- [x] Crear las seis rutas con metadata.
- [x] Extraer datos de proceso y stack.
- [x] Actualizar `sitemap.ts` y `FAQSection`.
- [x] Agregar y correr tests.
- [x] Verificar en móvil 390×844 y escritorio.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Verificación
- `npm run lint`: sin errores.
- `npm test -- --runInBand`: 17 suites, 77 tests en verde (incluye `NewPages.test.tsx` y `seo.test.ts`).
- `npm run build`: compilación correcta; las seis rutas se generan como estáticas.
- Navegador móvil `390×844x2,mobile,touch`: una sola `h1`, `main#main-content`, enlace de salto, footer "BladoPC · Blado", cuadrícula CSS y `scrollWidth` 390 en las seis páginas; `/contacto` sin CTA fijo duplicado.
- Navegador escritorio `1280×800`: `scrollWidth` 1275 sin desborde horizontal en las seis páginas.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel.
