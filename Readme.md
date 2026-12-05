# BladoPC — Alexis Galván

Sitio profesional y comercial de Alexis Galván: ciencia de datos, IA aplicada y sistemas a
medida para PyMEs de Chascomús y toda Argentina.

El repositorio se puede leer desde dos lugares:

- **Si tenés un negocio**, la primera parte explica qué problemas se resuelven y cómo contactar.
- **Si venís a revisar el código**, la segunda parte documenta el stack, la arquitectura y cómo
  correrlo localmente.

---

## Para tu negocio

### Qué se resuelve

Cuatro líneas de trabajo, pensadas para negocios que ya tienen datos aunque hoy estén en
planillas, en el sistema o en un cuaderno.

| Pilar | Resultado que busca | Para quién |
|---|---|---|
| **Análisis de datos y tableros de decisión** | Ver qué se vende más, dónde está la ganancia real y qué decidir esta semana sin abrir diez planillas. | Comercios y PyMEs que ya registran datos desordenados. |
| **Automatización de procesos e IA** | Recuperar horas por semana que hoy se van en cargar datos, armar reportes o responder siempre lo mismo. | Equipos chicos con tareas repetitivas y procesos que dependen de la memoria. |
| **Modelos predictivos y ciencia de datos aplicada** | Anticipar demanda, stock y comportamiento de clientes con método y datos propios. | PyMEs con historial de ventas que quieren planificar compras y producción. |
| **Plataformas y sistemas web a medida** | Reemplazar planillas sueltas y papeles por un sistema que ordena la operación. | Comercios, distribuidoras, estudios y prestadores de servicios. |

### Cómo se trabaja

1. **Revisamos qué datos tenés.** Planillas, tickets, el sistema del negocio y lo que se anota a mano.
2. **Ordenamos la información.** Limpiamos duplicados, unificamos criterios y dejamos una base confiable.
3. **Construimos lo mínimo que resuelve.** Un tablero, una automatización o un sistema, sin funciones de más.
4. **Medimos y ajustamos.** Comparamos antes y después, documentamos el proceso y acompañamos las primeras semanas.

### Demos

El sitio incluye demos funcionales de negocios reales para mostrar el enfoque:

| Ruta | Demo |
|---|---|
| `/ejemplos/landing` | Landing de producto con carrito y checkout. |
| `/ejemplos/contable` | Sitio de estudio contable con panel de administración. |
| `/ejemplos/blog` | Blog con listado, detalle y administración. |
| `/ejemplos/dashboard` | Tablero de métricas de negocio. |
| `/ejemplos/delivery` | Pedidos, detalle y checkout. |
| `/ejemplos/elearning` | Plataforma de cursos con panel de administración. |
| `/ejemplos/pwa` | Catálogo de aplicaciones web instalables. |
| `/ejemplos/webapp` | Catálogo de aplicaciones web interactivas. |
| `/ejemplos/automations` | Ejemplos de automatizaciones con IA. |

### Contacto

- WhatsApp: [+54 9 2241 567142](https://wa.me/5492241567142)
- Correo: [alexisvladimirgalvan@gmail.com](mailto:alexisvladimirgalvan@gmail.com)
- Ubicación: Chascomús, Buenos Aires, Argentina. Presencial en Chascomús, remoto en todo el país.

---

## Para revisores técnicos

### Stack

| Área | Tecnología |
|---|---|
| Framework | Next.js 16.2.6 (App Router, Turbopack) |
| UI | React 19.2.4, TypeScript 5 |
| Estilos | Tailwind CSS 4 con design tokens propios |
| Base de datos | PostgreSQL en Supabase, Prisma 7 con `@prisma/adapter-pg` |
| Autenticación admin | bcrypt + JWT en cookie `httpOnly`, sesión Supabase SSR |
| Gráficos | Recharts 3 |
| Carruseles | Embla Carousel 8 |
| Drag and drop | `@hello-pangea/dnd` 18 |
| Tests | Jest 30, Testing Library, jsdom |

### Arquitectura en una línea

App Router de Next.js con páginas mayormente estáticas, un shell cliente que registra analítica y
gestiona preferencias visuales, y dos endpoints dinámicos: login de administración y tracking de
visitas. El detalle completo está en [`documentacion/arquitectura.md`](documentacion/arquitectura.md).

### Rutas principales

- `/` — home con hero, servicios, about, skills, FAQ y contacto.
- `/servicios` y `/servicios/[slug]` — catálogo y páginas de cada pilar.
- `/ejemplos/*` — demos de negocio.
- `/admin`, `/admin/clientes`, `/admin/kanban` — panel de administración protegido.
- `/api/admin/login` — login por POST, devuelve cookie JWT.
- `/api/analytics/track` — tracking de visitas.

### Cómo correrlo

Requisitos: Node.js 20 o superior y una base PostgreSQL (Supabase o local).

```bash
npm install
cp .env.local.example .env.local   # completar variables
npx prisma migrate dev             # aplicar el esquema
npm run dev                        # http://localhost:3000
```

Variables de entorno necesarias: `DATABASE_URL`, `DIRECT_URL`, `ADMIN_USER`,
`ADMIN_PASS_HASH_B64`, `JWT_SECRET`, `NEXT_PUBLIC_SUPABASE_URL` y
`NEXT_PUBLIC_SUPABASE_ANON_KEY`. El detalle y cómo generar el hash están en
[`.env.local.example`](.env.local.example).

### Calidad

```bash
npm run lint     # ESLint
npm test         # Jest + Testing Library
npm run build    # TypeScript y build de producción
```

Los tres comandos deben pasar antes de cualquier commit. El workflow obligatorio del proyecto
está en [`documentacion/README.md`](documentacion/README.md).

### Deuda técnica conocida

- El esquema de Prisma conserva los modelos `ChatSession` y `Message` del asistente retirado en
  ISS-202. No tienen consumidores en producción y su eliminación requiere una migración.
- `src/proxy.ts` refresca la sesión de Supabase en cada request; las variables
  `NEXT_PUBLIC_SUPABASE_*` son obligatorias para que el middleware no falle.

---

## Autor

**Alexis Galván** — [GitHub](https://github.com/GalvanAlexis) ·
[LinkedIn](https://www.linkedin.com/in/alexis-galvan)

Repositorio: [GalvanAlexis/bladoPC](https://github.com/GalvanAlexis/bladoPC)
