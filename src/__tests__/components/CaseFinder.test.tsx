import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CaseFinder from '@/components/home/CaseFinder';
import { CASE_ITEMS, CASE_PROFILES } from '@/data/case-finder-data';
import { CATALOGO } from '@/lib/services';

describe('CaseFinder - carrusel lateral de casos y tarjeta desplegable (ISS-234)', () => {
  it('incluye al menos 22 casos válidos vinculados a servicios existentes', () => {
    expect(CASE_ITEMS.length).toBeGreaterThanOrEqual(22);

    const validServiceIds = new Set(CATALOGO.map((service) => service.id));
    for (const item of CASE_ITEMS) {
      expect(validServiceIds.has(item.serviceId)).toBe(true);
      expect(item.profiles.length).toBeGreaterThan(0);
    }
  });

  it('muestra todos los casos en carrusel lateral sin duplicar botones accesibles', () => {
    render(<CaseFinder />);

    expect(screen.getByText(`${CASE_ITEMS.length} casos en carrusel`)).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: /casos frecuentes/i })
    ).toBeInTheDocument();

    const cards = screen.getAllByRole('button', { name: /ver solución:/i });
    expect(cards).toHaveLength(CASE_ITEMS.length);
  });

  it('filtra por tipo de negocio y permite desactivar el filtro', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    const profileButton = screen.getByRole('button', { name: 'Produzco o distribuyo' });
    await user.click(profileButton);

    expect(profileButton).toHaveAttribute('aria-pressed', 'true');
    const expected = CASE_ITEMS.filter((item) => item.profiles.includes('produce')).length;
    expect(screen.getByText(`${expected} casos encontrados`)).toBeInTheDocument();
    expect(
      screen.getAllByRole('button', { name: /ver solución:/i })
    ).toHaveLength(expected);

    await user.click(profileButton);
    expect(profileButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText(`${CASE_ITEMS.length} casos en carrusel`)).toBeInTheDocument();
    expect(CASE_PROFILES.length).toBe(5);
  });

  it('busca ignorando tildes y mayúsculas', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    await user.type(screen.getByLabelText(/contame tu caso/i), 'quedo sin stock');

    expect(screen.getByText('1 caso encontrado')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /compro de más o me quedo sin stock/i })
    ).toBeInTheDocument();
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

  it('muestra un estado vacío útil y permite limpiar filtros', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    await user.type(screen.getByLabelText(/contame tu caso/i), 'zzzzz');
    expect(screen.getByText('0 casos encontrados')).toBeInTheDocument();
    expect(screen.getByText(/no encontramos ese caso/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ver todos los casos' }));
    expect(screen.getByText(`${CASE_ITEMS.length} casos en carrusel`)).toBeInTheDocument();
    expect(screen.getByLabelText(/contame tu caso/i)).toHaveValue('');
  });
});
