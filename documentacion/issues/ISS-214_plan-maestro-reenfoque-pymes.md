# ISS-214: Investigación de Mercado y Plan Maestro de Reenfoque hacia PyMEs y Emprendedores

## Resumen
Documentar la investigación de mercado (Argentina y Sudamérica hispana) y el plan maestro para reenfocar el sitio de BladoPC hacia problemáticas frecuentes de emprendedores y PyMEs y soluciones desde la Ciencia de Datos e IA, sin modificar código de la aplicación.

## Contexto y Motivación
- El sitio actual está centrado en desarrollo web y en un relato genérico ("Ciencia de Datos e IA para PyMEs"), con métricas y casos ficticios que restan credibilidad.
- El perfil profesional de Alexis Galván es **Técnico Superior en Ciencia de Datos e IA** (ISFDyT N.º 57, Chascomús), con desarrollo full-stack como apoyo cuando la solución lo requiere.
- El reenfoque debe sostenerse en evidencia real de mercado y en una hoja de ruta ejecutable issue por issue, respetando el workflow obligatorio del proyecto.

## Alcance de la investigación
- Contexto PyME argentino: FOP, Taquion, ENAC, CAME, Chubb, nadÍA, Banco Mundial, CESBA.
- Problemáticas frecuentes P1–P8 traducidas al día a día del dueño.
- Soluciones propuestas S1–S8 con entregable y forma de medición.
- Oferta y tarifarios públicos de agencias y consultoras 2026.
- Patrón regional sudamericano: BID, CEPAL, ILIA, ICC, KAS.
- Mercado laboral de datos e IA: OPSSI-CESSI, Coderhouse, IDEA y relevamientos remotos.

## Decisiones y supuestos registrados
- Eliminación definitiva de lo obsoleto, sin carpeta `REVISAR/` ni cuarentena.
- Ruta `/mi-panel` con login Supabase; `/admin` y su login JWT se eliminan.
- Se mantiene la estética "cuaderno científico" actual.
- Título profesional: Técnico Superior en Ciencia de Datos e IA.
- Supuestos pendientes de confirmación explícita: alcance Argentina con mención a Sudamérica hispana, sin precios públicos y limpieza de `documentacion/`.

## Archivos a Modificar / Crear
- [CREATE] `documentacion/PLAN_MAESTRO_REENFOQUE.md` — investigación, diagnóstico D1–D12, propuesta S1–S8, plan ISS-214 a ISS-223, decisiones, supuestos y fuentes.
- [MODIFY] `documentacion/ISSUES.md` — alta de ISS-214 a ISS-223 en OPEN y roadmap de la FASE 10.

## Tareas
- [x] Investigar el contexto PyME argentino y sudamericano con fuentes citadas.
- [x] Relevar tarifarios públicos de agencias y consultoras 2026.
- [x] Documentar problemáticas P1–P8 y soluciones S1–S8.
- [x] Realizar el diagnóstico del sitio actual (D1–D12) con archivos y acciones.
- [x] Redactar el plan de issues ISS-214 a ISS-223.
- [x] Registrar decisiones confirmadas y supuestos vigentes.
- [x] Actualizar `documentacion/ISSUES.md`.
- [x] Verificar que no se modificó código de la aplicación en esta issue.

## Quality Gate Determinista
`npm run lint && npm test && npm run build` (verificación de repositorio sano; cambio solo documental)
