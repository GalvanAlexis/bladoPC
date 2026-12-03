# ISS-204: Nueva Narrativa del Home — Ciencia de Datos para PyMEs y Visión

## Resumen
Reescribir por completo el contenido y la experiencia de las secciones del Home (`HeroSection`, `ServicesSection`, `AboutSection`, `SkillsSection`, `FAQSection`, `ContactSection`) para hablarle directo al dueño de un comercio o PyME en Chascomús y Argentina, guiándolo de forma veloz y sencilla hacia la toma de decisiones basada en datos y al contacto por WhatsApp.

## Contexto y Motivación
- El visitante no técnico debe entender en los primeros 5 segundos: **qué hacés, qué mejora concretamente en su negocio y cómo contactarte**.
- Se debe destacar tu perfil real: estudiante avanzado de **Técnico Superior en Ciencia de Datos e IA** (2.º año finalizado, último año en curso en ISFDyT 57) con experiencia desarrollando software en producción, y tu visión sobre cómo el método científico y los datos impulsan el futuro de Argentina y la humanidad.
- Toda redacción pública debe tener ortografía impecable en español (tildes, `ñ`, signos de apertura `¿`/`¡`) y cero jerga innecesaria.

## Pilares de Contenido (Guía Paso a Paso en 9:16)
1. **Hero (`HeroSection.tsx`):**
   - Titular directo sobre el beneficio de negocio (sin rotación mareante ni video de fondo): decidir con números reales en lugar de decidir "a ojo".
   - Subtítulo claro: análisis de datos, tableros simples y automatización con IA para comercios y PyMEs de Chascomús y toda Argentina.
   - CTA primario grande a **WhatsApp** (*"Contame tu problema por WhatsApp"*) + CTA secundario (*"Ver qué puedo mejorar en tu negocio"*).
2. **Qué mejora en tu negocio (`ServicesSection.tsx`):**
   - Contenido visible de lectura inmediata (sin obligar a abrir modales para entender de qué se trata):
     1. **Orden y claridad en tus números:** ver qué se vende más, qué deja ganancia real y dónde se pierde plata, sin pelear con planillas sueltas.
     2. **Ahorro de horas semanales:** automatizar reportes, cargas repetitivas y seguimiento de clientes o pedidos.
     3. **Decisiones anticipadas con Ciencia de Datos e IA:** proyectar demanda y stock con método científico en vez de suposiciones.
   - Bloque breve **"Cómo trabajamos en 3 pasos simples"** (1. Charlamos por WhatsApp -> 2. Analizamos tus datos actuales -> 3. Implementamos la mejora medida).
3. **Quién está detrás y Propósito (`AboutSection.tsx`):**
   - Perfil honesto y cercano: formación técnica en **Ciencia de Datos e Inteligencia Artificial (2.º año aprobado, último año para egresar)** + desarrollo de sistemas reales.
   - Bloque **Futuro de Argentina y la Humanidad**: por qué acercar el pensamiento científico, los datos y la IA a las PyMEs argentinas es clave para producir mejor, competir y construir un país más sólido.
4. **Capacidades Técnicas Reales (`SkillsSection.tsx`):**
   - Eliminar barras de porcentaje arbitrarias (`potency: 92/88/85`) y carruseles que ocultan información en móvil.
   - Mostrar bloques legibles con capacidades aplicadas (Analítica y Tableros, Ciencia de Datos e IA, Sistemas Web y Automatización) traducidas a problemas reales que resuelven.
5. **Preguntas Frecuentes para Dueños de Negocio (`faq-data.ts` & `FAQSection.tsx`):**
   - Responder dudas reales de un adulto no técnico: *"¿Necesito tener un sistema caro para empezar?"*, *"¿Y si hoy solo llevo todo en Excel o cuaderno?"*, *"¿Trabajás solo en Chascomús o en todo el país?"*, *"¿Cuánto tiempo lleva ver resultados?"*.
6. **Cierre y Contacto (`ContactSection.tsx`):**
   - Enfoque claro en WhatsApp directo, correo, LinkedIn y GitHub, aclarando atención presencial en Chascomús y remota en toda Argentina.

## Archivos a Modificar
- [MODIFY] `src/components/home/HeroSection.tsx`
- [MODIFY] `src/components/home/ServicesSection.tsx`
- [MODIFY] `src/components/home/AboutSection.tsx`
- [MODIFY] `src/components/home/SkillsSection.tsx`
- [MODIFY] `src/components/home/FAQSection.tsx`
- [MODIFY] `src/data/faq-data.ts`
- [MODIFY] `src/components/home/ContactSection.tsx`

## Tareas
- [ ] Consultar `modern-web-guidance` para acordeones nativos (`<details>`/`<summary>`) accesibles en FAQ y lectura fluida en 9:16.
- [ ] Reescribir `HeroSection.tsx` con jerarquía instantánea, sin video ni estilos inline masivos.
- [ ] Reescribir `ServicesSection.tsx` con lectura directa (sin información crítica escondida tras clics) y guía en 3 pasos.
- [ ] Reescribir `AboutSection.tsx` con formación real en Ciencia de Datos e IA y manifiesto sobre el futuro de Argentina y la humanidad.
- [ ] Refactorizar `SkillsSection.tsx` sin `potency` ni porcentajes subjetivos.
- [ ] Actualizar `faq-data.ts` y `ContactSection.tsx` con ortografía completa (tildes, `ñ`, `¿`).
- [ ] Ejecutar `npm test && npm run build`.

## Quality Gate Determinista
`npm test && npm run build`
