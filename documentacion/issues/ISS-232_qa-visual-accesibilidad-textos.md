# ISS-232: QA visual, accesibilidad y textos del rediseño

## Resumen
Auditar de forma transversal todas las páginas del rediseño en móvil 390×844 y escritorio 1280×800, corregir los problemas de accesibilidad, jerarquía visual, textos y metadatos detectados, y dejar evidencia de la verificación.

## Contexto y Motivación
- ISS-225 a ISS-231 rehicieron el home, el buscador, las páginas propias, el menú móvil en `<dialog>` y el catálogo/detalle de servicios.
- Falta una pasada transversal que confirme: una sola `h1` por página, jerarquía de encabezados, landmarks, skip link, foco visible, áreas táctiles de 44 px, sin desborde horizontal, sin promesas de porcentajes, sin nombre real ni foto fuera de LinkedIn, y textos en español correcto con ñ, tildes y signos de apertura.
- El 99,9 % de las visitas es móvil: la prioridad es 390×844, con escritorio 1280×800 como control.

## Alcance
- Auditoría automatizada y manual de rutas: `/`, `/servicios`, `/servicios/dashboard`, `/problemas`, `/como-trabajo`, `/sobre-mi`, `/preguntas-frecuentes`, `/contacto`, `/tecnologias`, `/login`.
- Revisión de enlaces internos y navegación móvil (`<dialog>`).
- Revisión de textos visibles y metadatos (títulos, descripciones, canonical, Open Graph).
- Corrección de hallazgos concretos con tests de regresión cuando corresponda.

## Fuera de Alcance
- Tracking de eventos de interacción (ISS-233, opcional).
- Rediseño de secciones ya validadas en ISS-225 a ISS-231.
- Cambios de contenido de las soluciones S1–S8 y sistemas web.

## Hallazgos corregidos
- `/servicios/[slug]` heredaba el canonical raíz (`https://bladopc.vercel.app/`). Ahora `generateMetadata` usa `buildPageMetadata` con canonical `/servicios/<slug>` y Open Graph/Twitter propios.
- Las páginas de contenido (`/problemas`, `/como-trabajo`, `/sobre-mi`, `/preguntas-frecuentes`, `/contacto`, `/tecnologias`, `/servicios`) heredaban el `og:title` y `og:url` del home. Ahora comparten `buildPageMetadata` (`src/lib/seo.ts`) con canonical, `og:url`, título y descripción propios.
- `/login`: no tenía metadata propia ni skip link ni footer; el label decía "Email" y los errores de Supabase se mostraban en inglés. Se agregó `src/app/login/layout.tsx` (`title: 'Iniciar sesión'`, canonical `/login`, `robots: noindex, nofollow`), `SkipLink`, `SiteFooter`, label "Correo electrónico", `aria-invalid`/`aria-describedby` en los campos y traducción de errores con `translateAuthError` (`src/lib/auth-errors.ts`), sin exponer el mensaje original en inglés.
- Aviso de privacidad (`AppShell`): texto con faltas de tilde ("anonimos", "pagina", "pais", "estadisticos") y botón de cierre sin área táctil mínima. Se extrajo `PrivacyNotice` con texto correcto ("anónimos", "página", "país", "estadísticos") y botón de 44×44 px con `aria-label="Cerrar aviso de privacidad"`.
- Skip link duplicado en `PageShell` y `HomeLayout`: se extrajo el componente compartido `SkipLink` y se reutiliza también en `/login`.

## Tareas
- [x] Crear rama `feature/ISS-232-qa-visual-accesibilidad-textos`.
- [x] Ejecutar auditoría transversal en móvil 390×844 y escritorio 1280×800.
- [x] Corregir hallazgos de accesibilidad, textos y metadatos.
- [x] Agregar o actualizar tests de regresión.
- [x] Verificar en móvil y escritorio.
- [x] Ejecutar `npx tsc --noEmit && npm run lint && npm test && npm run build`.

## Verificación
- Auditoría móvil 390×844 en `/`, `/servicios`, `/servicios/dashboard`, `/problemas`, `/como-trabajo`, `/sobre-mi`, `/preguntas-frecuentes`, `/contacto`, `/tecnologias`, `/login`: una sola `h1` por página, sin saltos de jerarquía, sin IDs duplicados, sin desborde horizontal, sin enlaces sin nombre, sin imágenes sin `alt`, sin `%` en texto, sin "Alexis" visible, sin emojis.
- Auditoría escritorio 1280×800 sin desbordes ni áreas táctiles chicas; los 28 enlaces internos respondieron 200.
- Contraste: tema claro y tema oscuro sin fallos en las rutas auditadas (midiendo tras la transición de 0.25 s del `background-color`).
- Sticky CTA sin solapamiento con el footer en móvil.
- Verificación post-corrección en Chrome DevTools:
  - `/login` móvil 390×844: `title` "Iniciar sesión | BladoPC", canonical `https://bladopc.vercel.app/login`, `robots` `noindex, nofollow`, una `h1`, skip link, footer, label "Correo electrónico", sin desborde horizontal, sin errores ni advertencias de consola.
  - `/login` escritorio 1280×800: sin desborde, tarjeta centrada, footer al pie.
  - Aviso de privacidad: texto con tildes correctas y botón de cierre de 44×44 px.
  - `/servicios/dashboard` móvil: canonical `https://bladopc.vercel.app/servicios/dashboard`, `og:title` y `og:url` propios, una `h1`, sin desborde.
  - `/problemas`: `og:title`, `og:url` y `twitter:title` propios.
- Gate: `npx tsc --noEmit` OK; `npm run lint` OK; `npm test` 19 suites / 104 tests OK; `npm run build` OK (33 páginas, 19 slugs SSG).

## Quality Gate Determinista
`npx tsc --noEmit && npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel.
- Al cerrar, actualizar `documentacion/ISSUES.md` y guardar memoria en ECC Memory Vault.
