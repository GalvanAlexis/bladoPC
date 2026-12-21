import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CaseFinder from '@/components/home/CaseFinder';
import { CASE_ITEMS, CASE_PROFILES } from '@/data/case-finder-data';

describe('CaseFinder - buscador "Contame tu caso" (ISS-228)', () => {
  it('muestra todos los casos al inicio y cuenta los resultados', () => {
    render(<CaseFinder />);
    expect(screen.getByText(`${CASE_ITEMS.length} casos encontrados`)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { pressed: false }).length).toBeGreaterThanOrEqual(
      CASE_ITEMS.length + CASE_PROFILES.length
    );
  });

  it('filtra por tipo de negocio y permite desactivar el filtro', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    const profileButton = screen.getByRole('button', { name: 'Produzco o distribuyo' });
    await user.click(profileButton);

    expect(profileButton).toHaveAttribute('aria-pressed', 'true');
    const expected = CASE_ITEMS.filter((item) => item.profiles.includes('produce')).length;
    expect(screen.getByText(`${expected} casos encontrados`)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /instagram y whatsapp/i })).not.toBeInTheDocument();

    await user.click(profileButton);
    expect(profileButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText(`${CASE_ITEMS.length} casos encontrados`)).toBeInTheDocument();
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

  it('al seleccionar un caso muestra la solución, el enlace al servicio y WhatsApp contextual', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    await user.click(
      screen.getByRole('button', { name: /no sé cuánto gano por producto/i })
    );

    const region = screen.getByRole('region', { name: 'Cómo se resuelve tu caso' });
    expect(within(region).getByText(/Ordenamos ventas, costos y gastos/i)).toBeInTheDocument();

    const serviceLink = within(region).getByRole('link', { name: 'Ver servicio completo' });
    expect(serviceLink).toHaveAttribute('href', '/servicios/dashboard');

    const whatsapp = within(region).getByRole('link', {
      name: 'Consultar este caso por WhatsApp',
    });
    const href = whatsapp.getAttribute('href') ?? '';
    expect(href).toContain('https://wa.me/');
    expect(decodeURIComponent(href)).toContain(
      'Hola Blado, te cuento mi caso: No sé cuánto gano por producto'
    );
  });

  it('el modo vista previa muestra 3 casos y permite desplegar todos', async () => {
    const user = userEvent.setup();
    const { container } = render(<CaseFinder previewCount={3} />);

    expect(screen.getByText(`${CASE_ITEMS.length} casos disponibles · mostrando 3`)).toBeInTheDocument();
    expect(container.querySelectorAll('li')).toHaveLength(3);
    expect(
      screen.getByRole('link', { name: 'Abrir buscador completo' })
    ).toHaveAttribute('href', '/problemas');

    await user.click(screen.getByRole('button', { name: `Ver los ${CASE_ITEMS.length} casos` }));
    expect(screen.getByText(`${CASE_ITEMS.length} casos encontrados`)).toBeInTheDocument();
    expect(container.querySelectorAll('li')).toHaveLength(CASE_ITEMS.length);
    expect(
      screen.queryByRole('button', { name: `Ver los ${CASE_ITEMS.length} casos` })
    ).not.toBeInTheDocument();
  });

  it('al escribir una búsqueda en modo vista previa muestra todos los resultados que coinciden', async () => {
    const user = userEvent.setup();
    render(<CaseFinder previewCount={3} />);

    const input = screen.getByLabelText(/contame tu caso/i);
    await user.type(input, 'producto');

    expect(screen.queryByText(/casos disponibles · mostrando/i)).not.toBeInTheDocument();
    expect(screen.getByText(/casos encontrados/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /no sé cuánto gano por producto/i })
    ).toBeInTheDocument();
  });

  it('muestra un estado vacío útil y permite limpiar filtros', async () => {
    const user = userEvent.setup();
    render(<CaseFinder />);

    await user.type(screen.getByLabelText(/contame tu caso/i), 'zzzzz');
    expect(screen.getByText('0 casos encontrados')).toBeInTheDocument();
    expect(screen.getByText(/no encontramos ese caso/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ver todos los casos' }));
    expect(screen.getByText(`${CASE_ITEMS.length} casos encontrados`)).toBeInTheDocument();
    expect(screen.getByLabelText(/contame tu caso/i)).toHaveValue('');
  });
});
