import fs from 'fs';
import path from 'path';
import { allStructuredData, personSchema } from '@/lib/structured-data';

const root = process.cwd();
const globalsCss = fs.readFileSync(
  path.join(root, 'src', 'app', 'globals.css'),
  'utf8'
);
const layoutSource = fs.readFileSync(
  path.join(root, 'src', 'app', 'layout.tsx'),
  'utf8'
);

function readTokenBlock(selector: string): Record<string, string> {
  const start = globalsCss.indexOf(selector);
  if (start === -1) throw new Error(`No se encontró el bloque ${selector}`);
  const open = globalsCss.indexOf('{', start);
  const close = globalsCss.indexOf('}', open);
  const body = globalsCss.slice(open + 1, close);
  const tokens: Record<string, string> = {};
  for (const match of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    tokens[match[1]] = match[2].trim();
  }
  return tokens;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as [
    number,
    number,
    number,
  ];
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex)
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground: string, background: string): number {
  const l1 = luminance(foreground);
  const l2 = luminance(background);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const light = readTokenBlock(':root, .blado-light {');
const dark = readTokenBlock('\n.blado-dark {');

describe('Identidad "Blado" y sistema visual blanco cuadriculado (ISS-226)', () => {
  it('no expone el nombre real en los datos estructurados y usa "Blado"', () => {
    const person = personSchema();
    expect(person.name).toBe('Blado');
    expect(JSON.stringify(allStructuredData())).not.toMatch(/Alexis Galván/);
  });

  it('el tema claro usa fondo blanco y cuadrícula de dos escalas', () => {
    expect(globalsCss).toMatch(/--background:\s*#ffffff;/);
    expect(globalsCss).toMatch(/--surface:\s*#ffffff;/);
    expect(globalsCss).toMatch(/--grid-line-major:/);
    expect(globalsCss).toMatch(/background-size:\s*140px 140px,\s*140px 140px,\s*28px 28px,\s*28px 28px;/);
  });
});

describe('Paleta acotada blanco, dorado y rojo (ISS-236)', () => {
  it('declara el blanco primario con dorado y rojo en tema claro', () => {
    expect(light['--background']).toBe('#ffffff');
    expect(light['--surface']).toBe('#ffffff');
    expect(light['--accent']).toBe('#8a6a0a');
    expect(light['--red']).toBe('#b91c1c');
    expect(light['--whatsapp']).toBe('#25d366');
    expect(light['--whatsapp-hover']).toBe('#1ebe5b');
    expect(light['--wa-text']).toBeUndefined();
  });

  it('declara la paleta cálida oscura con dorado y rojo legibles', () => {
    expect(dark['--background']).toBe('#12100c');
    expect(dark['--accent']).toBe('#e8c56a');
    expect(dark['--red']).toBe('#c81e1e');
    expect(dark['--whatsapp']).toBe('#25d366');
    expect(dark['--wa-text']).toBeUndefined();
  });

  it('la acción principal y el enlace contextual son rojos; el verde queda solo en el logo (ISS-237, ISS-239)', () => {
    expect(globalsCss).toMatch(/\.btn-primary\s*\{[^}]*background:\s*var\(--red\)/);
    expect(globalsCss).not.toContain('.btn-whatsapp');
    expect(globalsCss).toMatch(/\.link-whatsapp\s*\{[^}]*color:\s*var\(--red-text\)/);
    expect(globalsCss).not.toContain('--wa-text');
    expect(globalsCss).toMatch(/\.whatsapp-sticky-btn\s*\{[^}]*background:\s*var\(--whatsapp\)/);
    expect(globalsCss.indexOf('var(--whatsapp)')).toBe(
      globalsCss.lastIndexOf('var(--whatsapp)')
    );
  });

  it('no conserva colores heredados fuera de la tríada', () => {
    const legacy = [
      '#1b4d3e', '#34d399', '#6ee7b7', '#15803d', '#b87676',
      '#8a5252', '#d49494', '#22c55e', '#eab308', '#ef4444',
      '#b45309', '#f59e0b', '#128c7e',
    ];
    for (const color of legacy) {
      expect(globalsCss.toLowerCase()).not.toContain(color);
    }
  });

  it('cumple contraste WCAG AA en tema claro', () => {
    expect(contrast(light['--foreground'], light['--background'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--muted'], light['--surface-2'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--accent'], light['--background'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--accent-fg'], light['--accent'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--red-fg'], light['--red'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--red-text'], light['--background'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--error-text'], light['--error-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--badge-simple-text'], light['--surface-2'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--badge-media-text'], light['--badge-media-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--badge-compleja-text'], light['--badge-compleja-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(light['--border-strong'], light['--background'])).toBeGreaterThanOrEqual(3);
  });

  it('cumple contraste WCAG AA en tema oscuro', () => {
    expect(contrast(dark['--foreground'], dark['--surface-2'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--muted'], dark['--surface-2'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--accent'], dark['--background'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--accent-fg'], dark['--accent'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--red-fg'], dark['--red'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--red-text'], dark['--surface'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--red-text'], dark['--surface-2'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--error-text'], dark['--error-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--badge-media-text'], dark['--badge-media-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--badge-compleja-text'], dark['--badge-compleja-bg'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark['--border-strong'], dark['--surface'])).toBeGreaterThanOrEqual(3);
  });

  it('define controles de filtro unificados con estado aria-pressed visible', () => {
    expect(globalsCss).toMatch(/\.catalog-filter-btn\s*\{/);
    expect(globalsCss).toMatch(/\.catalog-filter-btn\[aria-pressed="true"\]\s*\{/);
    expect(globalsCss).toMatch(/\.catalog-filter-btn:focus-visible\s*\{/);
    expect(globalsCss).toContain('--card-shadow:');
    expect(globalsCss).toContain('--border-strong:');
  });

  it('anuncia el esquema de color y retiró selectores muertos', () => {
    expect(layoutSource).toContain('name="color-scheme"');
    expect(globalsCss).not.toMatch(/\.lum-/);
    expect(globalsCss).not.toMatch(/\.servicio-modal/);
    expect(globalsCss).not.toMatch(/\.servicio-card\s*\{/);
    expect(globalsCss).toContain('.servicio-card-icon');
  });
});
