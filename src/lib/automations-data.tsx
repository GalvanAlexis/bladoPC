export interface AutomationExample {
  id: string;
  title: string;
  desc: string;
  benefit: string;
  icon: React.ReactNode;
  features: string[];
  tech: string[];
}

export const AUTOMATION_EJEMPLOS: AutomationExample[] = [
  {
    id: 'atencion-247',
    title: 'Atención al cliente con IA 24/7',
    desc: 'Un asistente que responde consultas frecuentes, deriva los casos complejos y agenda turnos automáticamente usando tu propia base de conocimiento.',
    benefit: 'Tus clientes reciben respuesta al instante, a cualquier hora. El equipo se enfoca solo en los casos complejos: menos espera y más ventas.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    features: [
      'Base de conocimiento con las preguntas frecuentes de tu negocio',
      'Derivación inteligente a una persona cuando el asistente no puede resolver',
      'Agenda de turnos integrada con el calendario',
      'Historial de conversaciones por cliente',
      'Disponible en WhatsApp, web y redes sociales',
      'Reporte semanal de consultas resueltas y derivadas',
    ],
    tech: ['OpenAI / Claude', 'WhatsApp API', 'Calendly / Google Calendar', 'Panel en tiempo real'],
  },
  {
    id: 'extraccion-datos',
    title: 'Extracción inteligente de datos',
    desc: 'Lee facturas, comprobantes, PDFs y contratos, y los convierte automáticamente en datos ordenados para tu sistema.',
    benefit: 'Se termina el tipeo manual. Menos errores de carga y el equipo administrativo resuelve en minutos lo que antes llevaba horas.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    features: [
      'Reconocimiento de texto en PDFs, imágenes y capturas',
      'Extracción automática de montos, fechas, proveedores y conceptos',
      'Validación contra reglas del negocio (por ejemplo, facturas duplicadas)',
      'Exportación a Excel, CSV o directamente al sistema',
      'Procesamiento por lotes de muchos documentos a la vez',
      'Integración con sistemas contables',
    ],
    tech: ['OCR + LLM', 'Python / Node.js', 'PostgreSQL', 'Excel / CSV / API REST'],
  },
  {
    id: 'generacion-contenido',
    title: 'Generación automática de contenido',
    desc: 'Redacta publicaciones para redes, fichas de producto y newsletters con el tono de tu marca.',
    benefit: 'Mantenés las redes activas y publicás más seguido sin escribir cada pieza desde cero.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    features: [
      'Generación de publicaciones para Instagram, LinkedIn y Facebook',
      'Redacción de newsletters con el tono de tu marca',
      'Fichas de producto con descripciones optimizadas para buscadores',
      'Calendarización automática con sugerencia de mejor horario',
      'Variantes A/B para probar qué mensaje funciona mejor',
      'Revisión humana opcional antes de publicar',
    ],
    tech: ['GPT-4 / Claude', 'Canva API / Buffer', 'Analizador SEO', 'Programación de contenido'],
  },
  {
    id: 'routing-correos',
    title: 'Clasificación y derivación de correos',
    desc: 'Analiza cada correo entrante, lo clasifica por tema y lo envía al área correspondiente con un acuse automático.',
    benefit: 'Ningún correo se pierde en la bandeja de entrada: cada consulta llega al área correcta y el equipo responde más rápido.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    features: [
      'Clasificación automática por rubro: ventas, soporte, facturación, personal',
      'Detección de urgencia según palabras clave y tono del mensaje',
      'Respuesta de acuse personalizada por categoría',
      'Reenvío al responsable del área con prioridad asignada',
      'Estadísticas semanales: volumen, tiempos de respuesta y temas más consultados',
      'Integración con Gmail, Outlook y cualquier servidor IMAP',
    ],
    tech: ['Clasificador NLP', 'Gmail / Outlook API', 'Panel de métricas', 'Webhook a sistemas internos'],
  },
  {
    id: 'conciliacion-bancaria',
    title: 'Conciliación bancaria automática',
    desc: 'Conecta tu cuenta bancaria con la facturación. La IA cruza pagos, detecta diferencias y arma el reporte de conciliación.',
    benefit: 'El cierre contable que llevaba un día entero se resuelve en minutos y las diferencias aparecen al instante.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    features: [
      'Conexión directa con el home banking o la API de tu banco',
      'Cruce automático de extractos contra facturas emitidas y cobradas',
      'Detección de pagos no identificados para conciliar a mano',
      'Reporte de diferencias: montos, fechas y comprobantes faltantes',
      'Generación de asientos contables listos para exportar',
      'Notificaciones diarias de novedades sin abrir el sistema',
    ],
    tech: ['API bancaria', 'Python / Node.js', 'PostgreSQL', 'Exportación Excel / PDF'],
  },
];
