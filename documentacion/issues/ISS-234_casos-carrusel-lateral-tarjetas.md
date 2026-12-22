# ISS-234: Ampliación de casos y carrusel lateral con tarjetas desplegables

## Resumen
Ampliar el catálogo de casos frecuentes en `CaseFinder` y transformar la vista de resultados en un carrusel lateral continuo en formato tarjeta donde todos los casos visibles giran horizontalmente y, al hacer clic sobre cualquiera, la tarjeta se abre mostrando una breve explicación de la solución y el botón para consultar ese caso puntual por WhatsApp.

## Contexto y Motivación
- Actualmente `src/data/case-finder-data.ts` cuenta con 14 casos y `CaseFinder` (`src/components/home/CaseFinder.tsx`) los presenta en una grilla vertical de tarjetas. En el home (`ProblemsSection.tsx`) se limita a 3 ítems (`previewCount={3}`) para no alargar la página en móvil.
- El usuario requiere mostrar una mayor variedad de casos reales y que **todos** roten en un carrusel lateral continuo en formato tarjeta, evitando el crecimiento vertical en móvil y facilitando el descubrimiento visual.
- Al hacer clic en una tarjeta, el usuario debe ver de inmediato una explicación breve de la solución y un botón directo para consultar por ese caso específico por WhatsApp.

## Alcance
- **Ampliación de datos (`src/data/case-finder-data.ts`):**
  - Incrementar `CASE_ITEMS` de 14 a al menos 22–24 casos concretos para comercios, emprendimientos, prestadores de servicios, productores/distribuidores y PyMEs.
  - Cubrir todos los perfiles (`CASE_PROFILES`) y mapear cada caso a un servicio existente en `src/lib/services.tsx` (sumando casos orientados también a sistemas web como vehículo: `landing`, `ecommerce`, `portal`, `webapp`, `erp`, `corporativa`, además de las soluciones S1–S8).
  - Mantener lenguaje cotidiano en voseo argentino, sin porcentajes inventados ni promesas infladas.
- **Carrusel lateral en formato tarjeta (`src/components/home/CaseFinder.tsx` + `src/app/globals.css`):**
  - Reemplazar la lista vertical (`<ul>` en grilla) y el recorte `previewCount={3}` del home (`src/components/home/ProblemsSection.tsx`) por un carrusel lateral que muestre todos los casos activos/filtrados sin alargar verticalmente la página.
  - Cuando hay múltiples casos (≥ 2) y el movimiento está habilitado, las tarjetas giran lateralmente de forma continua (animación CSS por `transform: translateX` acelerada por GPU).
  - Pausa automática al pasar el cursor (`:hover`), al enfocar con teclado (`:focus-within`), al abrir una tarjeta o cuando `prefers-reduced-motion: reduce` / `animationsEnabled === false` (`AppContext`).
  - Controles accesibles y navegación manual: barra/pista con desplazamiento horizontal suave o botones anterior/siguiente de al menos 44×44 px, garantizando que el carrusel nunca genere desborde horizontal en la página (`scrollWidth <= innerWidth` en móvil 390×844 y escritorio 1280×800).
  - Conservar el buscador por texto (`#case-search`) y los filtros por tipo de negocio (`CASE_PROFILES`); si la búsqueda/filtro reduce los resultados a pocos casos (p. ej. 1 caso) o 0, adaptar el layout mostrando la tarjeta centrada o el estado vacío con CTA a WhatsApp, sin duplicar tarjetas artificialmente cuando no aplica el loop.
- **Apertura de tarjeta al clic:**
  - Al pulsar una tarjeta, se pausa el carrusel y se abre la tarjeta en un `<dialog>` modal nativo (`showModal()`, con fallback al atributo `open` para entornos sin `HTMLDialogElement.prototype.showModal`) o panel desplegable accesible con foco inicial en el botón de cierre (`>= 44×44 px`), cierre con `Escape` y clic fuera.
  - Contenido conciso dentro de la tarjeta abierta: título del caso, breve explicación del problema y la solución (`problem`, `solution`, `firstStep`), botón principal `"Consultar este caso por WhatsApp"` (enlace `https://wa.me/...` con texto contextual del caso) y enlace secundario `"Ver servicio completo"` hacia `/servicios/${serviceId}`.
- **Tests (`src/__tests__/components/CaseFinder.test.tsx`):**
  - Actualizar y ampliar las pruebas unitarias/interacción para validar: cantidad ampliada de casos, filtros por perfil y búsqueda sin tildes, comportamiento del carrusel con múltiples o pocos resultados, apertura/cierre de la tarjeta al clic, explicación breve de la solución, enlace a servicio y URL de WhatsApp contextual por caso.

## Fuera de Alcance
- Rediseño del botón flotante global de WhatsApp (cubierto en ISS-235).
- Tracking analítico de clics o vistas del carrusel (ISS-233, opcional).
- Creación o modificación de páginas de catálogo `/servicios` y `/servicios/[slug]`.

## Archivos a Modificar / Crear
- `src/data/case-finder-data.ts` — ampliar `CASE_ITEMS` (≥ 22 casos cubriendo todos los perfiles y servicios clave).
- `src/components/home/CaseFinder.tsx` — carrusel lateral interactivo en tarjetas, controles accesibles y apertura de tarjeta con solución y WhatsApp contextual.
- `src/components/home/ProblemsSection.tsx` — renderizar `<CaseFinder />` completo en carrusel en el home.
- `src/app/globals.css` — estilos del carrusel lateral, tarjetas de ancho fijo responsive, animación GPU, pausa en hover/focus y reglas de `prefers-reduced-motion`.
- `src/__tests__/components/CaseFinder.test.tsx` — cobertura de carrusel, apertura/cierre y enlaces contextuales.
- `documentacion/ISSUES.md` — registro de cierre al completar.

## Decisiones Técnicas
- **Skill obligatoria:** consultar `modern-web-guidance` antes de implementar (`carousel`, `dialog`, `reduced-motion`, `scroll-snap`).
- **Accesibilidad en loop continuo:** si se renderiza una pista duplicada para lograr continuidad visual infinita, la copia visual debe llevar `aria-hidden="true"` y `tabIndex={-1}` en sus botones para que lectores de pantalla y navegación por teclado recorran cada caso una sola vez.
- **Reutilización de patrón `<dialog>`:** seguir el patrón nativo establecido en ISS-230 (`Sidebar.tsx`) con cierre por botón (`>= 44×44 px`), `Escape` y clic en backdrop.
- **Sin librerías externas:** implementar animación e interacción exclusivamente con CSS + React nativo.

## Tareas
- [x] Crear rama `feature/ISS-234-casos-carrusel-lateral`.
- [x] Consultar `modern-web-guidance` (`carousel`, `dialog`, `reduced-motion`).
- [x] Ampliar `CASE_ITEMS` en `src/data/case-finder-data.ts` manteniendo consistencia con `src/lib/services.tsx` (24 casos).
- [x] Implementar el carrusel lateral en formato tarjeta y la apertura al clic en `CaseFinder.tsx` y `globals.css`.
- [x] Ajustar `ProblemsSection.tsx` para mostrar el carrusel completo en el home sin recorte vertical.
- [x] Actualizar `src/__tests__/components/CaseFinder.test.tsx`, `HomeEditorialSections.test.tsx` y `HomeLayout.test.tsx`.
- [x] Verificar rotación, pausa, apertura/cierre de diálogo nativo, links contextuales y reglas CSS responsive/reduced-motion.
- [x] Ejecutar `npx tsc --noEmit && npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npx tsc --noEmit && npm run lint && npm test && npm run build`

## Notas
- No hacer deploy a Vercel sin solicitud explícita.
- Al cerrar, actualizar `documentacion/ISSUES.md` y registrar en Engram.
