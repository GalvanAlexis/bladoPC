# ISS-236: Paleta acotada blanco, dorado y rojo con mejoras de UI/UX

## Resumen
Migrar todo el sistema visual de BladoPC a una paleta de tres colores —blanco primario (60 %), dorado secundario (30 %) y rojo terciario (10 %)— en tema claro y oscuro, eliminar verdes, ámbar y rosas heredados, y aplicar mejoras puntuales de accesibilidad y consistencia en botones, filtros, bordes interactivos y estados activos.

## Contexto y Motivación
- El sistema visual actual (`src/app/globals.css`) mezcla verde bosque (`#1b4d3e`), ámbar cobre (`#b45309`), verde WhatsApp (`#15803d`), badges verde/amarillo/rojo y restos rosas del legado Lumina (`.lum-*` con `#b87676`, `#8a5252`, `#d49494`), además de colores de filtros y hover hardcodeados (`#22c55e`, `#eab308`, `#ef4444`, `rgba(225, 29, 72, 0.25)`).
- El usuario pidió una paleta acotada a **tres colores**: blanco primario (60 %), dorado secundario (30 %) y rojo terciario (10 %).
- Varias reglas muertas (`.lum-*`, `.servicio-card`, `.servicio-modal`, `.servicios-filter-btn`, etc.) no se usan en ningún componente y arrastran colores ajenos a la nueva identidad.
- Hay bordes interactivos con contraste insuficiente (`--border` sobre blanco = 1.42:1), un token `--card-shadow` referenciado pero no definido, y estados activos indicados solo con color.

## Decisiones de Diseño
- **Roles de color:**
  - **Blanco (60 %):** fondo, superficies, tarjetas y lienzo (`--background: #ffffff`, `--surface: #ffffff`, `--surface-2: #faf6ec` como blanco cálido derivado del dorado).
  - **Dorado (30 %):** acento estructural y de navegación. Claro: `--accent: #8a6a0a` (5.06:1 sobre blanco, texto blanco 5.06:1), `--accent-hover: #6f5506`, `--accent-warm: #8f5e00`. Oscuro: `--accent: #e8c56a` (11.4:1), `--accent-hover: #f0d68a`, `--accent-fg: #12100c`.
  - **Rojo (10 %):** acción principal de conversión y énfasis. Claro: `--red: #b91c1c` (blanco sobre rojo 6.47:1), `--red-hover: #991b1b`. Oscuro: `--red: #c81e1e` (5.74:1), `--red-hover: #dc2626`, `--red-text: #fca5a5`.
  - **Neutros cálidos de tinta** para texto (`#1a1612`, `#3d342a`, `#6b5f4d` en claro; `#fbf7ee`, `#e3d9c4`, `#b5a88f` en oscuro), todos con contraste AA superior a 5.7:1.
- **Botones:** `.btn-primary` dorado con texto blanco; `.btn-whatsapp` rojo con texto blanco; `.btn-secondary` blanco con borde `--border-strong` (`#9c8138`, 3.74:1) y hover dorado.
- **Badges de complejidad:** simple = dorado suave (texto `#6f5506` sobre tinte dorado, 6.19:1); media = dorado sólido con texto blanco (5.06:1); compleja = rojo sólido con texto blanco (6.47:1). En oscuro se invierten las luminancias manteniendo AA. Siempre acompañados de etiqueta textual, nunca solo color.
- **Errores:** tokens propios `--error-bg`, `--error-text`, `--error-border` en lugar de reutilizar el badge de complejidad.
- **Filtros:** nueva clase `.catalog-filter-btn` con `aria-pressed` como estado visible (borde, fondo y color) y foco visible; reemplaza estilos inline duplicados en `ServiciosCatalogo` y `CaseFinder`.
- **Navegación:** los enlaces activos de `Navbar` suman subrayado inferior además del color; botones de menú, tema e "Inicio" usan `--border-strong` para cumplir contraste no textual (3:1).
- **Metadatos:** agregar `<meta name="color-scheme" content="light dark">` en `layout.tsx` para evitar destellos de tema según `modern-web-guidance`.
- **Limpieza:** eliminar todo bloque CSS muerto con colores heredados (`.lum-*`, `.servicio-card`, `.servicio-modal`, `.servicios-filter-btn`, `.skill-card`, `.status-dot`, `.section-divider`, `.custom-scrollbar`, `.chart-*`, animaciones sin uso) y conservar solo lo que usan los componentes.

## Archivos a Modificar
- `src/app/globals.css` — tokens de color claro/oscuro, botones, badges, filtros, bordes, sombras, overlays y limpieza de CSS muerto.
- `src/app/layout.tsx` — meta `color-scheme`.
- `src/components/Navbar.tsx` — bordes interactivos con `--border-strong`, indicador de enlace activo con subrayado.
- `src/components/servicios/ServiciosCatalogo.tsx` — filtros con `.catalog-filter-btn`.
- `src/components/home/CaseFinder.tsx` — chips de perfil con `.catalog-filter-btn` e input con borde `--border-strong`.
- `src/components/home/HomeTeasers.tsx` — feedback de hover en tarjetas.
- `src/components/home/HeroHeadlineRotator.tsx` — subrayado del botón de pausa con `--border-strong`.
- `src/components/mi-panel/LogoutButton.tsx` — mensaje de error en `--red-text`.
- `src/app/login/page.tsx` — bordes de inputs con `--border-strong` y bloque de error con tokens `--error-*`.
- `src/__tests__/components/IdentityVisual.test.tsx` — tests de paleta blanco/dorado/rojo, ausencia de colores heredados y contrastes AA.
- `documentacion/ISSUES.md` — registro de cierre.

## Tareas
- [x] Crear rama `feature/ISS-236-paleta-blanco-dorado-rojo`.
- [x] Consultar `modern-web-guidance` (`color`, `dark-mode`, `css`, `accessibility`) antes de codificar.
- [x] Rediseñar tokens claro/oscuro en `src/app/globals.css` con la tríada blanco/dorado/rojo y contrastes AA verificados.
- [x] Limpiar bloques CSS muertos y colores hardcodeados fuera de la paleta.
- [x] Unificar botones, filtros, badges, bordes interactivos y estados activos.
- [x] Agregar meta `color-scheme` y ajustar componentes afectados.
- [x] Ampliar `IdentityVisual.test.tsx` con verificación de paleta, contrastes y ausencia de colores heredados.
- [x] Ejecutar `npm run lint && npm test && npm run build`.
- [x] Commit, PR, merge a `master`, volver a `master` y `git pull` (sin deploy).
- [x] Registrar aprendizaje de cierre en ECC Memory Vault.

## Resultado
- Quality gate: lint sin errores; 19 suites / 112 tests en verde; build de Next.js 16.2.6 compilado y con 33 páginas estáticas generadas.
- Verificación visual manual pendiente a cargo de Blado con `npm run dev`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`

## Notas
- Verificación visual manual a cargo de Blado con `npm run dev` (sin Playwright, según pedido explícito).
- No hacer deploy a Vercel sin solicitud explícita.
