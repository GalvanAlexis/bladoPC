import fs from 'fs';
import path from 'path';
import { allStructuredData, personSchema } from '@/lib/structured-data';

const globalsCss = fs.readFileSync(
  path.join(process.cwd(), 'src', 'app', 'globals.css'),
  'utf8'
);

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
