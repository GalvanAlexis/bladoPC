# ISS-241: El nuevo favicon también se usa como og:image del link compartido

## Resumen
Reemplazar `public/og-image.png` por el nuevo favicon `public/icono.png`, de modo que la imagen de los metadatos compartidos (Open Graph y Twitter) sea el mismo que el favicon de la web.

## Contexto y Motivación
- Blado adjuntó un nuevo favicon (`public/icono.png`) y pidió que ese mismo archivo también aparezca en los metadatos del link compartido.

## Decisiones de Diseño
- `public/og-image.png` se reemplaza por el contenido de `public/icono.png` (mismo archivo, una sola copia).
- `src/app/layout.tsx` no cambia: los metadatos de Open Graph y Twitter siguen apuntando a `https://bladopc.vercel.app/og-image.png`.

## Archivos a Modificar
- `public/og-image.png` - reemplazado por el nuevo favicon.
- `documentacion/ISSUES.md` - registro.

## Tareas
- [ ] Crear rama `fix/ISS-241-og-image-nuevo-favicon`.
- [ ] Consultar `modern-web-guidance` antes de codificar.
- [ ] Reemplazar `public/og-image.png` por `public/icono.png`.
- [ ] `npm run lint && npm test && npm run build`.
- [ ] Commit, PR, merge a `master` y `git pull`.
- [ ] Registrar aprendizaje en ECC Memory Vault.
- [ ] Deploy a Vercel (solicitado explícitamente).

## Restricciones
- No usar Playwright hasta que Blado lo indique.
- Deploy a Vercel solo porque Blado lo solicitó explícitamente.

## Quality Gate Determinista
`npm run lint && npm test && npm run build` en verde.
