import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MiPanelEmptyState from '@/components/mi-panel/MiPanelEmptyState';

const mockPush = jest.fn();
const mockRefresh = jest.fn();
const mockSignOut = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    refresh: mockRefresh,
  }),
}));

jest.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: {
      signOut: mockSignOut,
    },
  }),
}));

beforeEach(() => {
  mockPush.mockClear();
  mockRefresh.mockClear();
  mockSignOut.mockReset();
  mockSignOut.mockResolvedValue({ error: null });
});

describe('MiPanelEmptyState (ISS-220)', () => {
  it('muestra el saludo con el correo del usuario y el estado vacío en construcción', () => {
    render(<MiPanelEmptyState userEmail="cliente@pyme.com.ar" />);

    expect(
      screen.getByRole('heading', { level: 1, name: /hola, cliente@pyme\.com\.ar/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/panel personal · en construcción/i)).toBeInTheDocument();
    expect(
      screen.getByText(/no mostramos métricas ni tableros ficticios/i)
    ).toBeInTheDocument();
  });

  it('prioriza el nombre del usuario en el saludo cuando está disponible', () => {
    render(
      <MiPanelEmptyState userEmail="cliente@pyme.com.ar" userName="Lucía Pérez" />
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /hola, lucía pérez/i })
    ).toBeInTheDocument();
    expect(screen.getByText('cliente@pyme.com.ar')).toBeInTheDocument();
  });

  it('lista las próximas secciones y ofrece enlaces a soluciones y WhatsApp', () => {
    render(<MiPanelEmptyState userEmail="cliente@pyme.com.ar" />);

    expect(screen.getByRole('heading', { level: 2, name: 'Mis datos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Mis tableros' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Mis solicitudes' })
    ).toBeInTheDocument();

    const solutionsLink = screen.getByRole('link', { name: /volver a las soluciones/i });
    expect(solutionsLink).toHaveAttribute('href', '/servicios');

    const whatsappLink = screen.getByRole('link', { name: /escribir por whatsapp/i });
    expect(whatsappLink).toHaveAttribute('href', expect.stringContaining('https://wa.me/'));
    expect(whatsappLink).toHaveAttribute('target', '_blank');
  });

  it('ejecuta signOut y redirige al inicio al pulsar "Cerrar sesión"', async () => {
    render(<MiPanelEmptyState userEmail="cliente@pyme.com.ar" />);

    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }));

    await waitFor(() => {
      expect(mockSignOut).toHaveBeenCalledTimes(1);
      expect(mockPush).toHaveBeenCalledWith('/');
      expect(mockRefresh).toHaveBeenCalledTimes(1);
    });
  });

  it('muestra un mensaje accesible si falla el cierre de sesión', async () => {
    mockSignOut.mockResolvedValueOnce({ error: { message: 'Network error' } });
    render(<MiPanelEmptyState userEmail="cliente@pyme.com.ar" />);

    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no pudimos cerrar tu sesión/i
    );
    expect(mockPush).not.toHaveBeenCalled();
  });
});
