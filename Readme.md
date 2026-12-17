# BladoPC — Alexis Galván

Sitio profesional y comercial de Alexis Galván (**Técnico Superior en Ciencia de Datos e IA**,
ISFDyT N.º 57, Chascomús): soluciones prácticas de datos, tableros, automatización e IA aplicada
para comercios, emprendimientos y PyMEs de Chascomús, Argentina y Sudamérica hispana.

El repositorio se puede leer desde dos lugares:

- **Si tenés un negocio**, la primera parte explica qué problemas se resuelven y cómo contactar.
- **Si venís a revisar el código**, la segunda parte documenta el stack, la arquitectura y cómo
  correrlo localmente.

---

## Para tu negocio

### Qué se resuelve

Ocho soluciones concretas pensadas para negocios que ya registran información aunque hoy esté
repartida entre planillas, el sistema de facturación, cuadernos o mensajes:

1. **Diagnóstico de datos del negocio (`S1`):** relevamiento de fuentes, calidad de datos y hoja de ruta con un primer piloto recomendado.
2. **Tablero de rentabilidad y ventas (`S2`):** base ordenada y tablero simple para ver ventas, costos y márgenes por producto.
3. **Proyección de demanda y stock (`S3`):** estimaciones con supuestos y margen de error explícitos, más alertas de reposición.
4. **Automatización de tareas repetitivas (`S4`):** flujos que cargan datos, arman reportes o clasifican consultas con revisión humana.
5. **Clientes y seguimiento ordenado (`S5`):** base unificada de clientes, frecuencia de compra y seguimiento comercial.
6. **Diagnóstico y orden de IA en la PyME (`S6`):** pautas prácticas de uso y un piloto acotado y medible.
7. **Sistemas web simples (`S7`):** sitio, catálogo o portal conectado a datos reales del negocio cuando hace falta una herramienta propia.
8. **Capacitación práctica para el equipo (`S8`):** talleres sobre tus propios datos para usar planillas, tableros e IA con criterio.

### Cómo se trabaja

1. **Charla inicial:** me contás qué te preocupa de tu negocio, sin tecnicismos.
2. **Diagnóstico con línea base:** revisamos tus datos y acordamos cómo vamos a medir la mejora antes de implementar.
3. **Implementación:** construimos la solución más simple que resuelva el problema.
4. **Medición y ajuste:** comparamos contra la línea base y dejamos documentado el uso diario.

### Contacto

- WhatsApp: [+54 9 2241 567142](https://wa.me/5492241567142)
- Correo: [alexisvladimirgalvan@gmail.com](mailto:alexisvladimirgalvan@gmail.com)
- Ubicación: Chascomús, Buenos Aires, Argentina. Presencial en Chascomús y remoto en Argentina y Sudamérica hispana.

---

## Para revisores técnicos

### Stack

| Área | Tecnología |
|---|---|
| Framework | Next.js 16.2.6 (App Router, Turbopack, Proxy) |
| UI | React 19.2.4, TypeScript 5 |
| Estilos | Tailwind CSS 4 con design tokens propios |
| Base de datos | PostgreSQL en Supabase, Prisma 7 con `@prisma/adapter-pg` |
| Autenticación | Supabase Auth SSR (`@supabase/ssr` + `@supabase/supabase-js`) |
| Tests | Jest 30, Testing Library, jsdom |

### Arquitectura en una línea

App Router de Next.js con landing y catálogo estáticos/SSG, proxy de sesión Supabase en `src/proxy.ts`,
un shell cliente que registra analítica anónima en `POST /api/analytics/track`, y un panel
personal protegido en `/mi-panel`. El detalle completo está en [`documentacion/arquitectura.md`](documentacion/arquitectura.md).

### Rutas principales

- `/` — home orientado a problemáticas frecuentes PyME (`P1`–`P8`), soluciones (`S1`–`S8`), método de trabajo, perfil, FAQ y contacto.
- `/servicios` y `/servicios/[slug]` — catálogo completo con eje principal en Ciencia de Datos e IA y bloque secundario de sistemas web.
- `/login` — inicio de sesión con Supabase Auth.
- `/mi-panel` — dashboard personal protegido por sesión (estado vacío en construcción).
- `/api/analytics/track` — tracking anónimo de visitas.

### Cómo correrlo

Requisitos: Node.js 20 o superior y una base PostgreSQL (Supabase o local).

```bash
npm install
cp .env.local.example .env.local   # completar variables
npx prisma generate                # generar cliente Prisma
npm run dev                        # http://localhost:3000
```

Variables de entorno necesarias: `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SUPABASE_URL` y
`NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### Calidad

```bash
npm run lint     # ESLint
npm test         # Jest + Testing Library
npm run build    # TypeScript y build de producción
```

Los tres comandos deben pasar antes de cualquier commit. El workflow obligatorio del proyecto
está en [`documentacion/README.md`](documentacion/README.md).

---

## Autor

**Alexis Galván** — [GitHub](https://github.com/GalvanAlexis) ·
[LinkedIn](https://www.linkedin.com/in/alexis-galvan)

Repositorio: [GalvanAlexis/bladoPC](https://github.com/GalvanAlexis/bladoPC)
