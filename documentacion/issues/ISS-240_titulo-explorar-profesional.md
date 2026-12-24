# ISS-240: Título profesional en el bloque "Explorar" y tarjetas reducidas a Servicios y Preguntas frecuentes

## Resumen
Reemplazar el título del bloque de teasers del home ("Seguí por donde te sirva / Cada tema tiene su propia página") por uno profesional, sacar las tarjetas redundantes (Problemas frecuentes, Cómo trabajo, Sobre mí, Tecnologías) y dar más visualización a la tarjeta de Preguntas frecuentes.

## Contexto y Motivación
- Blado no le gusta el copy actual del bloque "Explorar" y considera las tarjetas redundantes: "Problemas frecuentes" ya está arriba en la sección de problemas, y "Cómo trabajo", "Sobre mí" y "Tecnologías" ya están en el menú desplegable (Sidebar).
- "Preguntas frecuentes" debe destacar más en el home.

## Decisiones de Diseño
- **Nuevo título:** kicker "Explorar", título "Servicios y respuestas frecuentes", descripción "El catálogo de soluciones y las dudas frecuentes para decidir por dónde seguir."
- **Tarjetas restantes:** solo `/servicios` y `/preguntas-frecuentes`. Las demás rutas siguen disponibles en el menú desplegable y en la navegación de páginas propias.
- **Preguntas frecuentes destacada:** la tarjeta `/preguntas-frecuentes` se marca como `featured` y muestra una vista previa de las primeras preguntas (`¿Qué necesito tener para empezar?`, `¿Cuánto tarda?`, `¿Cómo se mide el resultado?`), con estilo de tarjeta más prominente (borde `--accent`, padding mayor). Se conservan los enlaces de las demás preguntas dentro de la tarjeta.
- **Sidebar:** sin cambios; "Cómo trabajo", "Sobre mí" y "Tecnologías" permanecen en el menú desplegable.

## Archivos a Modificar
- `src/data/home-teasers.ts` — quedan solo dos teasers; el de preguntas frecuentes lleva `featured: true`.
- `src/components/home/HomeTeasers.tsx` — nuevo título, render de tarjeta destacada con preview de preguntas.
- `src/__tests__/components/HomeLayout.test.tsx` — nuevas expectativas del título y de las tarjetas.
- `documentacion/ISSUES.md` — registro.

## Tareas
- [x] Crear rama `feature/ISS-240-titulo-explorar-profesional`.
- [x] Consultar `modern-web-guidance` antes de codificar.
- [x] Cambiar el título del bloque y restringir las tarjetas.
- [x] Destacar la tarjeta de preguntas frecuentes con preview.
- [x] Actualizar tests.
- [x] `npm run lint && npm test && npm run build`.
- [x] Commit, PR, merge a `master` y `git pull`.
- [x] Registrar aprendizaje en ECC Memory Vault.

## Restricciones
- No usar Playwright hasta que Blado lo indique.
- No hacer deploy a Vercel sin pedido explícito.

## Quality Gate Determinista
`npm run lint && npm test && npm run build` en verde.
