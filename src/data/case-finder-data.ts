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
];
