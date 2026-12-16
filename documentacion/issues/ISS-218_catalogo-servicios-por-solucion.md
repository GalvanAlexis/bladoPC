# ISS-218: Catálogo de Servicios por Solución

## Resumen
Reordenar y reescribir el catálogo de servicios para que el eje sean las soluciones S1–S8 de Ciencia de Datos e IA y los sistemas web queden como vehículo secundario, sin beneficios inventados ni bloque "Ejemplo real" y con todas las tarjetas enlazando a `/servicios/[slug]`.

## Contexto y Motivación
- Hoy 11 de 14 servicios son de desarrollo web, lo contrario del perfil de Ciencia de Datos e IA.
- `src/lib/services.tsx` contiene `examples[].benefit` con resultados inventados ("12 % de conversión...", "Más de 40 consultas...").
- `ServiciosCatalogo.tsx` desvía las tarjetas a demos en lugar del detalle del servicio.
- Cada servicio debe responder: qué problema resuelve, qué incluye, cómo se mide, para quién es, qué se necesita del lado del negocio y siguiente paso por WhatsApp.

## Archivos a Modificar
- [MODIFY] `src/lib/services.tsx` — reordenar S1–S8 como eje principal (Diagnóstico de datos, Tablero de rentabilidad y ventas, Proyección de demanda y stock, Automatización de tareas repetitivas, Clientes y seguimiento, Diagnóstico y orden de IA, Sistemas web como vehículo, Capacitación práctica) y agrupar los 11 servicios de sistemas web en un bloque secundario. Quitar `examples[].benefit` y cualquier métrica inventada.
- [MODIFY] `src/components/servicios/ServiciosCatalogo.tsx` — encabezados y agrupación según el nuevo orden; tarjetas siempre a `/servicios/[slug]`.
- [MODIFY] `src/app/servicios/page.tsx` — metadatos y texto introductorio alineados.
- [MODIFY] `src/app/servicios/[slug]/page.tsx` — secciones "Problema que resuelve", "Qué incluye", "Cómo se mide", "Para quién es", "Qué necesito de tu negocio" y CTA; sin "Ejemplo real".
- [MODIFY] `src/lib/structured-data.ts` — actualizar la lista de servicios si referencia los anteriores.

## Tareas
- [x] Crear rama `feature/ISS-218-catalogo-servicios-por-solucion`.
- [x] Consultar `modern-web-guidance` antes de tocar componentes de catálogo.
- [x] Reordenar `services.tsx` con S1–S8 primero y sistemas web como vehículo.
- [x] Quitar todo `benefit` o resultado inventado.
- [x] Actualizar `ServiciosCatalogo.tsx`, `servicios/page.tsx` y `servicios/[slug]/page.tsx`.
- [x] Actualizar datos estructurados.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
