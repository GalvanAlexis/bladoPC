# ISS-206: Documentación Técnica, README y Cobertura de Tests

## Resumen
Actualizar `Readme.md`, `documentacion/arquitectura.md` y `documentacion/ISSUES.md` para reflejar fielmente el nuevo posicionamiento de **BladoPC** y el stack real vigente, y sumar tests unitarios que cubran los componentes y utilidades clave del rebranding.

## Contexto y Motivación
- `Readme.md` actualmente menciona dependencias y rutas obsoletas (`Framer Motion`, `@xyflow/react`, `/timba`, `/biblioteca`) y describe el asistente de reparación de PC eliminado en `ISS-202`.
- Aumentar la confianza técnica del repositorio frente a eventuales revisores o reclutadores con documentación honesta y pruebas automatizadas verdes.

## Archivos a Modificar / Crear
- [MODIFY] `Readme.md` — actualizar descripción del proyecto, stack real (Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase + Prisma), estructura de rutas, guía de entorno y explicación de la arquitectura híbrida Prisma/Supabase.
- [MODIFY] `documentacion/arquitectura.md` — actualizar diagrama y flujo sin `/chat` ni reparación de PC.
- [MODIFY] `documentacion/ISSUES.md` — registrar el cierre de `ISS-202` a `ISS-206` y estado del roadmap.
- [NEW / MODIFY] `src/__tests__/components/HomeSections.test.tsx` (o pruebas por componente) — verificar renderizado accesible, ausencia de textos de reparación de PC y presencia de enlaces válidos de WhatsApp en Hero/Contacto/Sticky CTA.
- [MODIFY] `src/lib/markdown.ts` y `src/__tests__/lib/markdown.test.ts` — evaluar si `markdown.ts` queda en desuso tras eliminar `/chat` y depurar si corresponde.

## Tareas
- [x] Actualizar `Readme.md` y `documentacion/arquitectura.md`.
- [x] Agregar tests de componentes para validar la nueva landing y CTAs de WhatsApp.
- [x] Limpiar o actualizar `markdown.ts` si ya no tiene consumidores en producción.
- [x] Ejecutar `npm run lint`, `npm test` y `npm run build` verificando 100% en verde.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
