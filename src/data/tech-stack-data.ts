export interface TechGroup {
  id: string;
  area: string;
  note: string;
  items: string[];
}

export interface TechProject {
  name: string;
  summary: string;
  stack: string;
  href?: string;
}

export const SITE_STACK: TechGroup[] = [
  {
    id: 'frontend',
    area: 'Frontend',
    note: 'Lo que corre en el navegador de este sitio.',
    items: [
      'Next.js 16.2.6 (App Router, Turbopack y Proxy)',
      'React 19.2.4',
      'TypeScript 5 en modo estricto',
      'Tailwind CSS v4 con tokens propios',
      'HTML5 semántico y CSS sin librerías de UI',
      'next/font (Fraunces, Geist y Geist Mono)',
      'Accesibilidad WCAG 2.2 AA: foco visible, áreas táctiles de 44 px y prefers-reduced-motion',
      'Popover API nativa para el menú móvil e IntersectionObserver para animaciones de entrada',
    ],
  },
  {
    id: 'backend',
    area: 'Backend, datos y autenticación',
    note: 'La capa de servidor y persistencia del proyecto.',
    items: [
      'API Routes de Next.js y Server Components',
      'Node.js 22 en integración continua',
      'Prisma 7.8 con @prisma/adapter-pg y pg',
      'PostgreSQL en Supabase',
      'Supabase Auth SSR (@supabase/ssr y @supabase/supabase-js)',
      'Sesión en cookies HTTP con proxy de Next.js 16',
      'Analítica propia anónima en Postgres (modelos Visitor y PageView)',
    ],
  },
  {
    id: 'calidad',
    area: 'Calidad, observabilidad y despliegue',
    note: 'Cómo se verifica y monitorea lo que se publica.',
    items: [
      'Jest 30 + Testing Library + jsdom',
      'ESLint 9 con eslint-config-next',
      'GitHub Actions: lint, type check y tests con cobertura en cada pull request',
      'Sentry (@sentry/nextjs) para errores en producción',
      'Vercel como plataforma de despliegue',
      'Datos estructurados JSON-LD (schema.org) y metadata de Next.js',
    ],
  },
];

export const OTHER_EXPERIENCE: TechGroup[] = [
  {
    id: 'datos-ia',
    area: 'Datos e IA aplicada',
    note: 'Usado en proyectos de análisis, automatizaciones y formación.',
    items: [
      'Python con Pandas, NumPy y Scikit-learn',
      'SQL analítico y modelado de datos',
      'PostgreSQL, MySQL y SQLite',
      'Jupyter, Streamlit y Orange',
      'Procesamiento de lenguaje natural con spaCy y TF-IDF',
      'Integración de modelos de lenguaje, agentes y Model Context Protocol (MCP)',
      'Prompt engineering, evaluación y automatización de procesos con revisión humana',
    ],
  },
  {
    id: 'otros-backends',
    area: 'Otros backend y herramientas',
    note: 'Stack trabajado en otros proyectos y prototipos.',
    items: [
      'NestJS, FastAPI y Django',
      'Go con Gin y PHP con Laravel',
      'Redis',
      'Docker (uso básico)',
      'MercadoPago para cobros en tiendas online',
      'Vitest en la línea de productos CRM',
    ],
  },
];

export const TECH_PROJECTS: TechProject[] = [
  {
    name: 'BladoPC — plataforma de servicios y contenido',
    summary:
      'Producto propio en producción: sesión SSR, panel privado, catálogo de soluciones, analítica anónima y accesibilidad AA.',
    stack: 'Next.js 16 · React 19 · TypeScript · Tailwind 4 · Prisma 7 · Supabase · Sentry · Jest · GitHub Actions · Vercel',
    href: 'https://github.com/GalvanAlexis/bladoPC',
  },
  {
    name: 'Línea CRM — tienda online y panel multi-cliente',
    summary:
      'Un solo código para varios clientes: catálogo, carrito, checkout, cobros y panel de gestión definidos por configuración.',
    stack: 'Next.js 16 · React 19 · TypeScript · Tailwind 4 · Supabase · MercadoPago · Vitest',
  },
  {
    name: 'Observatorio de Seguridad Vial — 209.306 hechos viales',
    summary:
      'De registros crudos a un tablero público que sostiene decisiones de inversión en seguridad vial.',
    stack: 'Python · Pandas · SQL · Streamlit · Orange · Vercel',
    href: 'https://observatorio-vial-grupo1.vercel.app',
  },
];

export const TECH_EDUCATION: string[] = [
  'Tecnicatura Superior en Ciencia de Datos e IA — ISFDyT N.º 57 (en curso, egreso previsto en 2027)',
  'Técnico en Reparación de PC — Instituto San Juan Bautista (2008–2009)',
  'Idiomas: español nativo; inglés de lectura técnica y conversación básica',
];
