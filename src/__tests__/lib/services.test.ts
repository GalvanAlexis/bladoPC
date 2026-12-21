import {
  CATALOGO,
  CATEGORIAS,
  findCategory,
  findServiceBySlug,
  getCatalogPages,
  getRelatedServices,
  type ServiceItem,
} from '@/lib/services';

const MAIN_VARIANTS: Array<[string, string]> = [
  ['S1', 'diagnostico-datos'],
  ['S2', 'dashboard'],
  ['S3', 'prediccion'],
  ['S4', 'automations'],
  ['S5', 'seguimiento-clientes'],
  ['S6', 'diagnostico-ia'],
  ['S7', 'sistemas-web'],
  ['S8', 'capacitacion'],
];

const SYSTEM_SLUGS = [
  'landing',
  'corporativa',
  'blog',
  'ecommerce',
  'pwa',
  'portal',
  'webapp',
  'marketplace',
  'elearning',
  'erp',
  'saas',
];

function fullText(item: ServiceItem): string {
  return [
    item.title,
    item.description,
    item.problem,
    item.measure,
    item.persona,
    item.needs,
    ...item.includes,
  ].join(' ');
}

describe('Catálogo de servicios por solución (ISS-218)', () => {
  it('agrupa las soluciones S1–S8 como eje principal y los sistemas web como bloque secundario', () => {
    expect(CATEGORIAS.map((c) => c.id)).toEqual(['soluciones', 'sistemas']);
    expect(CATEGORIAS[0].title).toMatch(/soluciones de ciencia de datos e ia/i);
    expect(CATEGORIAS[1].title).toMatch(/sistemas web como vehículo/i);

    const main = CATALOGO.filter((s) => s.category === 'soluciones').sort(
      (a, b) => a.order - b.order
    );
    expect(main).toHaveLength(8);
    expect(main.map((s) => [s.solution, s.id])).toEqual(MAIN_VARIANTS);
    expect(main[0].title).toMatch(/diagnóstico de datos del negocio/i);
    expect(main[1].title).toMatch(/tablero de rentabilidad y ventas/i);
    expect(main[2].title).toMatch(/proyección de demanda y stock/i);
    expect(main[3].title).toMatch(/automatización de tareas repetitivas/i);
    expect(main[4].title).toMatch(/clientes y seguimiento ordenado/i);
    expect(main[5].title).toMatch(/diagnóstico y orden de ia en la pyme/i);
    expect(main[6].title).toMatch(/sistemas web simples/i);
    expect(main[7].title).toMatch(/capacitación práctica para el equipo/i);

    const systems = CATALOGO.filter((s) => s.category === 'sistemas').sort(
      (a, b) => a.order - b.order
    );
    expect(systems).toHaveLength(11);
    expect(systems.map((s) => s.id)).toEqual(SYSTEM_SLUGS);
  });

  it('cada servicio responde problema, qué incluye, cómo se mide, para quién es y qué necesita del negocio', () => {
    for (const item of CATALOGO) {
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
      expect(item.problem.trim().length).toBeGreaterThan(0);
      expect(item.includes.length).toBeGreaterThanOrEqual(3);
      expect(item.measure.trim().length).toBeGreaterThan(0);
      expect(item.persona.trim().length).toBeGreaterThan(0);
      expect(item.needs.trim().length).toBeGreaterThan(0);
    }
  });

  it('no conserva beneficios inventados, porcentajes ni bloques de ejemplo', () => {
    for (const item of CATALOGO) {
      expect(item).not.toHaveProperty('benefit');
      expect(item).not.toHaveProperty('examples');
      expect(fullText(item)).not.toMatch(/%/);
      expect(fullText(item).toLowerCase()).not.toMatch(/ejemplo real/);
    }

    for (const category of CATEGORIAS) {
      const text = [category.title, category.outcome, category.audience].join(' ');
      expect(text).not.toMatch(/%/);
      expect(text.toLowerCase()).not.toMatch(/ejemplo real/);
    }
  });

  it('resuelve búsquedas por slug, categoría y páginas del catálogo', () => {
    expect(findServiceBySlug('dashboard')?.solution).toBe('S2');
    expect(findServiceBySlug('diagnostico-ia')?.category).toBe('soluciones');
    expect(findServiceBySlug('no-existe')).toBeUndefined();
    expect(findCategory('sistemas').id).toBe('sistemas');
    expect(findCategory('inexistente' as never).id).toBe('soluciones');
    expect(getCatalogPages()).toHaveLength(19);
  });

  it('devuelve servicios relacionados de la misma categoría ordenados por cercanía', () => {
    expect(getRelatedServices('dashboard').map((item) => item.id)).toEqual([
      'diagnostico-datos',
      'prediccion',
      'automations',
    ]);
    expect(getRelatedServices('capacitacion').map((item) => item.id)).toEqual([
      'sistemas-web',
      'diagnostico-ia',
      'seguimiento-clientes',
    ]);
    expect(getRelatedServices('landing').map((item) => item.id)).toEqual([
      'corporativa',
      'blog',
      'ecommerce',
    ]);
    expect(getRelatedServices('dashboard', 2)).toHaveLength(2);
    expect(getRelatedServices('no-existe')).toEqual([]);
    expect(getRelatedServices('dashboard')).not.toEqual(
      expect.arrayContaining([expect.objectContaining({ id: 'dashboard' })])
    );
  });
});
