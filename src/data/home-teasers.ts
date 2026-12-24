export interface HomeTeaser {
  href: string;
  kicker: string;
  title: string;
  description: string;
  featured?: boolean;
  preview?: string[];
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
    href: '/preguntas-frecuentes',
    kicker: 'Dudas',
    title: 'Preguntas frecuentes',
    description:
      'Qué necesitás para empezar, cuánto tarda, cómo se mide el resultado y si atiende fuera de Chascomús.',
    featured: true,
    preview: [
      '¿Qué necesito tener para empezar?',
      '¿Cuánto tarda?',
      '¿Cómo se mide el resultado?',
    ],
  },
];
