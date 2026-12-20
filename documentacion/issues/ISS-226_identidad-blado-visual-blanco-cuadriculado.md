# ISS-226: Identidad "Blado" y sistema visual blanco cuadriculado

## Resumen
Unificar la marca visible como **BladoPC + Blado** en todos los textos, metadatos y mensajes de WhatsApp, y llevar el tema claro a un sistema profesional y científico de fondo blanco con cuadrícula.

## Contexto y Motivación
- El nombre real "Alexis Galván" aparece en metadatos, datos estructurados, footer, ficha de "Sobre mí" y mensajes de WhatsApp. La preferencia del usuario es mostrar solo "Blado" en el sitio, dejando el nombre real y la foto únicamente en LinkedIn.
- El tema claro usa papel off-white (`#f5f2eb`) y una cuadrícula muy tenue (`rgba(21,24,28,0.045)`), lejos de la estética blanca y científica pedida.
- El sitio se usa casi exclusivamente en móvil; la cuadrícula debe ser sutil para no competir con el texto ni afectar el rendimiento.

## Alcance
- Reemplazar "Alexis Galván" por "Blado" en metadatos, Open Graph, Twitter, datos estructurados, footer y ficha de "Sobre mí".
- Reemplazar el saludo "Hola Alexis" por "Hola Blado" en todos los mensajes de WhatsApp del sitio.
- Ajustar `personSchema` para no exponer nombre real ni datos personales: nombre "Blado", sin `givenName`/`familyName`, conservando `sameAs` y formación.
- Fondo blanco (`#ffffff`) en `.blado-light`, bordes y superficies neutras frías, y cuadrícula científica de dos escalas (líneas menores cada 28 px y mayores cada 140 px).
- Aplicar la cuadrícula a las secciones del home sin tapar el texto ni romper el tema oscuro.
- Tests de identidad y de tokens visuales.

## Fuera de Alcance
- Buscador de casos, páginas nuevas, navegación por rutas y catálogo móvil (ISS-227 a ISS-232).
- Cambios de copy sobre servicios o problemas.
- Deploy a Vercel.

## Archivos a Modificar / Crear
- [MODIFY] `src/app/layout.tsx` - metadatos y autoría con "Blado".
- [MODIFY] `src/app/page.tsx` - descripciones con "Blado".
- [MODIFY] `src/lib/structured-data.ts` - `SITE_NAME` y `personSchema` sin nombre real.
- [MODIFY] `src/components/home/HomeLayout.tsx` - footer "BladoPC · Blado".
- [MODIFY] `src/components/home/AboutSection.tsx` - ficha "Blado · Chascomús".
- [MODIFY] `src/components/home/HeroSection.tsx`, `ContactSection.tsx` - saludo "Hola Blado".
- [MODIFY] `src/components/Sidebar.tsx`, `WhatsAppStickyCTA.tsx`, `ServiciosCatalogo.tsx`, `mi-panel/MiPanelEmptyState.tsx`, `servicios/[slug]/page.tsx` - saludo "Hola Blado".
- [MODIFY] `src/app/globals.css` - tokens blancos, cuadrícula de dos escalas.
- [MODIFY] `src/components/home/ProblemsSection.tsx`, `ServicesSection.tsx`, `FAQSection.tsx`, `AboutSection.tsx` - clase `notebook-grid` en secciones.
- [CREATE] `src/__tests__/components/IdentityVisual.test.tsx` - identidad y tokens.
- [MODIFY] `src/__tests__/lib/seo.test.ts` - validar que el esquema no expone el nombre real.
- [MODIFY] `documentacion/ISSUES.md`.

## Decisiones Técnicas
- La marca visible es "BladoPC" para el sitio y "Blado" para la persona; LinkedIn y GitHub conservan sus URLs actuales.
- El nombre real y la foto quedan solo en LinkedIn; el esquema Person usa `name: "Blado"`.
- La cuadrícula se implementa con gradientes lineales CSS (sin imágenes ni JS) y variables por tema; en tema oscuro se mantiene tenue.
- El contraste de texto se conserva: tinta `#15181c` sobre blanco, secundarios `#4d5664`.

## Tareas
- [x] Crear rama `feature/ISS-226-identidad-blado-visual-blanco`.
- [x] Unificar identidad "Blado" y mensajes de WhatsApp.
- [x] Ajustar tokens a blanco y cuadrícula científica.
- [x] Aplicar cuadrícula en secciones del home.
- [x] Agregar tests de identidad y tokens.
- [x] Verificar en navegador móvil (390×844): fondo `rgb(255, 255, 255)` y cuadrícula `140px 140px, 140px 140px, 28px 28px, 28px 28px`; sin "Alexis" en el texto visible.
- [x] Ejecutar `npm run lint && npm test && npm run build` (lint OK, 59 tests OK, build OK).

## Quality Gate Determinista
`npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel en esta tarea.
