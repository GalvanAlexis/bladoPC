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
- [x] Consultar `modern-web-guidance` antes de editar componentes frontend.
- [x] Reordenar y reescribir `src/lib/services.tsx` en lenguaje claro y orientado a impacto medible.
- [x] Mejorar `ServiciosCatalogo.tsx` y `/servicios/[slug]` con navegación sencilla en 9:16 y CTA directo a WhatsApp.
- [x] Verificar usabilidad móvil 9:16 de `/ejemplos/dashboard` y `/ejemplos/automations`.
- [x] Ejecutar `npm test && npm run build`.

## Implementación (2026-12-03)

### Catálogo por pilares

`src/lib/services.tsx` ahora expone `CATEGORIAS` (4 pilares) y `CATALOGO` ordenado por prioridad de negocio:

1. `dashboard` — Tableros de decisión (BI) → `/ejemplos/dashboard`.
2. `automations` — Automatización de procesos e IA → `/ejemplos/automations`.
3. `prediccion` — Modelos predictivos aplicados (servicio nuevo, sin demo).
4. `sistemas` — Landing, corporativo, blog, e-commerce, PWA, portal, webapp, marketplace, LMS, ERP y SaaS.

Cada categoría trae `outcome`, `audience`, `steps` y `deliverables` propios, así `/servicios/[slug]` deja de reutilizar contenido de landing. Los `id` existentes se mantuvieron estables para no romper enlaces ni el sitemap.

### Catálogo y detalle

- `ServiciosCatalogo.tsx`: grillas estáticas por pilar (sin carrusel), descripciones en lenguaje de negocio, bloque «Qué cambia en tu negocio», enlace al ejemplo o detalle con área táctil de 44 px y botón WhatsApp «Consultar por este servicio» con el nombre del servicio prellenado.
- `src/app/servicios/page.tsx`: metadata orientada a PyMEs.
- `src/app/servicios/[slug]/page.tsx`: `generateStaticParams` usa `getCatalogPages()`, así que `dashboard` y `automations` no generan página de detalle (van directo a su demo). El detalle muestra pasos y entregables de la categoría y CTA de WhatsApp.
- `src/app/sitemap.ts`: usa `getCatalogPages()` y suma `/ejemplos/dashboard` y `/ejemplos/automations`.

### Demos

- `/ejemplos/dashboard`: bloque «Cómo leer este tablero» con tres preguntas de negocio y CTA «Quiero un tablero así»; textos y tildes corregidas en `src/lib/dashboard-data.ts`. La tabla de productos ya tenía scroll horizontal propio y los gráficos reducen tipografía y radios en móvil.
- `/ejemplos/automations`: cada automatización muestra su beneficio sin abrir el detalle; el botón expande «Qué incluye» y tecnologías, y agrega CTA WhatsApp por automatización y al pie.

### Verificación

- `npm test`: 3 suites, 14 tests, todo en verde.
- `npm run build`: compila sin errores; se prerenderizan `/servicios` y las 12 páginas de detalle.
- `npm run lint`: los archivos tocados no agregan problemas; el deuda de lint previa (demo pages, hooks) sigue fuera de alcance (ISS-206).

## Quality Gate Determinista
`npm test && npm run build`
