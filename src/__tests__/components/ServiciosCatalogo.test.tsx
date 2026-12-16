import React from 'react';
import { render, screen, within } from '@testing-library/react';
import ServiciosCatalogo from '@/components/servicios/ServiciosCatalogo';
import { CATALOGO, CATEGORIAS } from '@/lib/services';

describe('ServiciosCatalogo (ISS-218)', () => {
  it('presenta el eje de soluciones y el bloque secundario de sistemas web', () => {
    render(<ServiciosCatalogo />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /soluciones de ciencia de datos e ia para tu negocio/i,
      })
    ).toBeInTheDocument();

    for (const category of CATEGORIAS) {
      expect(
        screen.getByRole('heading', { level: 2, name: category.title })
      ).toBeInTheDocument();
    }

    expect(screen.getAllByText('S1').length).toBeGreaterThan(0);
    expect(screen.getAllByText('S8').length).toBeGreaterThan(0);
  });

  it('enlaza cada tarjeta al detalle /servicios/[slug] y no muestra beneficios inventados', () => {
    const { container } = render(<ServiciosCatalogo />);

    expect(container.querySelectorAll('article')).toHaveLength(CATALOGO.length);

    for (const item of CATALOGO) {
      const link = screen.getByRole('link', {
        name: new RegExp(`ver detalle: ${item.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i'),
      });
      expect(link).toHaveAttribute('href', `/servicios/${item.id}`);
    }

    const main = within(
      screen.getByRole('region', { name: /soluciones de ciencia de datos e ia/i })
    );
    expect(main.getAllByRole('article')).toHaveLength(8);

    const systems = within(
      screen.getByRole('region', { name: /sistemas web como vehículo/i })
    );
    expect(systems.getAllByRole('article')).toHaveLength(11);

    expect(container.textContent?.toLowerCase()).not.toMatch(/ejemplo real/);
    expect(container.textContent?.toLowerCase()).not.toMatch(/qué cambia en tu negocio/);
    expect(container.textContent).not.toMatch(/%/);
  });

  it('ofrece contacto por WhatsApp para el problema del negocio', () => {
    render(<ServiciosCatalogo />);

    const ctas = screen.getAllByRole('link', { name: /contame tu problema por whatsapp/i });
    expect(ctas.length).toBeGreaterThan(0);
    const href = ctas[0].getAttribute('href') ?? '';
    expect(href).toContain('https://wa.me/');
    expect(decodeURIComponent(href)).toMatch(/problema/i);
  });
});
