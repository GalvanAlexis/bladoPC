# ISS-239: Solo el logo circular de WhatsApp conserva el verde de marca

## Resumen
Quitar el verde de todos los elementos excepto el logo circular flotante de WhatsApp: los enlaces contextuales de WhatsApp pasan a rojo de la paleta y se eliminan los tokens `--wa-text` verdes.

## Contexto y Motivación
- Feedback de Blado tras ISS-238: "hay exceso de verde, solo el logo de WhatsApp debe ser verde, lo demás es blanco, dorado y rojo".
- La paleta acotada de ISS-236 es blanco, dorado y rojo; el verde de marca (`#25d366`) queda reservado exclusivamente al botón circular flotante.

## Decisiones de Diseño
- **Verde solo en el logo flotante:** se conservan `--whatsapp` y `--whatsapp-hover` para `.whatsapp-sticky-btn`. Nada más usa verde.
- **Enlace contextual `.link-whatsapp`:** hereda el rojo de conversión (`var(--red-text)`), con subrayado en `color-mix` del mismo rojo; el foco sigue en dorado (`--accent`).
- **Tokens:** se eliminan `--wa-text` de ambos temas por quedar sin uso.
- **Contraste:** `--red-text` ya cumple AA sobre blanco (`#b91c1c`) y sobre superficie oscura (`#fca5a5`).

## Archivos a Modificar
- `src/app/globals.css` — quitar `--wa-text`; `.link-whatsapp` en rojo.
- `src/__tests__/components/IdentityVisual.test.tsx` — actualizar expectativas y verificar que el único verde es el logo.
- `documentacion/ISSUES.md` — registro.

## Tareas
- [x] Crear rama `fix/ISS-239-solo-logo-whatsapp-verde`.
- [x] Consultar `modern-web-guidance` antes de codificar.
- [x] Quitar `--wa-text` y pasar `.link-whatsapp` a rojo.
- [x] Actualizar tests de identidad visual.
- [x] `npm run lint && npm test && npm run build`.
- [ ] Commit, PR, merge a `master` y `git pull`.
- [ ] Registrar aprendizaje en ECC Memory Vault.

## Restricciones
- No usar Playwright hasta que Blado lo indique.
- No hacer deploy a Vercel sin pedido explícito.

## Quality Gate Determinista
`npm run lint && npm test && npm run build` en verde.
