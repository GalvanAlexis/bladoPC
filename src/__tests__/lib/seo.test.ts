import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import {
  allStructuredData,
  localBusinessSchema,
  personSchema,
  serializeJsonLd,
  websiteSchema,
} from '@/lib/structured-data';
import { CATALOGO, getCatalogPages } from '@/lib/services';

describe('SEO, sitemap, robots y datos estructurados (ISS-222)', () => {
  it('sitemap incluye solo rutas vigentes y excluye /ejemplos, /admin y /mi-panel', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain('https://bladopc.vercel.app');
    expect(urls).toContain('https://bladopc.vercel.app/servicios');
    for (const route of [
      '/problemas',
      '/como-trabajo',
      '/sobre-mi',
      '/tecnologias',
      '/contacto',
      '/preguntas-frecuentes',
    ]) {
      expect(urls).toContain(`https://bladopc.vercel.app${route}`);
    }
    expect(entries).toHaveLength(8 + getCatalogPages().length);

    for (const url of urls) {
      expect(url).not.toMatch(/\/ejemplos|\/admin|\/mi-panel/);
    }

    const coreSolutionsCount = CATALOGO.filter((s) => s.category === 'soluciones').length;
    const priorityZeroEight = entries.filter((e) => e.priority === 0.8);
    expect(priorityZeroEight).toHaveLength(coreSolutionsCount);
  });

  it('robots permite el sitio y expone el sitemap', () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules[0] : config.rules;

    expect(rules.allow).toBe('/');
    expect(rules.disallow).toBeUndefined();
    expect(config.sitemap).toBe('https://bladopc.vercel.app/sitemap.xml');
  });

  it('serializeJsonLd escapa "<" para no cerrar la etiqueta script', () => {
    const serialized = serializeJsonLd({
      name: '</script><script>alert(1)</script>',
    });

    expect(serialized).not.toContain('</script>');
    expect(serialized).toContain('\\u003c/script>');
    expect(JSON.parse(serialized).name).toBe('</script><script>alert(1)</script>');
  });

  it('structured-data refleja el perfil de Técnico Superior en Ciencia de Datos e IA y las soluciones S1–S8', () => {
    const person = personSchema();
    expect(person.jobTitle).toBe('Técnico Superior en Ciencia de Datos e IA');
    expect(person.alumniOf.name).toBe('ISFDyT N.º 57');
    expect(person.name).toBe('Blado');
    expect(person).not.toHaveProperty('givenName');
    expect(person).not.toHaveProperty('familyName');

    const business = localBusinessSchema();
    expect(business.areaServed).toContain('Sudamérica hispana');

    const coreSolutions = CATALOGO.filter((s) => s.category === 'soluciones');
    expect(business.hasOfferCatalog.itemListElement).toHaveLength(coreSolutions.length);

    for (const item of business.hasOfferCatalog.itemListElement) {
      expect(item.itemOffered.url).toMatch(/^https:\/\/bladopc\.vercel\.app\/servicios\//);
      expect(item.itemOffered.url).not.toMatch(/\/ejemplos/);
    }

    const website = websiteSchema();
    expect(website.inLanguage).toBe('es-AR');

    const graph = allStructuredData();
    expect(graph['@graph']).toHaveLength(3);
  });
});
