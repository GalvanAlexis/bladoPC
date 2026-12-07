# ISS-208: Identidad Cuaderno Científico, Tipografía Editorial y Limpieza de WhatsApp

## Resumen
Transformar el sistema visual plano actual en una identidad **Cuaderno Científico / Editorial (Opción A)**: tipografía Display serif combinada con sans legible y monospace tabular, paleta cálida de alto contraste con banda oscura de corte, textura sutil de grilla milimetrada CSS y reducción de botones de WhatsApp repetidos.

## Contexto y Motivación
- El diseño actual abusa de superficies planas uniformes, repite exactamente el mismo encabezado en cada sección y muestra WhatsApp hasta 6 veces en una misma visita.
- La mezcla editorial (Display serif + Sans legible + Mono tabular) proyecta rigor científico y criterio artesanal, alejándose por completo del aspecto genérico hecho con IA.
- Debe mantenerse cómodo de leer para adultos no técnicos en móvil vertical 9:16 bajo luz de día.

## Skills Obligatorios a Consultar Antes de Codificar
- `frontend-design` (`C:\Users\PC Blado\.gemini\config\skills\frontend-design\SKILL.md`)
- `modern-web-guidance` (`.agents/skills/modern-web-guidance/SKILL.md` — `scroll-position-aware-elements`, `shrinking-header-on-scroll`)

## Especificación Visual
1. **Tipografía (`src/app/layout.tsx` + `src/app/globals.css`):**
   - Display titulares (`h1`, `h2` destacados): `Fraunces` (via `next/font/google`, peso 600–700).
   - Cuerpo de lectura: `Geist` / `Plus_Jakarta_Sans` (`16px` base, `line-height: 1.65`).
   - Datos, números e índices: `Geist_Mono` con `font-variant-numeric: tabular-nums`.
2. **Paleta Cuaderno Científico (6 tokens):**
   - `--background`: `#F5F2EB` (papel técnico cálido) con grilla milimetrada CSS sutil (`1px`, opacidad mínima).
   - `--surface`: `#FFFFFF` y `--surface-2`: `#EBE6DA`.
   - `--ink-band`: `#131A22` (tinta profunda para bandas de contraste editorial).
   - `--foreground`: `#15181C` y `--foreground-2`: `#333B46`.
   - `--accent`: `#1B4D3E` (verde bosque técnico, serio y distintivo) / `--accent-warm`: `#B45309` (ámbar cobre para anotaciones de datos).
   - `--whatsapp`: `#15803D` (reservado únicamente para los 2 puntos de conversión principales).
3. **Regla Anti-Spam de WhatsApp:**
   - Quitar el botón verde de `Navbar.tsx` (dejar navegación limpia) y quitar el botón duplicado del cierre de `ServicesSection.tsx`.
   - Convertir `WhatsAppStickyCTA.tsx` en un acceso contextual que aparece discretamente en móvil solo tras superar el Hero y se oculta al llegar a `#contacto` (manteniendo el rol/link accesible para tests).
   - Dejar WhatsApp explícito solo en **Hero**, **Contacto** y el acceso contextual en scroll.

## Archivos a Modificar / Eliminar
- [MODIFY] `src/app/layout.tsx` — cargar fuente Display serif en `next/font/google`.
- [MODIFY] `src/app/globals.css` — nuevos tokens, grilla milimetrada sutil, banda oscura `.band-ink`, tipografía editorial y estilos de scroll-aware CTA.
- [MODIFY] `src/components/Navbar.tsx` — quitar botón verde redundante y refinar estilo editorial al hacer scroll.
- [MODIFY] `src/components/home/HeroSection.tsx` — añadir textura `.notebook-grid` sutil.
- [MODIFY] `src/components/home/ServicesSection.tsx` — retirar botón WhatsApp duplicado.
- [MODIFY] `src/components/WhatsAppStickyCTA.tsx` — mostrar discretamente solo fuera del Hero/Contacto en móvil.
- [DELETE] `public/video/bad-day.mp4` y `public/video/Mind-explosion.mp4` — eliminar archivos huérfanos (~2.8 MB).

## Tareas
- [x] Consultar `modern-web-guidance` (`scroll-position-aware-elements`, `shrinking-header-on-scroll`).
- [x] Configurar fuentes Display + Sans + Mono en `src/app/layout.tsx` y `globals.css`.
- [x] Aplicar nueva paleta, banda de tinta y textura sutil en `globals.css`.
- [x] Limpiar repetición de WhatsApp en `Navbar.tsx`, `ServicesSection.tsx` y volver scroll-aware a `WhatsAppStickyCTA.tsx`.
- [x] Eliminar videos huérfanos en `public/video/`.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
