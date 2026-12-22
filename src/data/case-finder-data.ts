export interface CaseProfile {
  id: string;
  label: string;
}

export interface CaseItem {
  id: string;
  title: string;
  problem: string;
  solution: string;
  firstStep: string;
  serviceId: string;
  serviceTitle: string;
  profiles: string[];
  keywords: string;
}

export const CASE_PROFILES: CaseProfile[] = [
  { id: 'redes', label: 'Vendo por redes o web' },
  { id: 'local', label: 'Tengo un local o comercio' },
  { id: 'servicios', label: 'Doy servicios' },
  { id: 'empresa', label: 'Tengo una empresa o equipo' },
  { id: 'produce', label: 'Produzco o distribuyo' },
];

export const CASE_ITEMS: CaseItem[] = [
  {
    id: 'rentabilidad-productos',
    title: 'No sé cuánto gano por producto',
    problem:
      'Vendo bien en volumen, pero no tengo claro qué producto deja plata y cuál solo mueve mercadería.',
    solution:
      'Ordenamos ventas, costos y gastos en una base confiable y armamos un tablero simple con margen por producto y evolución mensual.',
    firstStep: 'Revisamos juntos tu historial de ventas y costos de los últimos meses.',
    serviceId: 'dashboard',
    serviceTitle: 'Tablero de rentabilidad y ventas',
    profiles: ['redes', 'local', 'produce', 'empresa'],
    keywords: 'margen ganancia rentabilidad producto precio costo plata',
  },
  {
    id: 'ventas-redes',
    title: 'Vendo por Instagram y WhatsApp, pero no sé qué me trae clientes',
    problem:
      'Tengo redes y mensajes, pero no una web ni forma de medir de dónde llegan los pedidos.',
    solution:
      'Construimos una web simple conectada a tu operación y medimos visitas, consultas y pedidos con analítica propia.',
    firstStep: 'Definimos qué querés que haga tu web y qué indicadores necesitás medir.',
    serviceId: 'sistemas-web',
    serviceTitle: 'Sistemas web simples',
    profiles: ['redes', 'local', 'servicios'],
    keywords: 'instagram whatsapp web redes ventas online tienda pedidos clientes',
  },
  {
    id: 'stock-quiebres',
    title: 'Compro de más o me quedo sin stock',
    problem:
      'No tengo una referencia clara de cuánto voy a vender y termino con sobrantes o quiebres en los productos que más rotan.',
    solution:
      'Analizamos tu historial de ventas y estacionalidad para estimar demanda, puntos de reposición y alertas, con supuestos y margen de error a la vista.',
    firstStep: 'Juntamos el historial de ventas y stock por producto de los últimos meses.',
    serviceId: 'prediccion',
    serviceTitle: 'Proyección de demanda y stock',
    profiles: ['local', 'redes', 'produce'],
    keywords: 'stock inventario reposicion compra demanda temporada quiebre sobrante',
  },
  {
    id: 'tareas-repetitivas',
    title: 'Cargo los mismos datos en tres lugares y pierdo horas',
    problem:
      'El equipo carga pedidos o arma reportes a mano en distintas planillas y herramientas.',
    solution:
      'Detectamos la tarea más pesada y armamos un flujo que la hace sola, con controles y revisión humana donde hace falta.',
    firstStep: 'Elegimos juntos la tarea repetitiva que más tiempo consume hoy.',
    serviceId: 'automations',
    serviceTitle: 'Automatización de tareas repetitivas',
    profiles: ['redes', 'local', 'servicios', 'empresa', 'produce'],
    keywords: 'planillas excel carga manual reportes repetir horas administracion',
  },
  {
    id: 'clientes-seguimiento',
    title: 'No sé quién me compra ni a quién volver a llamar',
    problem:
      'La información de clientes está repartida entre mensajes y planillas, y no sé quién dejó de comprar.',
    solution:
      'Unificamos clientes y ventas, calculamos frecuencia, ticket y recompra, y ordenamos el seguimiento.',
    firstStep: 'Reunimos el listado de clientes y compras que ya tenés.',
    serviceId: 'seguimiento-clientes',
    serviceTitle: 'Clientes y seguimiento ordenado',
    profiles: ['redes', 'local', 'servicios', 'empresa'],
    keywords: 'clientes seguimiento recompra fidelizar contactar presupuestos',
  },
  {
    id: 'datos-repartidos',
    title: 'Tengo datos en planillas, cuadernos y sistemas que no se hablan',
    problem:
      'La información vive en cuatro lados distintos y el stock del Excel siempre está desactualizado.',
    solution:
      'Relevamos las fuentes, revisamos su calidad y priorizamos una hoja de ruta corta con un primer piloto recomendado.',
    firstStep: 'Hacemos una lista de dónde registrás ventas, costos y stock hoy.',
    serviceId: 'diagnostico-datos',
    serviceTitle: 'Diagnóstico de datos del negocio',
    profiles: ['redes', 'local', 'servicios', 'empresa', 'produce'],
    keywords: 'datos planillas excel cuaderno sistemas ordenar informacion desorden',
  },
  {
    id: 'ia-desordenada',
    title: 'Cada uno usa ChatGPT como quiere',
    problem:
      'El equipo usa herramientas de IA sin criterio y no sé si ahorramos tiempo ni si los datos están protegidos.',
    solution:
      'Revisamos herramientas y riesgos, definimos pautas mínimas de uso y elegimos un piloto medible.',
    firstStep: 'Revisamos qué herramientas de IA usa hoy el equipo y para qué.',
    serviceId: 'diagnostico-ia',
    serviceTitle: 'Diagnóstico y orden de IA en la PyME',
    profiles: ['servicios', 'empresa'],
    keywords: 'inteligencia artificial chatgpt ia equipo datos protegidos riesgo',
  },
  {
    id: 'capacitacion-herramientas',
    title: 'Compré herramientas pero nadie las usa bien',
    problem:
      'Se incorporó un sistema o una herramienta nueva, pero el equipo sigue trabajando como antes.',
    solution:
      'Talleres cortos con los datos reales del negocio: planillas ordenadas, tableros, IA responsable y ejercicios prácticos.',
    firstStep: 'Acordamos qué herramienta o tarea necesita el equipo dominar primero.',
    serviceId: 'capacitacion',
    serviceTitle: 'Capacitación práctica para el equipo',
    profiles: ['local', 'servicios', 'empresa'],
    keywords: 'capacitacion taller equipo herramientas aprender usar',
  },
  {
    id: 'caja-justa',
    title: 'Cobro a 30 días y pago al contado',
    problem:
      'No sé cuánto puedo invertir sin quedarme sin caja en el mes.',
    solution:
      'Ordenamos ventas, costos y cobros en un tablero simple para ver el flujo mensual y decidir con margen.',
    firstStep: 'Revisamos tus últimos meses de ventas, costos y plazos de cobro.',
    serviceId: 'dashboard',
    serviceTitle: 'Tablero de rentabilidad y ventas',
    profiles: ['local', 'servicios', 'empresa', 'produce'],
    keywords: 'caja flujo efectivo cobro plazo invertir plata',
  },
  {
    id: 'consultas-repetidas',
    title: 'Respondo siempre las mismas consultas',
    problem:
      'Gran parte del día se va en contestar las mismas preguntas por WhatsApp o correo.',
    solution:
      'Armamos respuestas o clasificaciones automáticas con revisión humana donde corresponde, integradas a tus herramientas.',
    firstStep: 'Anotamos las cinco preguntas más repetidas que recibe el negocio.',
    serviceId: 'automations',
    serviceTitle: 'Automatización de tareas repetitivas',
    profiles: ['redes', 'servicios', 'empresa'],
    keywords: 'whatsapp mensajes consultas respuestas atencion repetidas',
  },
  {
    id: 'tienda-online-rentable',
    title: 'Tengo tienda online y no sé qué productos me dejan plata',
    problem:
      'Las ventas de la tienda se ven bien, pero el margen real después de costos y envíos es una incógnita.',
    solution:
      'Unificamos ventas, costos y gastos y armamos un tablero por producto, categoría y canal.',
    firstStep: 'Exportamos el historial de ventas y costos de tu tienda.',
    serviceId: 'dashboard',
    serviceTitle: 'Tablero de rentabilidad y ventas',
    profiles: ['redes', 'local', 'produce'],
    keywords: 'tienda online ecommerce envios margen ganancia productos vender web',
  },
  {
    id: 'produccion-estacional',
    title: 'Quiero planificar la producción sin sobrantes ni faltantes',
    problem:
      'La producción se decide a ojo y cambia según la temporada, pero no tengo una referencia de cuánto vender.',
    solution:
      'Proyectamos demanda con tu historial, detectamos estacionalidad y definimos puntos de reposición y alertas.',
    firstStep: 'Revisamos ventas mensuales por producto y tu calendario de producción.',
    serviceId: 'prediccion',
    serviceTitle: 'Proyección de demanda y stock',
    profiles: ['produce', 'empresa'],
    keywords: 'produccion fabrica estacionalidad planificar compras insumos demanda',
  },
  {
    id: 'presupuestos-seguimiento',
    title: 'Se me escapan presupuestos y seguimientos',
    problem:
      'Los presupuestos se envían y no hay un orden para saber a quién volver a contactar.',
    solution:
      'Clasificamos clientes y oportunidades, armamos un tablero simple y automatizamos recordatorios con revisión humana.',
    firstStep: 'Revisamos cómo registrás hoy los presupuestos y clientes.',
    serviceId: 'seguimiento-clientes',
    serviceTitle: 'Clientes y seguimiento ordenado',
    profiles: ['servicios', 'empresa'],
    keywords: 'presupuestos seguimiento clientes oportunidades ventas servicios',
  },
  {
    id: 'empezar-por-algo',
    title: 'No sé por dónde empezar',
    problem:
      'Sé que los datos sirven, pero no sé cuál es el primer paso concreto ni a quién pedírselo.',
    solution:
      'Hacemos un diagnóstico corto: qué datos tenés, qué decisiones querés tomar y qué primer piloto conviene.',
    firstStep: 'Una charla corta para entender cómo trabaja hoy tu negocio.',
    serviceId: 'diagnostico-datos',
    serviceTitle: 'Diagnóstico de datos del negocio',
    profiles: ['redes', 'local', 'servicios', 'empresa', 'produce'],
    keywords: 'empezar comenzar no se por donde primero ayuda diagnostico',
  },
  {
    id: 'campana-sin-landing',
    title: 'Hago pauta o promos y mando todo a un chat sin filtro',
    problem:
      'La gente pregunta precio por mensaje y se enfría antes de entender qué ofrezco ni dejar sus datos.',
    solution:
      'Armamos una página enfocada en una oferta clara, con preguntas frecuentes breves, contacto medido y salida ordenada a WhatsApp.',
    firstStep: 'Definimos cuál es tu servicio o promoción principal y qué duda frena hoy la consulta.',
    serviceId: 'landing',
    serviceTitle: 'Landing page / One-page',
    profiles: ['redes', 'servicios', 'local'],
    keywords: 'publicidad pauta anuncios landing pagina consultas filtro whatsapp',
  },
  {
    id: 'catalogo-desactualizado',
    title: 'Paso precios y fotos a mano por WhatsApp cada día',
    problem:
      'Cada cliente pide la lista actualizada y perdemos tiempo enviando PDFs o respondiendo precios uno por uno.',
    solution:
      'Montamos una tienda o catálogo online propio con precios, stock y pedidos ordenados listos para medir qué se vende más.',
    firstStep: 'Ordenamos tus categorías principales y la forma en que hoy tomás los pedidos.',
    serviceId: 'ecommerce',
    serviceTitle: 'Tienda online / E-commerce',
    profiles: ['redes', 'local', 'produce'],
    keywords: 'catalogo precios pdf pedidos tienda online carrito stock whatsapp',
  },
  {
    id: 'clientes-piden-estado',
    title: 'Me llaman todo el día para preguntar cómo va su pedido o trámite',
    problem:
      'El equipo frena el trabajo para responder estados, facturas o archivos por correo y teléfono.',
    solution:
      'Creamos un portal privado donde cada cliente entra con su usuario y ve el estado de sus pedidos, historial y documentos.',
    firstStep: 'Listamos qué información te piden con más frecuencia tus clientes.',
    serviceId: 'portal',
    serviceTitle: 'Portal de clientes / intranet',
    profiles: ['servicios', 'empresa', 'produce'],
    keywords: 'portal clientes estado pedido facturas documentos intranet autogestion',
  },
  {
    id: 'excel-se-rompe',
    title: 'Nuestra planilla compartida se rompe o alguien borra fórmulas',
    problem:
      'Todo el negocio depende de un Excel gigante donde varios tocan al mismo tiempo y aparecen errores difíciles de rastrear.',
    solution:
      'Reemplazamos esa planilla frágil por un sistema de gestión a medida con roles, validaciones y base de datos ordenada.',
    firstStep: 'Revisamos la planilla actual y los pasos críticos que no pueden fallar.',
    serviceId: 'erp',
    serviceTitle: 'Sistema de gestión a medida',
    profiles: ['empresa', 'produce', 'local'],
    keywords: 'excel planilla compartida formulas errores sistema gestion base datos',
  },
  {
    id: 'turnos-agenda-caos',
    title: 'Se superponen turnos o pierdo reservas por mensajes sueltos',
    problem:
      'Anotamos turnos entre WhatsApp, agenda de papel y recordatorios sueltos, y se escapan horarios.',
    solution:
      'Desarrollamos una aplicación web simple para tomar reservas, confirmar horarios y registrar asistencia sin cruces.',
    firstStep: 'Mapeamos tus días, horarios y reglas de confirmación actuales.',
    serviceId: 'webapp',
    serviceTitle: 'Aplicación web interactiva',
    profiles: ['servicios', 'local'],
    keywords: 'turnos agenda reservas horarios clientes servicios cancelaciones',
  },
  {
    id: 'sucursales-sin-comparar',
    title: 'Tengo más de un local o vendedor y no sé cómo rinde cada uno',
    problem:
      'Veo el total al fin del mes, pero no puedo comparar sucursales, turnos ni vendedores a tiempo.',
    solution:
      'Centralizamos las ventas de cada punto en un tablero comparativo para detectar desvíos y productos fuertes por zona.',
    firstStep: 'Revisamos qué sistema o planilla usa cada sucursal o vendedor hoy.',
    serviceId: 'dashboard',
    serviceTitle: 'Tablero de rentabilidad y ventas',
    profiles: ['local', 'empresa'],
    keywords: 'sucursales locales vendedores comparar rendimiento ventas equipo',
  },
  {
    id: 'precios-desfasados',
    title: 'Actualizo listas de precios tarde y vendo con margen viejo',
    problem:
      'Cuando cambian costos de proveedores o insumos, tardo días en recalcular listas y pierdo margen sin notarlo.',
    solution:
      'Automatizamos la actualización de costos y alertas de margen sobre tus listas y planillas con validación antes de publicar.',
    firstStep: 'Vemos cómo recibís listas de proveedores y cómo calculás hoy tus precios.',
    serviceId: 'automations',
    serviceTitle: 'Automatización de tareas repetitivas',
    profiles: ['local', 'produce', 'empresa'],
    keywords: 'precios costos proveedores listas inflacion margen actualizar',
  },
  {
    id: 'despacho-distribucion',
    title: 'No tengo claro qué zona o cliente mayorista conviene priorizar',
    problem:
      'Repartimos en varias zonas y clientes, pero no medimos frecuencia de compra ni rentabilidad por recorrido.',
    solution:
      'Analizamos historial de entregas, ticket y frecuencia por cliente/zona para ordenar rutas, visitas y recompra.',
    firstStep: 'Reunimos los remitos o ventas por cliente y localidad de los últimos meses.',
    serviceId: 'seguimiento-clientes',
    serviceTitle: 'Clientes y seguimiento ordenado',
    profiles: ['produce', 'empresa'],
    keywords: 'mayorista distribucion reparto zonas clientes frecuencia ticket',
  },
  {
    id: 'imagen-profesional-b2b',
    title: 'Cuando me buscan en Google no encuentran nada claro de mi empresa',
    problem:
      'Perdemos confianza frente a clientes más grandes porque solo tenemos un perfil de red social desordenado.',
    solution:
      'Construimos un sitio institucional claro con servicios, casos, preguntas frecuentes y vías directas de contacto medidas.',
    firstStep: 'Definimos qué tiene que entender un cliente nuevo en los primeros segundos.',
    serviceId: 'corporativa',
    serviceTitle: 'Sitio corporativo / institucional',
    profiles: ['servicios', 'empresa', 'produce'],
    keywords: 'sitio web institucional empresa google confianza b2b presencia',
  },
  {
    id: 'onboarding-equipo-rotacion',
    title: 'Cada vez que entra alguien nuevo tengo que explicar todo de cero',
    problem:
      'Los procesos viven en la cabeza de dos personas y capacitar a alguien lleva semanas.',
    solution:
      'Ordenamos guías prácticas cortas o una plataforma interna de capacitación con los flujos y herramientas reales del equipo.',
    firstStep: 'Identificamos las cinco tareas básicas que toda persona nueva necesita aprender.',
    serviceId: 'elearning',
    serviceTitle: 'Plataforma de cursos (LMS)',
    profiles: ['empresa', 'servicios'],
    keywords: 'capacitacion onboarding equipo procesos cursos internos rotacion',
  },
];
