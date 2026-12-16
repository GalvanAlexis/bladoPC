const SITE_URL = 'https://bladopc.vercel.app';
const SITE_NAME = 'BladoPC — Alexis Galván';

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Alexis Galván',
    givenName: 'Alexis',
    familyName: 'Galván',
    description: 'Técnico Superior en Ciencia de Datos e IA y desarrollador full-stack en Chascomús, Buenos Aires. Soluciones basadas en evidencia para PyMEs de Argentina y Sudamérica hispana.',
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
      name: 'Soluciones de Ciencia de Datos e IA',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Diagnóstico de datos del negocio',
            description: 'Relevamiento de fuentes, calidad de datos y hoja de ruta con un primer piloto recomendado.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tablero de rentabilidad y ventas',
            description: 'Base ordenada y tablero simple para ver ventas, costos, margen y evolución por producto.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Proyección de demanda y stock',
            description: 'Pronóstico de demanda con supuestos y margen de error explícitos, y alertas de reposición.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Automatización de tareas repetitivas',
            description: 'Flujos que cargan datos, generan reportes o clasifican consultas, con revisión humana donde corresponde.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Clientes y seguimiento ordenado',
            description: 'Base de clientes unificada, indicadores de recompra y flujo de seguimiento.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Diagnóstico y orden de IA en la PyME',
            description: 'Relevamiento de herramientas de IA, pautas mínimas de uso y un piloto medible.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sistemas web simples',
            description: 'Aplicación web o sitio mínimo conectado a los datos reales del negocio, con sistemas web como vehículo.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Capacitación práctica para el equipo',
            description: 'Talleres con datos reales del negocio para usar planillas, tableros e IA con criterio.',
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
