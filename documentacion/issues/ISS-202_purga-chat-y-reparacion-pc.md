# ISS-202: Purga de Chat IA, Reparación de PC y Rebranding SEO de BladoPC

## Resumen
Eliminar por completo el módulo de chat IA (`/chat` y `/api/chat`), remover toda referencia a reparación de PC y soporte técnico de hardware en el código y la base de datos, y actualizar los metadatos SEO y structured data para posicionar a **BladoPC** en Ciencia de Datos, IA y decisiones de negocio para PyMEs.

## Contexto y Motivación
- El asistente `/chat` dependía de `GROQ_API_KEY`, se encuentra inoperativo y agrega fricción innecesaria frente al contacto directo por WhatsApp para dueños de PyMEs no técnicos.
- Las menciones a "Reparación de PC" diluyen el posicionamiento profesional en Ciencia de Datos e IA y generan confusión en clientes de Chascomús y del resto de Argentina.

## Archivos a Modificar / Eliminar
- [DELETE] `src/app/chat/page.tsx`
- [DELETE] `src/app/api/chat/route.ts`
- [MODIFY] `package.json` — evaluar y remover dependencias huérfanas exclusivas del chat (`groq-sdk`, `react-markdown`, `rehype-highlight`, `remark-gfm`, `highlight.js`) si no tienen otro consumidor.
- [MODIFY] `jest.setup.ts` — remover mocks obsoletos de `react-markdown`, `remark-gfm` y `rehype-highlight`.
- [MODIFY] `src/components/Sidebar.tsx` — eliminar enlace a `/chat` y actualizar pruebas asociadas.
- [MODIFY] `src/__tests__/components/Sidebar.test.tsx` — alinear tests con `popover="auto"` y navegación sin `/chat`.
- [MODIFY] `src/app/sitemap.ts` — eliminar entrada `/chat`.
- [MODIFY] `src/app/layout.tsx` — actualizar `title`, `description`, `keywords`, OpenGraph y Twitter metadata sin "reparación de PC".
- [MODIFY] `src/app/page.tsx` — actualizar metadata de la home.
- [MODIFY] `src/lib/structured-data.ts` — actualizar `personSchema`, `localBusinessSchema` y `websiteSchema` (eliminar servicio "Reparacion de PC", agregar servicios de Analítica de Datos, Tableros de Decisión e IA para PyMEs en Chascomús y toda Argentina).
- [MODIFY] `src/components/home/HeroSection.tsx` — remover enlace roto `/chat` y textos de PC en `QUESTIONS` y badge.
- [MODIFY] `src/components/home/ServicesSection.tsx` — remover servicio `hardware` ("Reparación de PC") y etiqueta `localOnly`.
- [MODIFY] `src/data/faq-data.ts` — remover preguntas de reparación de PC y asistente IA.
- [MODIFY] `src/components/home/hooks/useAdmin.ts` — actualizar `DEFAULT_HERO` y `DEFAULT_STATE` eliminando la entrada `hardware` y textos de PC.
- [NEW] `supabase/migrations/00000000000003_rebrand_datascience.sql` — actualizar fila `id = 1` de `public.landing_settings` para quitar `¿La PC no anda bien?` y reemplazar por el nuevo copy.

## Tareas
- [x] Verificar con búsqueda global que `groq-sdk`, `react-markdown`, `highlight.js`, `rehype-highlight` y `remark-gfm` no se utilicen fuera de `/chat` y limpiar `package.json` + `package-lock.json`.
- [x] Eliminar `src/app/chat/` y `src/app/api/chat/` junto con el enlace en `Sidebar.tsx`, `HeroSection.tsx` y `sitemap.ts`.
- [x] Actualizar metadata en `src/app/layout.tsx`, `src/app/page.tsx` y `src/lib/structured-data.ts`.
- [x] Actualizar defaults en `useAdmin.ts`, limpiar `ServicesSection.tsx` / `faq-data.ts` y crear migración SQL para `landing_settings`.
- [x] Reparar `src/__tests__/components/Sidebar.test.tsx` y `jest.setup.ts` para cubrir el `Sidebar` actual.
- [x] Ejecutar `npm test` y `npm run build` sin errores.

## Guardrails
- No modificar el esquema de `Visitor` ni `PageView` en `prisma/schema.prisma` (mantener analítica operativa; evaluar deprecación de `ChatSession`/`Message` sin romper migraciones existentes).
- No hacer push directo a `master`.

## Quality Gate Determinista
`npm test && npm run build`
