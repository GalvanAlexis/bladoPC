import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '@/components/Navbar';
import { AppContext } from '@/lib/AppContext';
import { MobileMenuProvider } from '@/lib/MobileMenuContext';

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
      <MobileMenuProvider>
        <Navbar />
      </MobileMenuProvider>
    </AppContext.Provider>
  );
}

beforeEach(() => {
  mockPathname = '/';
});

describe('Navbar — ISS-230', () => {
  it('el botón hamburguesa abre el diálogo mobile-menu y sincroniza aria-expanded', async () => {
    renderNavbar();
    const trigger = screen.getByRole('button', { name: /abrir menú de navegación/i });

    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-controls', 'mobile-menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).not.toHaveAttribute('popovertarget');

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('no ofrece "Iniciar sesión" porque el sitio no tiene autenticación', () => {
    renderNavbar();
    expect(screen.queryByRole('link', { name: 'Iniciar sesión' })).not.toBeInTheDocument();
    expect(document.querySelector('a[href="/login"]')).toBeNull();
  });

  it('usa un enlace real a / para volver al inicio en subpáginas', () => {
    mockPathname = '/servicios';
    renderNavbar();
    const link = screen.getByRole('link', { name: 'Inicio' });
    expect(link).toHaveAttribute('href', '/');
  });

  it('marca la página actual con aria-current cuando corresponde', () => {
    mockPathname = '/servicios';
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('marca la sección activa en rutas hijas de /servicios', () => {
    mockPathname = '/servicios/dashboard';
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });
});
