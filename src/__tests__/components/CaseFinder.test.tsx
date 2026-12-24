import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CaseFinder from '@/components/home/CaseFinder';
import { CASE_ITEMS } from '@/data/case-finder-data';
import { CATALOGO } from '@/lib/services';

describe('CaseFinder - carrusel lateral de casos y tarjeta desplegable (ISS-234, ISS-238)', () => {
  it('incluye al menos 22 casos válidos vinculados a servicios existentes', () => {
    expect(CASE_ITEMS.length).toBeGreaterThanOrEqual(22);

    const validServiceIds = new Set(CATALOGO.map((service) => service.id));
    for (const item of CASE_ITEMS) {
      expect(validServiceIds.has(item.serviceId)).toBe(true);
    }
  });

  it('muestra todos los casos en carrusel lateral sin buscador ni selector de tipo de negocio', () => {
    render(<CaseFinder />);

    expect(screen.getByRole('region', { name: /casos frecuentes/i })).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /vendo por redes o web/i })
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/contame tu caso/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/casos en carrusel/i)).not.toBeInTheDocument();

    const cards = screen.getAllByRole('button', { name: /ver solución:/i });
    expect(cards).toHaveLength(CASE_ITEMS.length);
  });

  it('al hacer clic en una tarjeta abre el detalle con solución breve, WhatsApp contextual y cierre', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    await user.click(
      screen.getByRole('button', { name: /no sé cuánto gano por producto/i })
    );

    const dialog = document.querySelector('dialog.case-detail-dialog');
    expect(dialog).not.toBeNull();
    expect(dialog).toHaveAttribute('open');

    const scoped = within(dialog as HTMLElement);
    expect(
      scoped.getByRole('heading', { name: /no sé cuánto gano por producto/i })
    ).toBeInTheDocument();
    expect(scoped.getByText(/Ordenamos ventas, costos y gastos/i)).toBeInTheDocument();

    const whatsapp = scoped.getByRole('link', {
      name: 'Consultar este caso por WhatsApp',
    });
    const href = whatsapp.getAttribute('href') ?? '';
    expect(href).toContain('https://wa.me/');
    expect(decodeURIComponent(href)).toContain(
      'Hola Blado, te cuento mi caso: No sé cuánto gano por producto'
    );

    const serviceLink = scoped.getByRole('link', { name: 'Ver servicio completo' });
    expect(serviceLink).toHaveAttribute('href', '/servicios/dashboard');

    await user.click(scoped.getByRole('button', { name: /cerrar detalle del caso/i }));
    expect(dialog).not.toHaveAttribute('open');
  });

  it('permite pausar y reanudar la rotación lateral del carrusel', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    const toggle = screen.getByRole('button', { name: /pausar rotación/i });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggle);
    expect(
      screen.getByRole('button', { name: /reanudar rotación/i })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('el primer contacto con el carrusel pausa la rotación y lo deja deslizable', () => {
    const { container } = render(<CaseFinder />);
    const viewport = container.querySelector('.case-carousel-viewport') as HTMLElement;

    expect(viewport).toHaveAttribute('data-manual', 'false');
    expect(viewport).toHaveAttribute('data-rotating', 'true');

    fireEvent.pointerDown(viewport, { pointerType: 'touch' });

    expect(viewport).toHaveAttribute('data-manual', 'true');
    expect(viewport).toHaveAttribute('data-rotating', 'false');
    expect(
      screen.getByRole('button', { name: /reanudar rotación/i })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('muestra el enlace a la página completa solo cuando se solicita', () => {
    const { rerender } = render(<CaseFinder />);
    expect(
      screen.queryByRole('link', { name: /ver todos los problemas/i })
    ).not.toBeInTheDocument();

    rerender(<CaseFinder showFullPageLink />);
    expect(
      screen.getByRole('link', { name: /ver todos los problemas/i })
    ).toHaveAttribute('href', '/problemas');
  });
});
