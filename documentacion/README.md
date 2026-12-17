# BladoPC — Documentación del Proyecto

> Sitio profesional y comercial de Alexis Galván (Técnico Superior en Ciencia de Datos e IA):
> soluciones basadas en evidencia para problemáticas de PyMEs y emprendedores en Chascomús,
> Argentina y Sudamérica hispana.

---

## Workflow Obligatorio

**ESTE WORKFLOW ES DE CUMPLIMIENTO OBLIGATORIO PARA TODA TAREA QUE INVOLUCRE CAMBIOS EN EL CÓDIGO.** Ningún paso puede saltarse.

### Paso 1 — Documentar el Issue

Antes de escribir código, crear o actualizar el archivo de especificación en `documentacion/issues/ISS-XXX_nombre-kebab-case.md`.

Formato:
```markdown
# ISS-XXX: Título descriptivo

## Resumen
[Una línea clara de qué hay que hacer]

## Archivos a modificar
[lista de archivos]

## Tareas
- [ ] checklist de lo necesario
- [ ] npm run lint && npm test && npm run build
```

**Regla:** Sin archivo ISS, no se puede empezar a codificar.

### Paso 2 — Crear la Rama

La rama DEBE llamarse `feature/ISS-XXX-nombre-corto` o `fix/ISS-XXX-nombre-corto`.

```bash
git checkout -b feature/ISS-XXX-nombre-corto
```

**Regla:** Nunca pushear directo a `master`. Nunca codear sobre `master`.

### Paso 3 — Consultar Skills (si aplica)

- **Tarea frontend (HTML/CSS/JS de cliente):** ejecutar `npx -y modern-web-guidance@latest search "<descripción>"` ANTES de escribir código y recuperar las guías aplicables con `retrieve`.
- **Tarea de DB/Supabase:** leer `.agents/skills/supabase/SKILL.md`.

### Paso 4 — Implementar

Escribir el código siguiendo las guías del paso 3 (si aplica) y las convenciones del proyecto (`AGENTS.md`).

### Paso 5 — Quality Gates

Ejecutar los tres controles antes de commitear:

```bash
npm run lint      # ESLint sin errores
npm test          # Todos los tests en verde
npm run build     # Compilación y TypeScript sin errores
```

**Regla:** Si alguno falla, NO se puede hacer commit. Corregir primero.

### Paso 6 — Commit

```bash
git add <archivos>
git commit -m "tipo: descripcion en infinitivo ISS-XXX"
```

Tipos aceptados: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`.

### Paso 7 — PR y Merge

```bash
git push -u origin feature/ISS-XXX-nombre-corto
gh pr create --title "tipo: descripcion ISS-XXX" --body "cambios..."
gh pr merge --merge
git checkout master
git pull
```

**Regla:** Todo cambio debe pasar por PR y ser mergeado. No ejecutar deploy a Vercel salvo solicitud explícita del usuario.

### Paso 8 — Memoria (Engram)

Registrar en Engram al cierre (`mem_save` / `mem_session_summary`) para preservar el contexto entre sesiones.

### Resumen visual

```
ISS doc -> branch -> skills -> código -> lint+test+build -> commit -> PR -> merge -> engram
```

---

## Prohibiciones (Zero Tolerance)

- Saltarse la creación del ISS doc
- Pushear directo a `master`
- Codear sobre `master` sin branch
- Saltarse `npm run lint`, `npm test` o `npm run build` antes del commit
- Hacer deploy a Vercel sin autorización explícita
- No registrar en Engram al cerrar la tarea

---

## Estructura de Archivos

```
documentacion/
  README.md                    <- Este archivo (workflow obligatorio)
  arquitectura.md              <- Arquitectura técnica vigente
  PLAN_MAESTRO_REENFOQUE.md    <- Investigación y plan maestro Fase 10
  ISSUES.md                    <- Backlog de issues
  issues/
    ISS-XXX_nombre.md          <- Especificación de cada issue vigente
```

---

## Stack Tecnológico

| Tecnología | Uso |
|---|---|
| **Next.js 16.2.6** (App Router + Turbopack) | Framework principal y Proxy |
| **React 19** | UI Components |
| **TypeScript 5** | Tipado estricto |
| **Tailwind CSS v4** | Estilado con design tokens propios (Cuaderno Científico) |
| **Prisma 7 + PostgreSQL (Supabase)** | Persistencia de analítica (`Visitor`, `PageView`) |
| **@supabase/ssr + @supabase/supabase-js** | Autenticación y sesión SSR para `/login` y `/mi-panel` |
| **Jest + Testing Library** | Tests unitarios y de componentes |

---

## Contacto

**Alexis Galván** — Técnico Superior en Ciencia de Datos e IA · Desarrollador Full-Stack.
Repositorio: `GalvanAlexis/bladoPC`
