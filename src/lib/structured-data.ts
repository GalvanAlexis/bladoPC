const SITE_URL = 'https://bladopc.vercel.app';
const SITE_NAME = 'BladoPC — Alexis Galván';

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Alexis Galván',
    givenName: 'Alexis',
    familyName: 'Galván',
    description: 'Especialista en Ciencia de Datos, IA y Desarrollo Full-Stack basado en Chascomús, Buenos Aires. Soluciones basadas en evidencia para PyMEs de toda Argentina.',
    url: SITE_URL,
    sameAs: [
      'https://github.com/GalvanAlexis',
      'https://www.linkedin.com/in/alexis-galvan',
      'mailto:alexisvladimirgalvan@gmail.com',
    ],
    knowsAbout: [
      'Data Science', 'Data Analysis', 'Business Intelligence', 'Machine Learning',
      'Python', 'PostgreSQL', 'Next.js', 'TypeScript', 'NLP', 'Automation',
    ],
    email: 'alexisvladimirgalvan@gmail.com',
    telephone: '+542241567142',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chascomús',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
  };
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    description: 'Consultoría en Ciencia de Datos, tableros de decisión, automatizaciones con IA y software a medida para PyMEs de Chascomús y toda Argentina.',
    url: SITE_URL,
    telephone: '+542241567142',
    email: 'alexisvladimirgalvan@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chascomús',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    areaServed: ['Chascomús', 'Buenos Aires', 'Argentina', 'Remoto'],
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Ciencia de Datos e IA',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Análisis de Datos y Tableros de Decisión',
            description: 'Ordenamiento de datos y tableros claros para controlar ventas, stock y márgenes en PyMEs.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Automatizaciones con IA y Software a Medida',
            description: 'Automatización de reportes, procesos repetitivos e integración de sistemas para negocios.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Ciencia de Datos Aplicada',
            description: 'Modelos predictivos de demanda, segmentación de clientes y decisiones basadas en evidencia.',
          },
        },
      ],
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: 'BladoPC — Ciencia de Datos, IA y decisiones científicas para PyMEs de Chascomús y toda Argentina.',
    inLanguage: 'es-AR',
  };
}

export function allStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personSchema(),
      localBusinessSchema(),
      websiteSchema(),
    ],
  };
}
