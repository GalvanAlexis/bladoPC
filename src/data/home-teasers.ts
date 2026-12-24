export interface HomeTeaser {
  href: string;
  kicker: string;
  title: string;
  description: string;
}

export const HOME_TEASERS: HomeTeaser[] = [
  {
    href: '/servicios',
    kicker: 'Soluciones',
    title: 'Servicios y catálogo',
    description:
      'Ocho soluciones por caso y sistemas web simples, con problema, entregable y forma de medir.',
  },
  {
    href: '/problemas',
    kicker: 'Problemas frecuentes',
    title: 'Todos los problemas frecuentes',
    description:
      'Los casos frecuentes con su solución, primer paso y contacto directo por WhatsApp.',
  },
  {
    href: '/como-trabajo',
    kicker: 'Método',
    title: 'Cómo trabajo',
    description:
      'Cuatro pasos claros: charla inicial, diagnóstico con línea base, implementación y medición.',
  },
  {
    href: '/sobre-mi',
    kicker: 'Perfil',
    title: 'Sobre mí',
    description:
      'Quién está detrás de BladoPC y cómo trabajo con datos reales, sin fórmulas mágicas.',
  },
  {
    href: '/preguntas-frecuentes',
    kicker: 'Dudas',
    title: 'Preguntas frecuentes',
    description:
      'Qué necesitás para empezar, cuánto tarda, cómo se mide el resultado y si atiende fuera de Chascomús.',
  },
  {
    href: '/tecnologias',
    kicker: 'Para equipos técnicos',
    title: 'Tecnologías y stack',
    description:
      'Todo lo que corre en este sitio, otras herramientas que trabajé y proyectos para revisar.',
  },
];
