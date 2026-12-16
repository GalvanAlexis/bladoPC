# ISS-217: Nueva Landing por Problemas y Soluciones

## Resumen
Reescribir el contenido del home para hablar de problemáticas concretas de emprendedores y PyMEs y de las soluciones que Alexis Galván puede entregar como Técnico Superior en Ciencia de Datos e IA, con secciones nuevas de "Problemas frecuentes", "Soluciones por caso" y "Cómo trabajo", sin métricas ni porcentajes inventados.

## Contexto y Motivación
- El hero rota promesas grandilocuentes que suenan a agencia de marketing y el relato está centrado en la herramienta.
- El visitante no técnico debe entender en pocos segundos qué problema se resuelve, cómo y cómo contactar.
- Toda redacción pública debe tener ortografía impecable en español (tildes, `ñ`, `¿`, `¡`) y evitar jerga innecesaria.
- Se mantiene la identidad visual "cuaderno científico" actual.

## Arquitectura de Contenido
1. **Hero:** titular orientado al problema ("Ordená los datos de tu negocio y decidí con evidencia") + subtítulo con el rol (Técnico Superior en Ciencia de Datos e IA, Chascomús y remoto) + CTA a WhatsApp y "Ver soluciones".
2. **Problemas frecuentes:** P1–P8 traducidas al día a día del dueño (ventas, costos y márgenes, caja, gestión sin datos, IA sin orden, falta de conocimiento, digitalización despareja, competencia). Sin cifras sin fuente.
3. **Soluciones por caso:** S1–S8 en formato problema → solución → entregable → cómo se mide, enlazando a `/servicios/[slug]`.
4. **Cómo trabajo:** 4 pasos honestos (charla inicial → diagnóstico con línea base → implementación → medición y ajuste).
5. **Sobre mí:** perfil real con el título **Técnico Superior en Ciencia de Datos e IA** (ISFDyT N.º 57, Chascomús), desarrollo full-stack como apoyo y el manifiesto existente.
6. **Preguntas frecuentes:** dudas del nuevo enfoque ("¿Qué necesito tener?", "¿Cuánto tarda?", "¿Cómo se mide el resultado?", "¿Trabajás fuera de Chascomús?").
7. **Contacto:** WhatsApp con mensaje precargado orientado a un problema del negocio.

## Archivos a Modificar / Crear
- [MODIFY] `src/components/home/HeroSection.tsx`
- [MODIFY] `src/components/home/HeroHeadlineRotator.tsx`
- [CREATE] `src/components/home/ProblemsSection.tsx`
- [MODIFY] `src/components/home/ServicesSection.tsx` — reemplazar por "Soluciones por caso" o dejar el componente nuevo conectado al catálogo.
- [MODIFY] `src/components/home/SkillsSection.tsx` — simplificar o fusionar con las soluciones.
- [CREATE] `src/components/home/ProcessSection.tsx` — bloque "Cómo trabajo".
- [MODIFY] `src/components/home/AboutSection.tsx`
- [MODIFY] `src/components/home/FAQSection.tsx` y `src/data/faq-data.ts`
- [MODIFY] `src/components/home/ContactSection.tsx`
- [MODIFY] `src/components/home/HomeLayout.tsx`
- [MODIFY] `src/__tests__/components/HomeEditorialSections.test.tsx` y `HeroSection.test.tsx`

## Tareas
- [ ] Crear rama `feature/ISS-217-landing-problemas-soluciones`.
- [ ] Consultar `modern-web-guidance` antes de escribir componentes frontend.
- [ ] Reescribir Hero y HeroHeadlineRotator con foco en el problema.
- [ ] Crear la sección "Problemas frecuentes" con P1–P8 traducidas.
- [ ] Reescribir "Soluciones por caso" con S1–S8.
- [ ] Crear la sección "Cómo trabajo" con los 4 pasos.
- [ ] Actualizar AboutSection con el título Técnico Superior en Ciencia de Datos e IA.
- [ ] Actualizar FAQ, faq-data y ContactSection.
- [ ] Revisar textos para eliminar cualquier porcentaje o métrica inventada.
- [ ] Actualizar tests de home.
- [ ] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
