# ISS-230: Navegación por rutas con menú móvil en `<dialog>` nativo

## Resumen
Migrar el menú móvil a un `<dialog>` modal nativo abierto con `showModal()`, convertir sus ítems en enlaces reales de Next.js con `aria-current`, sincronizar `aria-expanded` con el botón hamburguesa y mostrar "En esta página" solo en el home.

## Contexto y Motivación
- El menú móvil actual usa un `<div popover="auto" role="dialog">` sin `aria-modal` ni manejo de foco propio del diálogo modal.
- Los ítems de "Explorar" y "Tu cuenta" son `<button>` que llaman a `router.push()`: no son enlaces reales, no se pueden abrir en otra pestaña ni los indexa un buscador.
- "En esta página" aparece también en subpáginas aunque las anclas `#hero`, `#problemas` y `#contacto` solo existen en el home.
- El botón hamburguesa del `Navbar` y el panel del `Sidebar` comparten el id `mobile-menu` mediante Popover API, sin estado sincronizado de apertura.
- La guía `modern-web-guidance` (`navigation-drawer`, `dialog`, `navbar`) recomienda `<dialog>` con `showModal()` cuando el panel solo es un drawer, y enlaces nativos con `aria-current="page"` para la navegación del sitio.

## Alcance
- Crear `src/lib/MobileMenuContext.tsx` con `MobileMenuProvider`, `MobileMenuContext` y `useMobileMenu`.
- `AppShell`: envolver el contenido con `MobileMenuProvider` dentro de `AppProvider`.
- `Navbar`: el botón hamburguesa abre el menú mediante el contexto; expone `aria-expanded`, `aria-haspopup="dialog"` y `aria-controls="mobile-menu"`; se quita `popoverTarget`/`popoverTargetAction`. Convertir "Inicio" en `Link` a `/` y marcar `aria-current` también en rutas hijas de `/servicios`.
- `Sidebar`: reemplazar el `<div popover>` por `<dialog id="mobile-menu" aria-label="Menú de navegación">`; abrir con `showModal()` y cerrar con `close()`, botón cerrar enfocado al abrir, cierre con Escape nativo, clic en el fondo, cambio de ruta y al elegir un enlace.
- `Sidebar`: pasar "Explorar" y "Tu cuenta" a `Link` reales con `aria-current="page"` y agregar `/problemas` y `/contacto` a la lista; "En esta página" solo se renderiza en `/` con anclas reales `#hero`, `#problemas` y `#contacto`.
- `globals.css`: estilos del diálogo como drawer lateral, fondo atenuado en `::backdrop`, `overscroll-behavior: contain` en `:modal` y `::backdrop`, y animación de entrada solo con `prefers-reduced-motion: no-preference`.
- Tests: actualizar `Navbar.test.tsx` y `Sidebar.test.tsx`; cubrir apertura/cierre, clic fuera, rutas reales, `aria-current`, "En esta página" solo en home, toggles y enlaces.

## Fuera de Alcance
- Catálogo y detalle de servicio orientados a móvil (ISS-231).
- QA transversal de textos (ISS-232) y tracking (ISS-233).

## Archivos a Modificar / Crear
- `src/lib/MobileMenuContext.tsx` (nuevo)
- `src/components/AppShell.tsx`
- `src/components/Navbar.tsx`
- `src/components/Sidebar.tsx`
- `src/app/globals.css`
- `src/__tests__/components/Navbar.test.tsx`
- `src/__tests__/components/Sidebar.test.tsx`
- `documentacion/ISSUES.md` — registro del cierre.

## Decisiones Técnicas
- `<dialog>` modal nativo para un drawer que solo existe en móvil: el navegador aporta foco atrapado, `Esc`, restauración de foco al botón que lo abrió y `::backdrop`. No se agrega `role="dialog"`, `aria-modal`, trampa de foco manual ni `inert`.
- El estado de apertura vive en `MobileMenuProvider` (montado en `AppShell`) para que `Navbar` y `Sidebar` queden sincronizados sin eventos globales.
- Fallback defensivo: si `showModal()`/`close()` no están disponibles o fallan (por ejemplo en jsdom), se usa el atributo `open` y se sincroniza el contexto igual.
- Enlaces reales con `Link` para rutas y `<a href="#...">` para las anclas del home; sin librerías nuevas.
- La animación de entrada respeta `prefers-reduced-motion`; el cierre es inmediato y nativo.

## Tareas
- [x] Crear rama `feature/ISS-230-navegacion-rutas-dialog`.
- [x] Consultar `modern-web-guidance` y aplicar las guías (`navigation-drawer`, `dialog`, `navbar`).
- [x] Crear `MobileMenuContext` y montarlo en `AppShell`.
- [x] Actualizar `Navbar` para abrir el menú y navegar con `Link`.
- [x] Convertir `Sidebar` a `<dialog>` nativo con enlaces reales y `aria-current`.
- [x] Agregar estilos del diálogo y backdrop en `globals.css`.
- [x] Actualizar y ampliar tests.
- [x] Verificar en móvil 390×844 y escritorio 1280×800.
- [x] Ejecutar `npx tsc --noEmit` y `npm run lint && npm test && npm run build`.

## Verificación
- Gate local: `npx tsc --noEmit` OK, `npm run lint` OK, `npm test` 17 suites / 87 tests OK, `npm run build` OK (todas las rutas estáticas y 19 slugs SSG).
- Móvil 390×844: el botón hamburguesa expone `aria-haspopup="dialog"`, `aria-expanded` pasa de `false` a `true`, el `<dialog>` se abre con `showModal()` (`:modal` verdadero), foco inicial en "Cerrar panel", `scrollWidth` 390.
- Cierre: Escape cierra y sincroniza `aria-expanded="false"`; clic en el backdrop cierra; elegir un enlace cierra el menú y navega a la ruta real; cambiar de ruta también cierra.
- Home: "En esta página" muestra solo las anclas `#hero`, `#problemas` y `#contacto`; en `/como-trabajo` se oculta y la ruta activa queda marcada con `aria-current="page"`.
- Menú: 9 enlaces internos reales (`/`, `/servicios`, `/problemas`, `/como-trabajo`, `/sobre-mi`, `/preguntas-frecuentes`, `/tecnologias`, `/contacto`, `/login`) más WhatsApp y GitHub; sin referencias a Popover API en el código.
- Escritorio 1280×800: botón hamburguesa oculto (`display: none`), diálogo cerrado, `scrollWidth` 1 275, navegación de escritorio con `aria-current`.
- Sin deploy a Vercel.

## Quality Gate Determinista
`npx tsc --noEmit && npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel.
- Al cerrar, actualizar `documentacion/ISSUES.md` y guardar memoria en ECC Memory Vault.
