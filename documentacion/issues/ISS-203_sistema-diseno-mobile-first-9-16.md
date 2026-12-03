# ISS-203: Sistema Visual Mobile-First (9:16) y Anti-Genérico

## Resumen
Rediseñar el sistema visual de la landing (`src/app/globals.css`, `HomeLayout.tsx`, `Navbar.tsx`, `Sidebar.tsx`) priorizando pantallas móviles verticales 9:16 y accesibilidad cognitiva para adultos no familiarizados con la tecnología, eliminando efectos pesados y estética genérica de IA.

## Contexto y Motivación
- El 99.9% del tráfico proviene de dispositivos móviles en formato vertical 9:16.
- El público objetivo son dueños de negocios pequeños y medianos, en muchos casos adultos con poca familiaridad digital: necesitan tipografía legible, alto contraste, botones grandes y guía visual obvia sin depender de hover, modales ocultos ni gestos complejos.
- Se debe respetar la guía `frontend-design` (evitar tarjetas genéricas idénticas, gradientes púrpura/azul, sombras repetitivas, labels uppercase decorativos y flechas/puntos arbitrarios) junto con `modern-web-guidance` y `views-pro-style`.

## Skills Obligatorios a Consultar Antes de Codificar
- `frontend-design` (`C:\Users\PC Blado\.gemini\config\skills\frontend-design\SKILL.md`)
- `modern-web-guidance` (`.agents/skills/modern-web-guidance/SKILL.md` — ejecutar `npx -y modern-web-guidance@latest search ...`)
- `views-pro-style` (`.agents/skills/views-pro-style/SKILL.md`)

## Lineamientos de Diseño
1. **Paleta y Contraste (4–6 tokens):** Fondo limpio con alto contraste legible bajo luz de día en celular (evaluar modo claro legible por defecto o contraste reforzado en oscuro, evitando grises apagados `#6b7280` sobre oscuro). Un único acento editorial firme y un verde reservado exclusivamente para WhatsApp.
2. **Móvil 9:16 Primero:**
   - Cuerpo de texto mínimo `16px` (`1rem`), interlineado `1.6`, longitud de línea cómoda (< 75ch en escritorio, margen generoso en 360px–430px).
   - Todos los botones y enlaces principales con área táctil mínima de `48px` de altura y texto explícito (ej. `"Escribir por WhatsApp"`).
   - Eliminar `CursorGlow.tsx`, `ParallaxDecor.tsx`, videos en autoplay (`/video/bad-day.mp4`, `/video/Mind-explosion.mp4`) y overlays con `backdrop-filter: blur()`.
   - Evitar información crítica escondida dentro de modales o tarjetas que requieren clic para revelarse si no es evidente que son interactivas.
3. **WhatsApp Siempre Visible y Seguro:**
   - Implementar un acceso directo persistente y discreto a WhatsApp en móvil (botón flotante o barra inferior con `padding-bottom` seguro para que nunca tape el contenido ni el footer).
4. **Escritorio Coherente:**
   - Grid editorial asimétrico o en columnas claras que mantenga la jerarquía sin caer en el patrón genérico de 3 tarjetas centradas iguales.

## Archivos a Modificar / Eliminar
- [MODIFY] `src/app/globals.css` — tokens de color acotados, tipografía base móvil, botones `>= 48px`, eliminación de glassmorphism costoso.
- [MODIFY] `src/components/home/HomeLayout.tsx` — estructura limpia sin `CursorGlow` ni `ParallaxDecor`, con componente de WhatsApp persistente.
- [MODIFY] `src/components/Navbar.tsx` — logo **BladoPC**, navegación directa clara en escritorio y menú móvil simple con labels en español comprensibles para no técnicos.
- [MODIFY] `src/components/Sidebar.tsx` — enlaces directos a secciones clave + botón destacado a WhatsApp.
- [NEW] `src/components/WhatsAppStickyCTA.tsx` — CTA persistente accesible y no intrusivo en 9:16 y desktop.
- [MODIFY] `src/lib/AppContext.tsx` y `src/app/layout.tsx` — tema claro editorial por defecto (`blado-light`), soporte `blado-dark` y `useSyncExternalStore` sin re-renders en efecto.
- [MODIFY] `src/components/AppShell.tsx` — reubicar aviso de privacidad por encima del sticky CTA móvil.
- [MODIFY] `src/components/home/HeroSection.tsx` y `src/components/home/ServicesSection.tsx` — retirar videos en autoplay (`/video/bad-day.mp4`, `/video/Mind-explosion.mp4`).
- [DELETE] `src/components/home/CursorGlow.tsx`, `src/components/home/ParallaxDecor.tsx`, `src/components/home/ScrollBackground.tsx`.

## Tareas
- [x] Consultar `modern-web-guidance` para layout mobile-first, `sticky` bottom CTA seguro (`env(safe-area-inset-bottom)`) y contraste accesible.
- [x] Definir paleta final de 4–6 tokens en `globals.css` siguiendo `frontend-design`.
- [x] Refactorizar `Navbar.tsx`, `Sidebar.tsx` y `HomeLayout.tsx` para flujo rápido y claro en 9:16.
- [x] Implementar `WhatsAppStickyCTA.tsx` con área táctil `>= 48px`, `aria-label` claro y mensaje prearmado contextual.
- [ ] Verificar visualmente en viewport 360x640 / 390x844 (9:16) y 1280x800 (desktop).
- [x] Ejecutar `npm test && npm run build`.

## Quality Gate Determinista
`npm test && npm run build`
