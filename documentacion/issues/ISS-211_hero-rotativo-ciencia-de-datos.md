# ISS-211: Titular Rotativo de 4 Frases y Copy Refinado en el Hero

## Resumen
Implementar un titular `H1` rotativo en el Hero con las 4 frases de valor elegidas (voseo argentino uniforme, transición GPU serena cada ~3.8 s y altura fija sin saltos en 9:16), acompañado del subtítulo *"Ciencia de Datos aplicada a tu negocio"* y la descripción *"Sin soluciones genéricas..."*.

## Contexto y Motivación
- El usuario quiere comunicar de entrada cuatro beneficios directos al dueño de negocio: decidir con números reales, aumentar ganancias, disminuir costos y dejar atrás el papel o el Excel.
- Para evitar el estrés visual de 2.5 s y los saltos de layout (CLS) en pantallas móviles 9:16 de 360px, se reserva altura fija para el `H1`, se usa un ritmo legible (~3.8 s) y se extrae el rotador a un Client Component ligero para mantener `HeroSection.tsx` limpio.
- Se debe respetar `prefers-reduced-motion` y `animationsEnabled` de `AppContext`, además de mantener accesibilidad sin ruido para lectores de pantalla.

## Skills Obligatorios a Consultar Antes de Codificar
- `modern-web-guidance` (`motion`, `improve-text-layout-and-legibility`)

## Especificación Funcional y Visual
1. **Rotador `src/components/home/HeroHeadlineRotator.tsx` (`"use client"`):**
   - Frases en orden:
     1. `Decidí con números reales, no a ojo.` (visible en SSR e inicial)
     2. `Aumentá tus ganancias.`
     3. `Disminuí tus costos.`
     4. `Dejá el papel y el Excel.`
   - Intervalo: `3800 ms` por frase, transición de salida/entrada de `280 ms` usando solo `opacity` y `transform` (`translateY`).
   - Altura fija reservada (`min-h-[2.4em]`) para evitar cualquier salto vertical de los botones o del comparador en 9:16.
   - Si `prefers-reduced-motion: reduce` o `!animationsEnabled`, permanece fijo en la primera frase (`Decidí con números reales, no a ojo.`).
   - Pausa automática en hover/focus y control discreto accesible de pausa/reanudación (`aria-label`) para cumplir WCAG 2.2.2 (*Pause, Stop, Hide*).
2. **Copy actualizado en `src/components/home/HeroSection.tsx`:**
   - **Subtítulo:** `Ciencia de Datos aplicada a tu negocio`
   - **Descripción:** `Sin soluciones genéricas: cada caso requiere atención particular para ordenar tus datos, armar tableros simples y automatizar tareas.`
   - Mantener intactos los 2 CTAs (`Contame tu problema por WhatsApp` y `Ver qué puedo mejorar en tu negocio`) y `<DataDecisionPreview />`.
3. **Tests (`src/__tests__/components/HeroSection.test.tsx`):**
   - Verificar titular inicial, rotación automática con fake timers, pausa / `animationsEnabled: false`, nuevo subtítulo/descripción y enlaces válidos.

## Archivos a Modificar / Crear
- [NEW] `src/components/home/HeroHeadlineRotator.tsx`
- [MODIFY] `src/components/home/HeroSection.tsx`
- [MODIFY] `src/__tests__/components/HeroSection.test.tsx`
- [MODIFY] `documentacion/ISSUES.md` — registrar cierre al completar.

## Tareas
- [x] Consultar `modern-web-guidance` (`motion`) para WCAG 2.2.2 y transición GPU.
- [x] Crear `HeroHeadlineRotator.tsx` con altura reservada en 9:16, voseo uniforme y pausa accesible.
- [x] Integrar `HeroHeadlineRotator.tsx`, el nuevo subtítulo y la descripción en `HeroSection.tsx`.
- [x] Actualizar y ampliar `src/__tests__/components/HeroSection.test.tsx`.
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
