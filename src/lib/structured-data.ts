import { CATALOGO } from '@/lib/services';

const SITE_URL = 'https://bladopc.vercel.app';
const SITE_NAME = 'BladoPC · Blado';

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Blado',
    alternateName: 'BladoPC',
    jobTitle: 'Técnico Superior en Ciencia de Datos e IA',
    description:
      'Técnico Superior en Ciencia de Datos e IA (ISFDyT N.º 57, Chascomús) y desarrollador full-stack. Soluciones basadas en evidencia para PyMEs y emprendedores de Argentina y Sudamérica hispana.',
    url: SITE_URL,
    sameAs: [
      'https://github.com/GalvanAlexis',
      'https://www.linkedin.com/in/alexis-galvan',
      'mailto:alexisvladimirgalvan@gmail.com',
    ],
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'ISFDyT N.º 57',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chascomús',
        addressRegion: 'Buenos Aires',
        addressCountry: 'AR',
      },
    },
    knowsAbout: [
      'Ciencia de Datos',
      'Inteligencia Artificial Aplicada',
      'Diagnóstico de Datos',
      'Tableros de Decisión',
      'Proyección de Demanda',
      'Automatización de Procesos',
      'Python',
      'PostgreSQL',
      'Next.js',
      'TypeScript',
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
  const coreSolutions = CATALOGO.filter((svc) => svc.category === 'soluciones');

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_NAME,
    description:
      'Problemas reales de tu PyME, resueltos con datos e IA. Diagnóstico de datos, tableros de rentabilidad y ventas, proyección de demanda, automatización y sistemas web simples como vehículo.',
    url: SITE_URL,
    telephone: '+542241567142',
    email: 'alexisvladimirgalvan@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chascomús',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    areaServed: ['Chascomús', 'Buenos Aires', 'Argentina', 'Sudamérica hispana', 'Remoto'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Soluciones de Ciencia de Datos e IA para PyMEs',
      itemListElement: coreSolutions.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.title,
          description: svc.description,
          url: `${SITE_URL}/servicios/${svc.id}`,
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'BladoPC — Problemas reales de tu PyME, resueltos con datos e IA. Técnico Superior en Ciencia de Datos e IA en Chascomús, Argentina y Sudamérica hispana.',
    inLanguage: 'es-AR',
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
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
