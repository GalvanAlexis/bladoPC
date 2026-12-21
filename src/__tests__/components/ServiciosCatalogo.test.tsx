import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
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

  it('cada tarjeta es un único destino al detalle, sin botones extra', () => {
    const { container } = render(<ServiciosCatalogo />);

    const articles = Array.from(container.querySelectorAll('article'));
    expect(articles).toHaveLength(CATALOGO.length);

    for (const article of articles) {
      expect(within(article).getAllByRole('link')).toHaveLength(1);
      expect(within(article).queryByRole('button')).not.toBeInTheDocument();
    }
  });

  it('filtra por categoría con botones aria-pressed y anuncia el conteo', () => {
    const { container } = render(<ServiciosCatalogo />);

    const group = screen.getByRole('group', { name: /filtrar servicios por categoría/i });
    const allButton = within(group).getByRole('button', { name: /todas \(19\)/i });
    const solutionsButton = within(group).getByRole('button', { name: /soluciones \(8\)/i });
    const systemsButton = within(group).getByRole('button', { name: /sistemas web \(11\)/i });

    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(solutionsButton).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelectorAll('article')).toHaveLength(19);

    fireEvent.click(solutionsButton);
    expect(solutionsButton).toHaveAttribute('aria-pressed', 'true');
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelectorAll('article')).toHaveLength(8);
    expect(screen.queryByRole('region', { name: /sistemas web como vehículo/i })).not.toBeInTheDocument();
    expect(screen.getByText(/mostrando 8 de 19 servicios/i)).toBeInTheDocument();

    fireEvent.click(systemsButton);
    expect(systemsButton).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelectorAll('article')).toHaveLength(11);
    expect(screen.queryByRole('region', { name: /soluciones de ciencia de datos e ia/i })).not.toBeInTheDocument();
    expect(screen.getByText(/mostrando 11 de 19 servicios/i)).toBeInTheDocument();

    fireEvent.click(allButton);
    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelectorAll('article')).toHaveLength(19);
  });

  it('enlaza el catálogo con el buscador de problemas', () => {
    render(<ServiciosCatalogo />);

    const links = screen.getAllByRole('link', { name: /buscar por problema/i });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute('href', '/problemas');
    }
  });
});
