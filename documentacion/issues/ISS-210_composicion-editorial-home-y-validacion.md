# ISS-210: Rediseño Compositivo del Home — Romper Tarjetas Repetidas

## Resumen
Reestructurar la composición de las secciones del Home (`ServicesSection`, `AboutSection`, `SkillsSection`, `FAQSection`, `ContactSection`) para eliminar la plantilla repetitiva de "barra + eyebrow uppercase + 3 tarjetas iguales", alternando formatos editoriales con ritmo visual claro en 9:16 y escritorio.

## Contexto y Motivación
- Aunque se cambie la paleta, si todas las secciones siguen usando la misma grilla de 3 tarjetas `.skill-card` y el mismo bloque de título, el sitio seguirá pareciendo generado con una plantilla de IA.
- Siguiendo `frontend-design`, cada sección debe tener una estructura visual acorde a su función narrativa, manteniendo una lectura cómoda y obvia para un adulto en móvil.

## Diseño Compositivo por Sección
1. **Qué mejora en tu negocio (`ServicesSection.tsx`):**
   - Abandonar las 3 tarjetas iguales: usar una **lista editorial numerada (`01`, `02`, `03`)** con líneas divisorias finas de `1px`, titulares en fuente Display y resumen de impacto concreto a la vista.
   - Presentar **"Cómo trabajamos en 3 pasos"** sobre una **banda de tinta oscura (`.band-ink`)** para cortar la lectura vertical y dar contraste visual fuerte.
2. **Quién está detrás y Propósito (`AboutSection.tsx`):**
   - Composición editorial en dos columnas asimétricas:
     - Izquierda: ficha concisa de formación y experiencia (ISFDyT N.º 57, 2.º año aprobado y último año en curso, experiencia en producción, links GitHub/LinkedIn).
     - Derecha: bloque **Manifiesto sobre el futuro de Argentina y la humanidad** con tipografía Display de cita destacada y borde lateral firme.
3. **Capacidades aplicadas (`SkillsSection.tsx`):**
   - Reemplazar las 3 tarjetas `.skill-card` por **filas técnicas tipo ficha de cuaderno/especificación** (Área -> Problema real -> Resultado -> Herramientas en monospace), limpias y escaneables en 360px de ancho.
4. **Preguntas frecuentes y Contacto (`FAQSection.tsx`, `ContactSection.tsx`):**
   - Eliminar el bloque eyebrow `FAQ` / `CONTACTO` decorativo y usar encabezados directos con acordeón limpio de líneas finas (`border-bottom: 1px solid`) en FAQ.
   - En `ContactSection.tsx`, reemplazar las 3 cajas grises iguales por un cierre editorial limpio con el botón principal de WhatsApp, teléfono `+54 2241 567142`, ubicación, correo y redes bien ordenados.

## Archivos a Modificar
- [MODIFY] `src/components/home/ServicesSection.tsx`
- [MODIFY] `src/components/home/AboutSection.tsx`
- [MODIFY] `src/components/home/SkillsSection.tsx`
- [MODIFY] `src/components/home/FAQSection.tsx`
- [MODIFY] `src/components/home/ContactSection.tsx`
- [MODIFY] `src/app/globals.css` — limpiar `.skill-card` si queda en desuso en el Home o ajustar estilos editoriales.
- [NEW] `src/__tests__/components/HomeEditorialSections.test.tsx` — validar composición editorial, 3 pasos, manifiesto, enlace a `/servicios` y acordeón FAQ sin mención a reparación de PC.

## Tareas
- [x] Consultar `frontend-design` y `modern-web-guidance` (`accordion`).
- [x] Rediseñar `ServicesSection.tsx` (lista editorial + banda oscura de 3 pasos).
- [x] Rediseñar `AboutSection.tsx` (ficha + manifiesto destacado).
- [x] Rediseñar `SkillsSection.tsx` (fichas técnicas horizontales sin tarjetas clonadas).
- [x] Rediseñar `FAQSection.tsx` y `ContactSection.tsx` eliminando ruido repetitivo.
- [ ] Verificar visualmente en 9:16 vertical (`360x640` / `390x844`) y escritorio (`1280x800`).
- [x] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
