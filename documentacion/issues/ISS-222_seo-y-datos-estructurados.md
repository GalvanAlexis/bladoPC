# ISS-222: SEO y Datos Estructurados del Reenfoque

## Resumen
Actualizar metadatos, sitemap, datos estructurados, Open Graph y robots para que reflejen el reenfoque hacia problemáticas PyME y soluciones de Ciencia de Datos e IA, sin URLs muertas ni referencias a demos eliminados.

## Contexto y Motivación
- Los títulos y descripciones actuales deben alinearse con "Problemas reales de tu PyME, resueltos con datos e IA" y el perfil de Técnico Superior en Ciencia de Datos e IA.
- `sitemap.ts` puede conservar referencias a `/ejemplos/*` si ISS-215 no las quitó completas.
- `structured-data.ts` debe listar los servicios vigentes sin URLs retiradas.

## Archivos a Modificar
- [MODIFY] `src/app/layout.tsx` — metadatos globales, Open Graph y descripción.
- [MODIFY] `src/app/page.tsx` — metadatos del home si aplica.
- [MODIFY] `src/app/sitemap.ts` — URLs vigentes únicamente.
- [MODIFY] `src/lib/structured-data.ts` — `Person` y `Service` alineados al nuevo catálogo.
- [MODIFY] `src/app/robots.ts` — verificar reglas vigentes.

## Tareas
- [ ] Crear rama `feature/ISS-222-seo-datos-estructurados`.
- [ ] Revisar metadatos actuales de `layout.tsx` y `page.tsx`.
- [ ] Actualizar `sitemap.ts` sin URLs muertas.
- [ ] Actualizar `structured-data.ts` con el catálogo vigente.
- [ ] Verificar `robots.ts` y Open Graph.
- [ ] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
