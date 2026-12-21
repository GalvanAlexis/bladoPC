/**
 * Tests para src/components/Sidebar.tsx
 * Cubre: atributos Popover API, navegación sin /chat, toggles de AppContext y link de GitHub
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sidebar from '@/components/Sidebar';
import { AppContext } from '@/lib/AppContext';

const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
  usePathname: () => '/',
}));

function renderSidebar(overrides: Partial<React.ContextType<typeof AppContext>> = {}) {
  const ctx: React.ContextType<typeof AppContext> = {
    animationsEnabled: true,
    setAnimationsEnabled: jest.fn(),
    theme: 'dark',
    toggleTheme: jest.fn(),
    ...overrides,
  };
  render(
    <AppContext.Provider value={ctx}>
      <Sidebar />
    </AppContext.Provider>
  );
  return ctx;
}

beforeEach(() => {
  mockPush.mockClear();
});

describe('Sidebar — estructura Popover API', () => {
  it('renderiza el panel de navegación con popover="auto"', () => {
    renderSidebar();
    const panel = screen.getByRole('dialog', { name: 'Panel de navegacion' });
    expect(panel).toHaveAttribute('id', 'mobile-menu');
    expect(panel).toHaveAttribute('popover', 'auto');
  });

  it('el botón cerrar apunta al popover mobile-menu', () => {
    renderSidebar();
    const closeBtn = screen.getByLabelText('Cerrar panel');
    expect(closeBtn).toHaveAttribute('popovertarget', 'mobile-menu');
    expect(closeBtn).toHaveAttribute('popovertargetaction', 'hide');
  });
});

describe('Sidebar — navegación sin Chat IA', () => {
  it('no muestra enlace a Chat Assistant y sí a Catálogo de Servicios', async () => {
    renderSidebar();
    expect(screen.queryByText('Chat Assistant')).not.toBeInTheDocument();

    await userEvent.click(screen.getByText('Catálogo de Servicios'));
    expect(mockPush).toHaveBeenCalledWith('/servicios');
  });

  it('navega a las páginas propias desde "Explorar" en lugar de anclas inexistentes', async () => {
    renderSidebar();

    await userEvent.click(screen.getByText('Cómo trabajo'));
    expect(mockPush).toHaveBeenCalledWith('/como-trabajo');
    await userEvent.click(screen.getByText('Tecnologías'));
    expect(mockPush).toHaveBeenCalledWith('/tecnologias');
  });

  it('muestra "Iniciar sesión" en lugar de "Panel Admin" y navega a /login', async () => {
    renderSidebar();
    expect(screen.queryByText(/panel admin/i)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
    expect(mockPush).toHaveBeenCalledWith('/login');
  });
});

describe('Sidebar — toggles de preferencias', () => {
  it('llama setAnimationsEnabled con false cuando están activas', async () => {
    const { setAnimationsEnabled } = renderSidebar({ animationsEnabled: true });
    await userEvent.click(screen.getByRole('switch'));
    expect(setAnimationsEnabled).toHaveBeenCalledWith(false);
  });

  it('llama setAnimationsEnabled con true cuando están inactivas', async () => {
    const { setAnimationsEnabled } = renderSidebar({ animationsEnabled: false });
    await userEvent.click(screen.getByRole('switch'));
    expect(setAnimationsEnabled).toHaveBeenCalledWith(true);
  });

  it('llama toggleTheme al presionar el botón de tema', async () => {
    const { toggleTheme } = renderSidebar({ theme: 'dark' });
    await userEvent.click(screen.getByText('☀'));
    expect(toggleTheme).toHaveBeenCalledTimes(1);
  });
});

describe('Sidebar — link GitHub y versión', () => {
  it('muestra el link al repositorio de GitHub', () => {
    renderSidebar();
    const link = screen.getByText('GitHub del proyecto').closest('a');
    expect(link).toHaveAttribute('href', 'https://github.com/GalvanAlexis/bladoPC');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('muestra la versión de la app', () => {
    renderSidebar();
    expect(screen.getByText(/v1\.0\.0/)).toBeInTheDocument();
  });
});
