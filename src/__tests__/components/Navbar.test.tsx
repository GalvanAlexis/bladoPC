import React from 'react';
import { render, screen } from '@testing-library/react';
import Navbar from '@/components/Navbar';
import { AppContext } from '@/lib/AppContext';

let mockPathname = '/';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => mockPathname,
}));

function renderNavbar() {
  const ctx: React.ContextType<typeof AppContext> = {
    animationsEnabled: true,
    setAnimationsEnabled: jest.fn(),
    theme: 'dark',
    toggleTheme: jest.fn(),
  };
  render(
    <AppContext.Provider value={ctx}>
      <Navbar />
    </AppContext.Provider>
  );
}

beforeEach(() => {
  mockPathname = '/';
});

describe('Navbar — ISS-219', () => {
  it('mantiene coherente el botón hamburguesa con el popover mobile-menu', () => {
    renderNavbar();
    const trigger = screen.getByRole('button', { name: /abrir menú de navegación/i });
    expect(trigger).toHaveAttribute('popovertarget', 'mobile-menu');
    expect(trigger).toHaveAttribute('aria-controls', 'mobile-menu');
  });

  it('ofrece "Iniciar sesión" en escritorio con destino /login', () => {
    renderNavbar();
    const link = screen.getByRole('link', { name: 'Iniciar sesión' });
    expect(link).toHaveAttribute('href', '/login');
  });

  it('marca la página actual con aria-current cuando corresponde', () => {
    mockPathname = '/servicios';
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });
});
