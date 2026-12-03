# ISS-205: Reenfoque del Catálogo de Servicios y Demos de Negocio

## Resumen
Reestructurar `/servicios` (`src/lib/services.tsx`, `src/components/servicios/ServiciosCatalogo.tsx`) y potenciar la presentación de `/ejemplos/dashboard` y `/ejemplos/automations` para que un cliente no técnico pueda ver ejemplos reales y comprensibles de cómo los datos y la automatización mejoran su negocio, con enlace directo a WhatsApp en cada vista.

## Contexto y Motivación
- Actualmente `CATALOGO` en `src/lib/services.tsx` abre con "Landing Page / One-Page" y deja "Ciencia de Datos" y "Automatizaciones" mezclados como servicios secundarios de desarrollo web.
- El usuario necesita que el catálogo refleje su nueva propuesta principal (Análisis de Datos, Tableros de Decisión, Automatización e IA para PyMEs), manteniendo las soluciones web como medio para implementar sistemas útiles.
- En móvil 9:16, los ejemplos (`/ejemplos/dashboard` y `/ejemplos/automations`) deben ser fáciles de recorrer y entender sin abrumar con menús complejos.

## Archivos a Modificar
- [MODIFY] `src/lib/services.tsx` — reordenar y reescribir el catálogo priorizando:
  1. Análisis de Datos y Tableros de Decisión (BI) -> vinculado a `/ejemplos/dashboard`.
  2. Automatización de Procesos e IA -> vinculado a `/ejemplos/automations`.
  3. Modelos Predictivos y Ciencia de Datos Aplicada.
  4. Plataformas y Sistemas Web a Medida (incluyendo e-commerce, gestión, portales).
- [MODIFY] `src/components/servicios/ServiciosCatalogo.tsx` — mejorar legibilidad móvil 9:16, agregar botón claro de WhatsApp por servicio (*"Consultar por este servicio"* con texto prellenado).
- [MODIFY] `src/app/servicios/page.tsx` y `src/app/servicios/[slug]/page.tsx` — alinear metadata, títulos y CTA directo a WhatsApp.
- [MODIFY] `src/app/ejemplos/dashboard/page.tsx` y `src/lib/dashboard-data.ts` — asegurar que en 9:16 los gráficos y tarjetas de resumen sean legibles, claros y con explicación breve orientada a un dueño de PyME argentino.

## Tareas
- [ ] Consultar `modern-web-guidance` antes de editar componentes frontend.
- [ ] Reordenar y reescribir `src/lib/services.tsx` en lenguaje claro y orientado a impacto medible.
- [ ] Mejorar `ServiciosCatalogo.tsx` y `/servicios/[slug]` con navegación sencilla en 9:16 y CTA directo a WhatsApp.
- [ ] Verificar usabilidad móvil 9:16 de `/ejemplos/dashboard` y `/ejemplos/automations`.
- [ ] Ejecutar `npm test && npm run build`.

## Quality Gate Determinista
`npm test && npm run build`
