# ISS-228: Buscador interactivo "Contame tu caso"

## Resumen
Reemplazar la grilla estática de problemas del home por un buscador guiado que permite elegir el tipo de negocio o escribir el problema con palabras propias, y muestra cómo se resuelve con enlaces al servicio y a WhatsApp con mensaje contextual.

## Contexto y Motivación
- El home actual lista ocho problemas en tarjetas no interactivas: el visitante lee, pero no encuentra "su" caso ni un siguiente paso claro.
- El 99,9 % del tráfico será móvil y no técnico: necesita un recorrido de pocos toques, con lenguaje cotidiano y resultado inmediato.
- Se aprobó el ejemplo de un emprendedor de indumentaria que llega, encuentra su problema y hace clic para ver cómo se soluciona.

## Alcance
- Nuevo componente cliente `CaseFinder` con:
  - perfiles de negocio como botones seleccionables: "Vendo por redes o web", "Tengo un local o comercio", "Doy servicios", "Tengo una empresa o equipo", "Produzco o distribuyo";
  - campo de búsqueda por texto con normalización de tildes y mayúsculas;
  - listado de casos filtrado por perfil y búsqueda;
  - detalle del caso seleccionado con problema, cómo se resuelve, primer paso, enlace `Ver servicio` y `Consultar por WhatsApp` con mensaje contextual que menciona el caso.
- Integrar el buscador en la sección `#problemas` del home, conservando el encabezado y el id del ancla.
- Tests de interacción: selección de perfil, búsqueda, detalle, WhatsApp contextual, enlace al servicio y estado vacío.

## Fuera de Alcance
- Página propia `/problemas` (ISS-227), páginas nuevas, navegación por rutas y home corto (ISS-229/230).
- Analítica de eventos del buscador (ISS-233, opcional).

## Archivos a Modificar / Crear
- `src/data/case-finder-data.ts` — perfiles, casos, palabras clave y mapeo a servicios.
- `src/components/home/CaseFinder.tsx` — componente interactivo accesible.
- `src/components/home/ProblemsSection.tsx` — usa `CaseFinder` en lugar de la grilla estática.
- `src/__tests__/components/CaseFinder.test.tsx` — pruebas de interacción.
- `documentacion/ISSUES.md` — registro del cierre.

## Decisiones Técnicas
- `modern-web-guidance`: se usan botones nativos con `aria-pressed`, región `aria-live` para el resultado y áreas táctiles de 44 px; sin librerías nuevas.
- La búsqueda ignora acentos con `normalize('NFD')` y filtra en memoria (15 casos, sin costo).
- El enlace de WhatsApp arma el texto con `encodeURIComponent` usando el título del caso elegido.
- Los perfiles funcionan como filtro acumulable con "Todos" implícito al desmarcar.

## Tareas
- [x] Crear rama `feature/ISS-228-buscador-contame-tu-caso`.
- [x] Crear los datos de casos y perfiles (5 perfiles, 14 casos).
- [x] Implementar `CaseFinder`.
- [x] Integrar en `ProblemsSection`.
- [x] Agregar y correr tests (5 pruebas de interacción en `CaseFinder.test.tsx`).
- [x] Verificar en móvil 390×844: filtro por perfil, estado vacío, detalle con WhatsApp contextual, sin desborde horizontal (scrollWidth 390).
- [x] Ejecutar `npm run lint && npm test && npm run build` (lint OK, 64 tests OK, build OK).

## Quality Gate Determinista
`npm run lint && npm test && npm run build`

## Notas
- No se hace deploy a Vercel.
