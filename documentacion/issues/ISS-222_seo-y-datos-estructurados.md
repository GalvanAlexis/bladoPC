# ISS-222: SEO y Datos Estructurados del Reenfoque

## Resumen
Actualizar metadatos, sitemap, datos estructurados, Open Graph y robots para que reflejen el reenfoque hacia problemáticas PyME y soluciones de Ciencia de Datos e IA, sin URLs muertas ni referencias a demos eliminados.

## Contexto y Motivación
- Los títulos y descripciones actuales deben alinearse con "Problemas reales de tu PyME, resueltos con datos e IA" y el perfil de Técnico Superior en Ciencia de Datos e IA.
- `sitemap.ts` puede conservar referencias a `/ejemplos/*` si ISS-215 no las quitó completas.
- `structured-data.ts` debe listar los servicios vigentes sin URLs retiradas.

## Archivos a Modificar / Crear
- [MODIFY] `src/app/layout.tsx` — metadatos globales, Open Graph, Twitter y keywords alineados.
- [MODIFY] `src/app/page.tsx` — metadatos del home con `title.absolute` para evitar duplicación de sufijo.
- [MODIFY] `src/app/sitemap.ts` — URLs vigentes únicamente con prioridad diferenciada para S1–S8.
- [MODIFY] `src/lib/structured-data.ts` — `Person` (`Técnico Superior en Ciencia de Datos e IA`, `ISFDyT N.º 57`) y `ProfessionalService` derivados de `CATALOGO`.
- [MODIFY] `src/app/robots.ts` — bloqueo explícito de `/api/` y `/mi-panel/`.
- [CREATE] `src/__tests__/lib/seo.test.ts` — verificación de `sitemap`, `robots` y JSON-LD.

## Tareas
- [x] Crear rama `feature/ISS-222-seo-datos-estructurados`.
- [x] Revisar metadatos actuales de `layout.tsx` y `page.tsx`.
- [x] Actualizar `sitemap.ts` sin URLs muertas.
- [x] Actualizar `structured-data.ts` con el catálogo vigente.
- [x] Verificar `robots.ts` y Open Graph.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
