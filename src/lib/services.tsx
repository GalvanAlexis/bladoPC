import React from 'react';

export interface ServiceExample {
  title: string;
  desc: string;
  benefit: string;
}

export type ServiceCategoryId = 'datos' | 'automatizacion' | 'prediccion' | 'sistemas';

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  outcome: string;
  audience: string;
  steps: { title: string; desc: string }[];
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  order: number;
  category: ServiceCategoryId;
  title: string;
  icon: React.ReactNode;
  description: string;
  benefit: string;
  persona: string;
  complexity: 'simple' | 'media' | 'compleja';
  examples?: ServiceExample[];
  ejemploSlug?: string;
  ejemploUrl?: string;
}

export const CATEGORIAS: ServiceCategory[] = [
  {
    id: 'datos',
    title: 'Análisis de Datos y Tableros de Decisión',
    outcome:
      'Ver qué se vende más, dónde está la ganancia real y qué conviene decidir esta semana, sin abrir diez planillas distintas.',
    audience:
      'Comercios y PyMEs que ya registran datos, aunque hoy estén desordenados entre Excel, el sistema y el cuaderno.',
    steps: [
      {
        title: 'Revisamos qué datos tenés',
        desc: 'Miramos planillas, tickets, el sistema del negocio y todo lo que hoy se anota a mano.',
      },
      {
        title: 'Ordenamos la información',
        desc: 'Limpiamos duplicados, unificamos criterios y dejamos una base confiable para trabajar.',
      },
      {
        title: 'Armamos el tablero',
        desc: 'Construimos el panel, lo revisamos juntos y ajustamos hasta que se lea sin ayuda.',
      },
    ],
    deliverables: [
      'Tablero web que se abre desde el celular',
      'Indicadores de ventas, costos y margen real',
      'Comparación entre meses y por categoría',
      'Exportación a Excel o PDF para compartir',
      'Capacitación breve para leer los números',
      '30 días de ajustes después de la entrega',
    ],
  },
  {
    id: 'automatizacion',
    title: 'Automatización de Procesos e IA',
    outcome:
      'Recuperar horas por semana que hoy se van en cargar datos, armar reportes a mano o responder siempre la misma consulta.',
    audience:
      'Negocios con tareas repetitivas, equipos chicos y procesos que dependen de que alguien se acuerde de hacerlos.',
    steps: [
      {
        title: 'Detectamos la tarea más pesada',
        desc: 'Medimos cuánto tiempo consume por semana y qué pasa cuando se hace tarde o mal.',
      },
      {
        title: 'Armamos el flujo automático',
        desc: 'Construimos la automatización con controles, avisos y posibilidad de revisión humana.',
      },
      {
        title: 'Medimos el ahorro',
        desc: 'Comparamos horas y errores antes y después, y dejamos el proceso documentado.',
      },
    ],
    deliverables: [
      'Automatización funcionando en producción',
      'Panel para ver el estado de cada ejecución',
      'Avisos automáticos cuando algo falla',
      'Integración con las herramientas que ya usás',
      'Documentación simple del flujo',
      '30 días de ajustes después de la entrega',
    ],
  },
  {
    id: 'prediccion',
    title: 'Modelos Predictivos y Ciencia de Datos Aplicada',
    outcome:
      'Anticipar demanda, stock y comportamiento de clientes con método y datos propios, en lugar de decidir por intuición.',
    audience:
      'PyMEs con historial de ventas que quieren planificar compras y producción sin sobrantes ni faltantes.',
    steps: [
      {
        title: 'Revisamos tu historial',
        desc: 'Analizamos ventas, stock y estacionalidad para ver qué se puede proyectar con confianza.',
      },
      {
        title: 'Probamos y medimos modelos',
        desc: 'Comparamos modelos simples, medimos el error y elegimos el que mejor se ajusta a tu negocio.',
      },
      {
        title: 'Ponemos la proyección a la vista',
        desc: 'La llevamos a un tablero usable, con los supuestos y los límites bien explicados.',
      },
    ],
    deliverables: [
      'Proyección de demanda de los próximos meses',
      'Análisis de estacionalidad por producto o categoría',
      'Segmentación de clientes según comportamiento',
      'Informe de supuestos, límites y margen de error',
      'Tablero de seguimiento de la proyección',
      '30 días de ajustes después de la entrega',
    ],
  },
  {
    id: 'sistemas',
    title: 'Plataformas y Sistemas Web a Medida',
    outcome:
      'Reemplazar planillas sueltas y papeles por un sistema que ordena la operación y se adapta a cómo trabaja tu equipo.',
    audience:
      'Comercios, distribuidoras, estudios y prestadores que necesitan gestión interna, ventas online o portales de clientes.',
    steps: [
      {
        title: 'Entendemos cómo trabajás hoy',
        desc: 'Recorremos el circuito real: quién carga cada dato, dónde se traba y qué se duplica.',
      },
      {
        title: 'Diseñamos el sistema mínimo',
        desc: 'Definimos la versión más simple que resuelve el problema, sin funciones de más.',
      },
      {
        title: 'Implementamos y capacitamos',
        desc: 'Ponemos el sistema en marcha, entrenamos al equipo y acompañamos las primeras semanas.',
      },
    ],
    deliverables: [
      'Sistema web responsive (celular y escritorio)',
      'Usuarios con permisos por rol',
      'Respaldos y seguridad básica configurada',
      'Capacitación del equipo que lo va a usar',
      'Soporte post-entrega',
      '30 días de ajustes después de la entrega',
    ],
  },
];

export const CATALOGO: ServiceItem[] = [
  {
    id: 'dashboard',
    order: 1,
    category: 'datos',
    title: 'Tableros de decisión (BI)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>
      </svg>
    ),
    description:
      'Un panel simple con tus números clave: ventas, costos, margen y evolución por mes. Reemplaza el trabajo de juntar planillas para responder «¿cómo venimos?».',
    benefit:
      'Dejás de armar reportes a mano y ves la ganancia real por producto en una sola pantalla.',
    persona: 'Dueños y encargados de comercios y PyMEs que hoy deciden con planillas sueltas.',
    complexity: 'media',
    ejemploSlug: 'dashboard',
  },
  {
    id: 'automations',
    order: 2,
    category: 'automatizacion',
    title: 'Automatización de procesos e IA',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    description:
      'Flujos que cargan datos, generan reportes, clasifican consultas o responden mensajes repetidos sin intervención manual. La IA entra donde aporta criterio, no como adorno.',
    benefit:
      'Cada automatización se mide en horas recuperadas por semana y en errores de carga que dejan de existir.',
    persona: 'PyMEs con tareas manuales repetitivas en administración, ventas o atención al cliente.',
    complexity: 'media',
    ejemploSlug: 'automations',
  },
  {
    id: 'prediccion',
    order: 3,
    category: 'prediccion',
    title: 'Modelos predictivos aplicados',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8"/><path d="M21 7v6h-6"/>
      </svg>
    ),
    description:
      'Proyecciones de demanda y stock construidas con tu historial de ventas. Incluye los supuestos y el margen de error para que sepas cuánto confiar en el número.',
    benefit:
      'Comprás y producís con anticipación, reduciendo sobrantes y faltantes en los meses de mayor movimiento.',
    persona: 'Negocios con varios meses de ventas registradas que quieren planificar mejor las compras.',
    complexity: 'compleja',
  },
  {
    id: 'landing',
    order: 4,
    category: 'sistemas',
    title: 'Landing page / One-page',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>
      </svg>
    ),
    description:
      'Una sola página enfocada en un objetivo: presentar un producto, recibir consultas o promocionar un lanzamiento. Rápida, clara y pensada para el celular.',
    benefit: 'Concentra la atención en una acción concreta y evita que el visitante se pierda.',
    persona: 'Emprendedores, comercios locales y lanzamientos que necesitan presencia rápida.',
    complexity: 'simple',
    ejemploSlug: 'landing',
    examples: [
      {
        title: 'Lumina — Serum facial natural',
        desc: 'Landing de producto con secciones de ingredientes, testimonios, preguntas frecuentes y compra integrada con Mercado Pago.',
        benefit: '12% de conversión y 340 unidades vendidas en el primer mes.',
      },
    ],
  },
  {
    id: 'corporativa',
    order: 5,
    category: 'sistemas',
    title: 'Sitio corporativo / institucional',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    description:
      'Sitio de varias secciones con servicios, equipo, casos y contacto. Transmite respaldo y responde las dudas típicas antes de la primera llamada.',
    benefit: 'Genera confianza en quien te busca por primera vez y filtra consultas que no encajan.',
    persona: 'Empresas, estudios profesionales, consultoras y organizaciones.',
    complexity: 'simple',
    ejemploSlug: 'contable',
    examples: [
      {
        title: 'M&A — Estudio contable',
        desc: 'Sitio institucional con servicios detallados, presentación del equipo, recursos y formulario de contacto.',
        benefit: 'Más de 40 consultas en el primer mes y posicionamiento para búsquedas locales.',
      },
    ],
  },
  {
    id: 'blog',
    order: 6,
    category: 'sistemas',
    title: 'Blog / gestor de contenidos',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    description:
      'Panel para publicar artículos, novedades o guías sin depender de un técnico. Categorías, búsqueda y estructura preparada para buscadores.',
    benefit: 'Mantenés el sitio actualizado y ganás visitas orgánicas con contenido propio.',
    persona: 'Creadores de contenido, medios, marcas personales y negocios que educan a su cliente.',
    complexity: 'simple',
    ejemploSlug: 'blog',
    examples: [
      {
        title: 'Vortex Magazine — Medio digital',
        desc: 'Revista digital con portada curada, lectura con progreso, categorías, búsqueda y panel de administración.',
        benefit: 'Demuestra publicación, categorización y gestión de contenido sin conocimientos técnicos.',
      },
    ],
  },
  {
    id: 'ecommerce',
    order: 7,
    category: 'sistemas',
    title: 'Tienda online / E-commerce',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    ),
    description:
      'Catálogo, carrito, cobros, stock y pedidos en un solo lugar. Se conecta con los medios de pago que ya usás y avisa cuando queda poco stock.',
    benefit: 'Vendés sin depender del horario del local y ves qué producto deja margen real.',
    persona: 'Comercios, marcas y distribuidores que quieren sumar venta online.',
    complexity: 'media',
    ejemploSlug: 'delivery',
    examples: [
      {
        title: 'Sabor Express — Delivery de comida',
        desc: 'Pedidos por categoría, carrito, checkout y panel de administración con ventas y estado de cada pedido.',
        benefit: 'Muestra el circuito completo de compra y la gestión diaria del negocio.',
      },
    ],
  },
  {
    id: 'pwa',
    order: 8,
    category: 'sistemas',
    title: 'Aplicación web instalable (PWA)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12" y2="18"/>
      </svg>
    ),
    description:
      'Web que se instala en el celular como una app, funciona con mala conexión y envía avisos. Sin pasar por las tiendas de aplicaciones.',
    benefit: 'Tu cliente vuelve a abrirla desde el inicio del teléfono, sin descargar nada pesado.',
    persona: 'Negocios con uso intensivo del celular: pedidos, turnos, catálogos, fidelización.',
    complexity: 'media',
    ejemploSlug: 'pwa',
  },
  {
    id: 'portal',
    order: 9,
    category: 'sistemas',
    title: 'Portal de clientes / intranet',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
      </svg>
    ),
    description:
      'Acceso privado con usuarios y permisos: cada cliente o empleado ve solo lo que le corresponde. Documentos, pedidos y reportes en un mismo lugar.',
    benefit: 'Menos llamados y mensajes pidiendo información que ya existe, y todo queda registrado.',
    persona: 'Empresas con equipos, instituciones educativas, clubes y organizaciones.',
    complexity: 'media',
    ejemploUrl: 'https://bts-arg.vercel.app/',
  },
  {
    id: 'webapp',
    order: 10,
    category: 'sistemas',
    title: 'Aplicación web interactiva',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    description:
      'Herramientas que responden en tiempo real: tableros, simuladores, mapas, editores o calculadoras propias de tu rubro.',
    benefit: 'Resuelve una tarea específica mejor que una planilla, sin instalar software pesado.',
    persona: 'Negocios con operaciones en tiempo real y equipos que necesitan una herramienta propia.',
    complexity: 'media',
    ejemploSlug: 'webapp',
  },
  {
    id: 'marketplace',
    order: 11,
    category: 'sistemas',
    title: 'Marketplace / directorio',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    description:
      'Plataforma con varios vendedores o prestadores, búsqueda con filtros, perfiles y reputación. Conecta oferta y demanda en un mismo lugar.',
    benefit: 'Reúne la oferta local y facilita que el cliente encuentre y compare opciones.',
    persona: 'Redes de servicios, clasificados, comunidades y hubs locales.',
    complexity: 'compleja',
    ejemploUrl: 'https://profesional-a-domicilio.vercel.app/',
  },
  {
    id: 'elearning',
    order: 12,
    category: 'sistemas',
    title: 'Plataforma de cursos (LMS)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
    description:
      'Cursos, módulos, progreso de alumnos, evaluaciones, certificados y cobros. Todo en un mismo sistema.',
    benefit: 'Escalás la enseñanza sin sumar tareas administrativas por cada alumno nuevo.',
    persona: 'Academias, instructores y empresas de capacitación.',
    complexity: 'compleja',
    ejemploSlug: 'elearning',
  },
  {
    id: 'erp',
    order: 13,
    category: 'sistemas',
    title: 'Sistema de gestión a medida',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    description:
      'Facturación, stock, compras, proveedores, caja y reportes en un único sistema. Reemplaza el combo de planillas y papeles.',
    benefit: 'La información deja de estar repartida y el cierre de mes se hace con datos confiables.',
    persona: 'PyMEs, distribuidoras, talleres y fábricas chicas.',
    complexity: 'compleja',
  },
  {
    id: 'saas',
    order: 14,
    category: 'sistemas',
    title: 'Producto digital con suscripción (SaaS)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    description:
      'Producto propio con cuentas de cliente, cobro recurrente y panel de administración. Tus clientes lo usan desde el navegador, sin instalar nada.',
    benefit: 'Ingreso recurrente y una plataforma que crece con cada cliente nuevo.',
    persona: 'Emprendedores con una idea validada y negocios que quieren vender acceso.',
    complexity: 'compleja',
  },
];

export function findServiceBySlug(slug: string): ServiceItem | undefined {
  return CATALOGO.find((s) => s.id === slug);
}

export function findCategory(id: ServiceCategoryId): ServiceCategory {
  return CATEGORIAS.find((category) => category.id === id) ?? CATEGORIAS[0];
}

/** Servicios que tienen página propia en `/servicios/[slug]`. */
export function getCatalogPages(): ServiceItem[] {
  return CATALOGO.filter((svc) => svc.id !== 'dashboard' && svc.id !== 'automations');
}

export function getComplexityLabel(level: string): string {
  return { simple: 'Sencillo', media: 'Medio', compleja: 'Complejo' }[level] || level;
}

export function getComplexityColors(level: string) {
  return {
    simple: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e', border: 'rgba(34,197,94,0.2)' },
    media: { bg: 'rgba(234,179,8,0.1)', text: '#eab308', border: 'rgba(234,179,8,0.2)' },
    compleja: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444', border: 'rgba(239,68,68,0.2)' },
  }[level] || { bg: 'var(--surface-2)', text: 'var(--muted-light)', border: 'var(--border)' };
}
