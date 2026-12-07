# ISS-213: Ajuste de Frase Principal e Intervalo del Rotador Hero

## Resumen
Reemplazar la primera frase del rotador Hero (`Decidí con números reales, no a ojo.`) por `Analizá tus datos.` y ampliar el intervalo de rotación de `3000 ms` a `4500 ms` para una lectura más pausada.

## Archivos a Modificar
- [MODIFY] `src/components/home/HeroHeadlineRotator.tsx`
- [MODIFY] `documentacion/ISSUES.md`

## Tareas
- [x] Actualizar `HEADLINE_PHRASES[0]` a `'Analizá tus datos.'`.
- [x] Aumentar `ROTATION_INTERVAL_MS` a `4500`.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
