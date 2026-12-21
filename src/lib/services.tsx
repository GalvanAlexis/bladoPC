import React from 'react';

export type ServiceCategoryId = 'soluciones' | 'sistemas';

export interface ServiceCategory {
  id: ServiceCategoryId;
  kicker: string;
  title: string;
  outcome: string;
  audience: string;
}

export interface ServiceItem {
  id: string;
  order: number;
  category: ServiceCategoryId;
  solution?: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  problem: string;
  includes: string[];
  measure: string;
  persona: string;
  needs: string;
  complexity: 'simple' | 'media' | 'compleja';
}

export const CATEGORIAS: ServiceCategory[] = [
  {
    id: 'soluciones',
    kicker: 'Eje principal',
    title: 'Soluciones de Ciencia de Datos e IA',
    outcome:
      'Ocho formas concretas de pasar de los datos sueltos a decisiones con evidencia: diagnóstico, tableros, proyección de demanda, automatización, clientes, orden de IA, sistemas simples y capacitación.',
    audience:
      'Comercios, PyMEs y emprendimientos que quieren entender qué pasa en su negocio y decidir con más claridad.',
  },
  {
    id: 'sistemas',
    kicker: 'Bloque secundario',
    title: 'Sistemas web como vehículo',
    outcome:
      'Cuando una solución necesita una interfaz propia para usarse todos los días, construimos el sistema web mínimo que corresponde: landing, tienda, portal, gestión o aplicación instalable.',
    audience:
      'Negocios que ya tienen claro el dato o el proceso que quieren ordenar y necesitan la herramienta para ejecutarlo.',
  },
];

export const CATALOGO: ServiceItem[] = [
  {
    id: 'diagnostico-datos',
    order: 1,
    category: 'soluciones',
    solution: 'S1',
    title: 'Diagnóstico de datos del negocio',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
    description:
      'Revisamos qué datos tenés, dónde viven y cuánto se puede confiar en ellos. Es el punto de partida antes de armar un tablero, una automatización o un modelo.',
    problem:
      'Tenés información repartida entre planillas, el sistema del negocio, cuadernos y mensajes, y no sabés por dónde empezar ni qué decisión puede resolverse primero.',
    includes: [
      'Relevamiento de las fuentes de datos actuales: planillas, sistema, tickets y registros manuales.',
      'Revisión de calidad: datos faltantes, duplicados y criterios distintos.',
      'Matriz de oportunidades priorizada por esfuerzo e impacto para el negocio.',
      'Hoja de ruta corta con un primer piloto recomendado.',
    ],
    measure:
      'Se mide por la cantidad de fuentes relevadas, los problemas de calidad documentados y las decisiones que el negocio toma a partir del informe. No prometemos porcentajes de mejora antes de conocer tus datos.',
    persona:
      'Dueños y encargados que sienten que tienen datos pero no logran usarlos para decidir.',
    needs:
      'Acceso a las planillas, reportes o sistemas que ya usás, y una charla para entender cómo registrás ventas, costos y stock.',
    complexity: 'simple',
  },
  {
    id: 'dashboard',
    order: 2,
    category: 'soluciones',
    solution: 'S2',
    title: 'Tablero de rentabilidad y ventas',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" />
        <path d="M12 20V4" />
        <path d="M6 20v-6" />
      </svg>
    ),
    description:
      'Un tablero simple para ver ventas, costos, margen y evolución por producto o categoría sin armar planillas a mano.',
    problem:
      'No sabés con claridad cuánto ganás por producto, canal o mes, y el cierre de números depende de juntar planillas dispersas.',
    includes: [
      'Ordenamiento de ventas, costos y gastos en una base confiable.',
      'Tablero web con indicadores de ventas, margen y evolución mensual.',
      'Ranking de productos o categorías por rentabilidad.',
      'Capacitación breve para leer los números y exportar a Excel o PDF.',
    ],
    measure:
      'Antes de empezar acordamos una línea base (horas de cierre, productos analizados y decisiones pendientes). Después comparamos contra esa base y contra las decisiones efectivamente tomadas. Solo publicamos mejoras que surjan de datos reales del negocio.',
    persona:
      'Comercios y PyMEs que ya registran ventas pero deciden con planillas sueltas.',
    needs:
      'El historial de ventas y costos de los últimos meses, aunque esté repartido entre Excel, el sistema de facturación o el cuaderno.',
    complexity: 'media',
  },
  {
    id: 'prediccion',
    order: 3,
    category: 'soluciones',
    solution: 'S3',
    title: 'Proyección de demanda y stock',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M21 7v6h-6" />
      </svg>
    ),
    description:
      'Estimamos demanda futura con tu historial de ventas para comprar y reponer con más criterio, con supuestos y margen de error a la vista.',
    problem:
      'Comprás de más o te quedás sin stock en los productos que más rotan, sin una referencia clara de cuánto vas a vender.',
    includes: [
      'Análisis del historial de ventas, estacionalidad y rotación por producto.',
      'Modelo de proyección de demanda con supuestos y margen de error explicados.',
      'Puntos de reposición y alertas de quiebre o sobre-stock.',
      'Tablero o planilla de seguimiento de la proyección.',
    ],
    measure:
      'Comparamos el error del pronóstico contra las ventas reales, en unidades y en pesos, y lo contrastamos con el método actual del negocio. Después revisamos la evolución de quiebres y sobrantes durante un período acordado.',
    persona:
      'PyMEs y comercios con varios meses de ventas registradas que quieren planificar compras y producción.',
    needs:
      'El historial de ventas y stock por producto de los últimos meses, y el calendario de compras o producción que usás hoy.',
    complexity: 'compleja',
  },
  {
    id: 'automations',
    order: 4,
    category: 'soluciones',
    solution: 'S4',
    title: 'Automatización de tareas repetitivas',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    description:
      'Armamos flujos que cargan datos, generan reportes o clasifican consultas repetidas sin trabajo manual. La IA entra solo donde aporta.',
    problem:
      'Tu equipo pierde horas cargando los mismos datos en distintos lugares, armando reportes a mano o respondiendo siempre las mismas consultas.',
    includes: [
      'Detección de la tarea repetitiva más pesada y su costo en horas.',
      'Automatización funcionando con controles, avisos y revisión humana donde corresponde.',
      'Integración con las herramientas que ya usás: planillas, correo, WhatsApp o sistemas.',
      'Documentación simple del flujo y acompañamiento de ajustes.',
    ],
    measure:
      'Medimos horas semanales y errores de carga antes y después contra la línea base acordada antes de implementar. No prometemos ahorros que no surjan de esa comparación.',
    persona:
      'Negocios con tareas manuales repetitivas en administración, ventas o atención al cliente.',
    needs:
      'Una descripción de la tarea que más tiempo consume y acceso a las herramientas donde ocurre.',
    complexity: 'media',
  },
  {
    id: 'seguimiento-clientes',
    order: 5,
    category: 'soluciones',
    solution: 'S5',
    title: 'Clientes y seguimiento ordenado',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    description:
      'Consolidamos clientes y ventas para saber quién compra, quién dejó de hacerlo y a quién conviene contactar, con seguimiento ordenado.',
    problem:
      'No tenés una vista clara de quién te compra, quién dejó de comprar ni cuándo conviene volver a contactarlo; la información está repartida entre mensajes y planillas.',
    includes: [
      'Base de clientes unificada con historial de compras.',
      'Indicadores simples de frecuencia, ticket y recompra.',
      'Segmentación práctica para saber a quién contactar primero.',
      'Flujo de recordatorios o seguimiento, con revisión humana donde haga falta.',
    ],
    measure:
      'Medimos clientes inactivos identificados, contactos efectivamente realizados y cambios en la frecuencia de recompra contra la línea base, luego de un período acordado.',
    persona:
      'Comercios y servicios que venden a clientes recurrentes y no tienen su historial ordenado.',
    needs:
      'El listado de clientes y ventas de los últimos meses, más los canales por los que hoy hacés seguimiento.',
    complexity: 'media',
  },
  {
    id: 'diagnostico-ia',
    order: 6,
    category: 'soluciones',
    solution: 'S6',
    title: 'Diagnóstico y orden de IA en la PyME',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    ),
    description:
      'Revisamos qué herramientas de IA ya se usan en el negocio, ordenamos su uso con pautas mínimas y priorizamos un piloto medible.',
    problem:
      'Cada integrante del equipo usa la IA como puede, sin pautas comunes, y no está claro qué aporta valor, qué tareas se pueden automatizar ni cómo se cuidan los datos.',
    includes: [
      'Relevamiento de las herramientas de IA que ya se usan y de las tareas donde podrían aportar.',
      'Revisión de riesgos: datos sensibles, errores frecuentes y dependencia de herramientas.',
      'Pautas mínimas de uso de IA en una página, claras para todo el equipo.',
      'Un piloto acotado y medible para comprobar si conviene escalar.',
    ],
    measure:
      'Medimos el impacto del piloto contra la línea base acordada, la adopción de las pautas por parte del equipo y el tiempo ahorrado en tareas concretas.',
    persona:
      'PyMEs donde la IA ya entró de forma desordenada o donde quieren empezar sin improvisar.',
    needs:
      'Saber qué herramientas de IA usa hoy el equipo y para qué tareas, y acceso a un proceso concreto que quieran mejorar.',
    complexity: 'media',
  },
  {
    id: 'sistemas-web',
    order: 7,
    category: 'soluciones',
    solution: 'S7',
    title: 'Sistemas web simples',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    description:
      'Cuando el tablero o la automatización necesitan una interfaz propia, construimos el sistema web mínimo que se usa todos los días.',
    problem:
      'Los datos están en un lado y la operación en otro; necesitás una herramienta sencilla que el equipo use sin depender de planillas sueltas.',
    includes: [
      'Definición del sistema mínimo que resuelve el problema, sin funciones de más.',
      'Aplicación web responsive o sitio conectado a los datos reales del negocio.',
      'Usuarios y permisos básicos, respaldos y seguridad configurada.',
      'Capacitación del equipo y acompañamiento de ajustes.',
    ],
    measure:
      'Medimos el uso real de la herramienta con analítica propia (consultas, pedidos registrados o tareas completadas) y comparamos con la línea base del proceso anterior. Sin porcentajes prometidos de antemano.',
    persona:
      'Negocios que necesitan una interfaz propia para ordenar ventas, pedidos, clientes o tareas internas.',
    needs:
      'Contarnos cómo trabajás hoy, qué datos vas a cargar y quién va a usar el sistema.',
    complexity: 'media',
  },
  {
    id: 'capacitacion',
    order: 8,
    category: 'soluciones',
    solution: 'S8',
    title: 'Capacitación práctica para el equipo',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    description:
      'Talleres cortos con los datos reales del negocio para que el equipo use planillas, tableros e IA con criterio y sin depender de nadie.',
    problem:
      'Se compraron herramientas o se armó un tablero, pero el equipo no las usa bien y todo vuelve a depender de una sola persona.',
    includes: [
      'Taller práctico armado con los datos reales del negocio.',
      'Ejercicios para ordenar planillas, leer tableros y usar IA de forma responsable.',
      'Guía breve de una página para consultar después.',
      'Revisión de dudas concretas del equipo sobre sus tareas diarias.',
    ],
    measure:
      'Medimos qué tareas y herramientas adopta el equipo después del taller y cómo se usan en la rutina diaria, en comparación con la línea base.',
    persona:
      'Equipos chicos que necesitan ganar autonomía con las herramientas y los datos que ya tienen.',
    needs:
      'La lista de participantes, las herramientas que usan hoy y una o dos tareas reales para practicar.',
    complexity: 'simple',
  },
  {
    id: 'landing',
    order: 1,
    category: 'sistemas',
    title: 'Landing page / One-page',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
    description:
      'Una sola página enfocada en un objetivo: presentar un producto, recibir consultas o promocionar un lanzamiento. Rápida, clara y pensada para el celular.',
    problem:
      'Necesitás mostrar tu propuesta, recibir consultas o promocionar un lanzamiento en una sola página clara desde el celular.',
    includes: [
      'Diseño de una página enfocada en un objetivo concreto.',
      'Secciones claras, llamadas a la acción y enlaces a WhatsApp o formularios.',
      'Optimización para celular y carga rápida.',
      'Acompañamiento de ajustes después de la publicación.',
    ],
    measure:
      'Medimos visitas, consultas o clics en la acción principal con analítica propia configurada durante el proyecto, comparados con la línea base acordada.',
    persona: 'Emprendedores, comercios locales y lanzamientos que necesitan presencia rápida.',
    needs: 'Contarnos qué querés lograr, a quién le hablás y qué acción querés que haga el visitante.',
    complexity: 'simple',
  },
  {
    id: 'corporativa',
    order: 2,
    category: 'sistemas',
    title: 'Sitio corporativo / institucional',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    description:
      'Sitio de varias secciones con servicios, equipo y contacto. Transmite respaldo y responde las dudas típicas antes de la primera llamada.',
    problem:
      'Quien te busca por primera vez no encuentra información clara sobre tu empresa, tus servicios o tu equipo.',
    includes: [
      'Sitio de varias secciones con servicios, equipo y contacto.',
      'Estructura pensada para resolver las dudas típicas antes de la consulta.',
      'Optimización para celular y buscadores.',
      'Acompañamiento de ajustes después de la publicación.',
    ],
    measure:
      'Medimos consultas recibidas y páginas más vistas con analítica propia configurada durante el proyecto, comparadas con la línea base acordada.',
    persona: 'Empresas, estudios profesionales, consultoras y organizaciones.',
    needs: 'La información de tus servicios, tu equipo y tus formas de contacto.',
    complexity: 'simple',
  },
  {
    id: 'blog',
    order: 3,
    category: 'sistemas',
    title: 'Blog / gestor de contenidos',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    description:
      'Panel para publicar artículos, novedades o guías sin depender de un técnico. Categorías, búsqueda y estructura preparada para buscadores.',
    problem:
      'Querés publicar novedades o guías con regularidad sin depender de un técnico para cada cambio.',
    includes: [
      'Panel de administración simple para crear, editar y programar publicaciones.',
      'Categorías, búsqueda interna y estructura preparada para buscadores.',
      'Diseño de lectura cómodo en celular y escritorio.',
      'Capacitación breve para publicar sin ayuda.',
    ],
    measure:
      'Medimos publicaciones realizadas, visitas y consultas originadas en el contenido con analítica propia configurada durante el proyecto, comparadas con la línea base acordada.',
    persona: 'Creadores de contenido, medios, marcas personales y negocios que educan a su cliente.',
    needs: 'Los primeros textos o temas, el estilo de marca y quién va a publicar.',
    complexity: 'simple',
  },
  {
    id: 'ecommerce',
    order: 4,
    category: 'sistemas',
    title: 'Tienda online / E-commerce',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
    description:
      'Catálogo, carrito, cobros, stock y pedidos en un solo lugar. Se conecta con los medios de pago que ya usás y avisa cuando queda poco stock.',
    problem:
      'Querés vender online sin depender del horario del local y sin perder el control del stock ni de los pedidos.',
    includes: [
      'Catálogo con fichas de producto, variantes y búsqueda.',
      'Carrito, checkout y conexión con medios de pago y envíos.',
      'Control de stock con avisos de reposición y panel de pedidos.',
      'Capacitación para cargar productos y gestionar ventas.',
    ],
    measure:
      'Medimos pedidos confirmados, productos consultados y quiebres de stock con la analítica del propio comercio, comparados con la línea base acordada.',
    persona: 'Comercios, marcas y distribuidores que quieren sumar venta online.',
    needs: 'La lista de productos, precios, fotos, formas de pago y envío que usás hoy.',
    complexity: 'media',
  },
  {
    id: 'pwa',
    order: 5,
    category: 'sistemas',
    title: 'Aplicación web instalable (PWA)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12" y2="18" />
      </svg>
    ),
    description:
      'Web que se instala en el celular como una app, funciona con mala conexión y envía avisos. Sin pasar por las tiendas de aplicaciones.',
    problem:
      'Tus clientes o tu equipo usan el celular todo el día y necesitan una herramienta liviana que se abra como app sin descargar nada pesado.',
    includes: [
      'Aplicación web instalable en Android, iOS y escritorio.',
      'Funcionamiento básico con conexión intermitente.',
      'Avisos y accesos directos a las tareas frecuentes.',
      'Capacitación breve para usuarios y responsables.',
    ],
    measure:
      'Medimos instalaciones, aperturas y tareas completadas con analítica propia configurada durante el proyecto, comparadas con la línea base acordada.',
    persona: 'Negocios con uso intensivo del celular: pedidos, turnos, catálogos y fidelización.',
    needs: 'Las tareas concretas que el usuario debe poder hacer desde el celular.',
    complexity: 'media',
  },
  {
    id: 'portal',
    order: 6,
    category: 'sistemas',
    title: 'Portal de clientes / intranet',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    description:
      'Acceso privado con usuarios y permisos: cada cliente o empleado ve solo lo que le corresponde. Documentos, pedidos y reportes en un mismo lugar.',
    problem:
      'Cada consulta de clientes o del equipo obliga a buscar información dispersa y responder mensajes o llamados que podrían resolverse en un solo lugar.',
    includes: [
      'Acceso con usuarios y permisos por rol.',
      'Espacios para documentos, pedidos, reportes o trámites internos.',
      'Historial de movimientos y respaldos configurados.',
      'Capacitación para administradores y usuarios.',
    ],
    measure:
      'Medimos usuarios activos, consultas resueltas dentro del portal y tareas registradas con la analítica propia del sistema, comparadas con la línea base acordada.',
    persona: 'Empresas con equipos, instituciones educativas, clubes y organizaciones.',
    needs: 'La lista de usuarios y roles, y la información que cada uno debe poder ver o cargar.',
    complexity: 'media',
  },
  {
    id: 'webapp',
    order: 7,
    category: 'sistemas',
    title: 'Aplicación web interactiva',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    description:
      'Herramientas que responden en tiempo real: tableros, simuladores, mapas, editores o calculadoras propias de tu rubro.',
    problem:
      'Tenés una tarea específica que una planilla resuelve a medias y necesitás una herramienta propia que responda al instante.',
    includes: [
      'Definición de la tarea y las reglas del negocio que debe respetar.',
      'Aplicación web interactiva que calcula, simula o muestra datos en tiempo real.',
      'Diseño usable en celular y escritorio.',
      'Capacitación y ajustes posteriores a la entrega.',
    ],
    measure:
      'Medimos tareas completadas y tiempo de resolución con analítica propia configurada durante el proyecto, comparados con la línea base acordada.',
    persona: 'Negocios con operaciones en tiempo real y equipos que necesitan una herramienta propia.',
    needs: 'La descripción de la tarea, las reglas de cálculo y los datos de ejemplo con los que se va a probar.',
    complexity: 'media',
  },
  {
    id: 'marketplace',
    order: 8,
    category: 'sistemas',
    title: 'Marketplace / directorio',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    description:
      'Plataforma con varios vendedores o prestadores, búsqueda con filtros, perfiles y reputación. Conecta oferta y demanda en un mismo lugar.',
    problem:
      'Querés reunir oferta local o sectorial en un lugar donde el cliente pueda buscar, comparar y contactar.',
    includes: [
      'Perfiles de vendedores o prestadores con alta y edición.',
      'Búsqueda con filtros por rubro, ubicación o características.',
      'Consultas o pedidos con historial y valoraciones.',
      'Panel de administración y moderación.',
    ],
    measure:
      'Medimos perfiles activos, búsquedas realizadas y consultas concretadas con analítica propia configurada durante el proyecto, comparadas con la línea base acordada.',
    persona: 'Redes de servicios, clasificados, comunidades y hubs locales.',
    needs: 'Qué oferta vas a reunir, quién la carga y qué reglas de publicación o moderación aplican.',
    complexity: 'compleja',
  },
  {
    id: 'elearning',
    order: 9,
    category: 'sistemas',
    title: 'Plataforma de cursos (LMS)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    description:
      'Cursos, módulos, progreso de alumnos, evaluaciones, certificados y cobros. Todo en un mismo sistema.',
    problem:
      'Gestionás cursos por mensajes y planillas, y cada alumno nuevo suma tareas administrativas manuales.',
    includes: [
      'Estructura de cursos, módulos y lecciones.',
      'Inscripción, progreso de alumnos, evaluaciones y certificados.',
      'Cobros o accesos según el modelo que uses.',
      'Panel de seguimiento para docentes y administración.',
    ],
    measure:
      'Medimos alumnos inscriptos, lecciones completadas y tareas administrativas por inscripción con la analítica propia del sistema, comparadas con la línea base acordada.',
    persona: 'Academias, instructores y empresas de capacitación.',
    needs: 'El programa de los cursos, los contenidos y cómo gestionás inscripciones y cobros hoy.',
    complexity: 'compleja',
  },
  {
    id: 'erp',
    order: 10,
    category: 'sistemas',
    title: 'Sistema de gestión a medida',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    description:
      'Facturación, stock, compras, proveedores, caja y reportes en un único sistema. Reemplaza el combo de planillas y papeles.',
    problem:
      'La operación diaria vive en planillas y papeles separados, y el cierre de mes depende de conciliar datos a mano.',
    includes: [
      'Relevamiento del circuito operativo: ventas, compras, stock y caja.',
      'Sistema web a medida con los módulos que el negocio realmente usa.',
      'Usuarios y permisos por rol, respaldos y reportes básicos.',
      'Capacitación del equipo y acompañamiento de ajustes.',
    ],
    measure:
      'Medimos tiempo de cierre, errores de carga y tareas duplicadas contra la línea base acordada, con los registros del propio sistema.',
    persona: 'PyMEs, distribuidoras, talleres y fábricas chicas.',
    needs: 'Contarnos paso a paso cómo operás hoy y quién carga cada dato.',
    complexity: 'compleja',
  },
  {
    id: 'saas',
    order: 11,
    category: 'sistemas',
    title: 'Producto digital con suscripción (SaaS)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    description:
      'Producto propio con cuentas de cliente, cobro recurrente y panel de administración. Tus clientes lo usan desde el navegador, sin instalar nada.',
    problem:
      'Tenés una idea validada o un servicio que querés convertir en un producto digital que los clientes usen por suscripción.',
    includes: [
      'Definición del alcance mínimo del producto y sus planes.',
      'Cuentas de cliente, autenticación y panel de administración.',
      'Cobro recurrente y seguimiento del estado de las suscripciones.',
      'Tablero de uso y acompañamiento de los primeros clientes.',
    ],
    measure:
      'Medimos altas, uso del producto y renovaciones con la analítica propia de la plataforma, comparadas con la línea base acordada.',
    persona: 'Emprendedores con una idea validada y negocios que quieren vender acceso.',
    needs: 'La propuesta de valor, quién es el cliente y qué problema concreto resuelve el producto.',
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
  return CATALOGO;
}

/** Servicios de la misma categoría, ordenados por cercanía al servicio actual. */
export function getRelatedServices(slug: string, limit = 3): ServiceItem[] {
  const current = findServiceBySlug(slug);
  if (!current) return [];

  return CATALOGO.filter(
    (item) => item.category === current.category && item.id !== current.id
  )
    .sort((a, b) => {
      const distance = Math.abs(a.order - current.order) - Math.abs(b.order - current.order);
      return distance !== 0 ? distance : a.order - b.order;
    })
    .slice(0, Math.max(0, limit));
}

export function getComplexityLabel(level: string): string {
  return { simple: 'Sencillo', media: 'Medio', compleja: 'Complejo' }[level] || level;
}

export function getComplexityColors(level: string) {
  return {
    simple: {
      bg: 'var(--badge-simple-bg)',
      text: 'var(--badge-simple-text)',
      border: 'var(--badge-simple-border)',
    },
    media: {
      bg: 'var(--badge-media-bg)',
      text: 'var(--badge-media-text)',
      border: 'var(--badge-media-border)',
    },
    compleja: {
      bg: 'var(--badge-compleja-bg)',
      text: 'var(--badge-compleja-text)',
      border: 'var(--badge-compleja-border)',
    },
  }[level] || { bg: 'var(--surface-2)', text: 'var(--muted-light)', border: 'var(--border)' };
}
