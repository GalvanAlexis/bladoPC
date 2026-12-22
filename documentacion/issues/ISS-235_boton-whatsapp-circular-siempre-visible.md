# ISS-235: Botón flotante circular de WhatsApp siempre visible con mensaje estándar

## Resumen
Convertir el botón flotante inferior de WhatsApp (`WhatsAppStickyCTA`) en un botón únicamente circular con el logotipo de WhatsApp, visible de forma permanente en todas las secciones y rutas, apuntando a un mensaje estándar para iniciar conversación.

## Contexto y Motivación
- Actualmente `src/components/WhatsAppStickyCTA.tsx` y `src/app/globals.css` muestran una barra completa con texto `"Consultar por WhatsApp"` en móvil (`width: 100%`) y una píldora con texto en escritorio (`>= 768px`).
- Además, `WhatsAppStickyCTA` usa `IntersectionObserver` para ocultarse cuando están visibles `#hero` o `#contacto` (`data-visible="false"`).
- El usuario solicitó que el botón inferior esté **siempre visible**, sea **únicamente circular con el logo** (sin texto visible) y dirija a un **mensaje estándar para iniciar conversación**.

## Alcance
- **`src/components/WhatsAppStickyCTA.tsx`:**
  - Eliminar la lógica de `IntersectionObserver` sobre `#hero` y `#contacto` para que el botón permanezca siempre visible en cualquier viewport y sección.
  - Remover el texto visible `<span>Consultar por WhatsApp</span>` para mostrar exclusivamente el icono SVG del logo de WhatsApp.
  - Conservar la accesibilidad completa: `role="region"` (`aria-label="Contacto directo por WhatsApp"`), `aria-label="Iniciar conversación por WhatsApp con BladoPC"` (o equivalente claro) y `title="Consultar por WhatsApp"` en el enlace `<a>`, manteniendo `target="_blank"` y `rel="noopener noreferrer"`.
  - Actualizar `DEFAULT_MESSAGE` a un mensaje estándar limpio para iniciar conversación (p. ej. `"Hola Blado, quiero hacerte una consulta para empezar a conversar sobre mi negocio."`).
- **`src/app/globals.css`:**
  - Rediseñar `.whatsapp-sticky-wrap` y `.whatsapp-sticky-btn` para móvil y escritorio de forma unificada:
    - Posición fija en la esquina inferior derecha (`left: auto; right: 16px; bottom: max(16px, env(safe-area-inset-bottom, 0px))`; en `>= 768px` `right: 24px; bottom: 24px`), sin fondo degradado ni barra horizontal.
    - Botón circular (`width: 56px; height: 56px; min-block-size: 56px; padding: 0; border-radius: 9999px`) con el SVG centrado (`26px`–`28px`), color `var(--whatsapp)`, icono `#ffffff`, sombra limpia y `:focus-visible` nítido.
  - Verificar que en móvil 390×844 no se solape con `PrivacyNotice` (`bottom: calc(78px + env(safe-area-inset-bottom, 0px))`) ni cubra enlaces del footer (los layouts `HomeLayout.tsx` y `PageShell.tsx` conservan margen inferior suficiente).
- **Tests (`src/__tests__/components/WhatsAppStickyCTA.test.tsx`):**
  - Verificar que el botón permanece visible incluso cuando existen elementos `#hero` o `#contacto` en el DOM.
  - Verificar que no renderiza texto visible dentro del enlace (solo el SVG decorativo `aria-hidden="true"`), mantiene `aria-label` accesible y apunta a `https://wa.me/${WHATSAPP_NUMBER}?text=...` con el mensaje estándar.

## Fuera de Alcance
- Cambios en los enlaces contextuales de WhatsApp de cada caso en `CaseFinder` (cubierto en ISS-234) o en las secciones `PageCTA` / `/contacto`.

## Archivos a Modificar / Crear
- `src/components/WhatsAppStickyCTA.tsx` — botón siempre visible, solo icono circular y mensaje estándar.
- `src/app/globals.css` — estilos unificados del botón circular flotante en esquina inferior derecha.
- `src/__tests__/components/WhatsAppStickyCTA.test.tsx` — pruebas actualizadas de visibilidad permanente, formato solo icono y URL estándar.
- `documentacion/ISSUES.md` — registro de cierre al completar.

## Decisiones Técnicas
- **Skill obligatoria:** consultar `modern-web-guidance` antes de implementar (`floating-action-button`, `focus-visible`, áreas táctiles `>= 44 px`).
- **Tamaño táctil:** 56×56 px cumple holgadamente el mínimo WCAG de 44×44 px y queda por debajo del borde inferior de `PrivacyNotice` (`78px`), evitando colisiones visuales en móvil 390×844.
- **Independencia:** puede implementarse antes, después o en paralelo a ISS-234 sin conflictos de archivos (salvo estilos en secciones distintas de `src/app/globals.css`).

## Tareas
- [ ] Crear rama `feature/ISS-235-boton-whatsapp-circular`.
- [ ] Consultar `modern-web-guidance`.
- [ ] Actualizar `src/components/WhatsAppStickyCTA.tsx` (visibilidad permanente, solo logo, mensaje estándar).
- [ ] Actualizar `.whatsapp-sticky-wrap` y `.whatsapp-sticky-btn` en `src/app/globals.css`.
- [ ] Actualizar `src/__tests__/components/WhatsAppStickyCTA.test.tsx`.
- [ ] Verificar en móvil 390×844 y escritorio 1280×800 en `/`, `/servicios` y `/contacto` (visibilidad permanente, sin solapamiento con `PrivacyNotice` ni footer, foco visible y contraste).
- [ ] Ejecutar `npx tsc --noEmit && npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npx tsc --noEmit && npm run lint && npm test && npm run build`

## Notas
- No hacer deploy a Vercel sin solicitud explícita.
- Al cerrar, actualizar `documentacion/ISSUES.md` y registrar en Engram.
