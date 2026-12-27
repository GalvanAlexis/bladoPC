/**
 * Tests para src/components/Sidebar.tsx (ISS-230)
 * Cubre: <dialog> nativo, apertura/cierre, backdrop, rutas reales con aria-current,
 * "En esta página" solo en el home, toggles de AppContext y link de GitHub.
 */
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sidebar from '@/components/Sidebar';
import { AppContext } from '@/lib/AppContext';
import { MobileMenuProvider, useMobileMenu } from '@/lib/MobileMenuContext';

let mockPathname = '/';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => mockPathname,
}));

function OpenTrigger() {
  const { open, isOpen } = useMobileMenu();
  return (
    <button type="button" onClick={open}>
      {isOpen ? 'Menú abierto' : 'Abrir menú de prueba'}
    </button>
  );
}

function renderSidebar(
  overrides: Partial<React.ContextType<typeof AppContext>> = {},
  options: { withTrigger?: boolean } = {}
) {
  const ctx: React.ContextType<typeof AppContext> = {
    animationsEnabled: true,
    setAnimationsEnabled: jest.fn(),
    theme: 'dark',
    toggleTheme: jest.fn(),
    ...overrides,
  };
  const build = () => (
    <AppContext.Provider value={ctx}>
      <MobileMenuProvider>
        {options.withTrigger && <OpenTrigger />}
        <Sidebar />
      </MobileMenuProvider>
    </AppContext.Provider>
  );
  const result = render(build());
  return { ctx, rerender: () => result.rerender(build()) };
}

async function openSidebar() {
  const rendered = renderSidebar({}, { withTrigger: true });
  await userEvent.click(screen.getByRole('button', { name: 'Abrir menú de prueba' }));
  const panel = screen.getByRole('dialog', { name: 'Menú de navegación' });
  return { ...rendered, panel };
}

beforeEach(() => {
  mockPathname = '/';
});

describe('Sidebar — <dialog> nativo', () => {
  it('renderiza un <dialog> con id mobile-menu sin atributos de Popover API', () => {
    const { container } = render(
      <AppContext.Provider
        value={{
          animationsEnabled: true,
          setAnimationsEnabled: jest.fn(),
          theme: 'dark',
          toggleTheme: jest.fn(),
        }}
      >
        <MobileMenuProvider>
          <Sidebar />
        </MobileMenuProvider>
      </AppContext.Provider>
    );
    const panel = container.querySelector('dialog#mobile-menu');
    expect(panel).toBeInTheDocument();
    expect(panel?.tagName).toBe('DIALOG');
    expect(panel).toHaveAttribute('aria-label', 'Menú de navegación');
    expect(panel).not.toHaveAttribute('popover');
    expect(panel).not.toHaveAttribute('role');
  });

  it('abre el diálogo al activar el menú y cierra con el botón Cerrar', async () => {
    const { panel } = await openSidebar();
    expect(panel).toHaveAttribute('open');

    const closeBtn = within(panel).getByRole('button', { name: 'Cerrar panel' });
    expect(closeBtn).not.toHaveAttribute('popovertarget');
    await userEvent.click(closeBtn);
    expect(panel).not.toHaveAttribute('open');
  });

  it('cierra al hacer clic en el fondo del diálogo', async () => {
    const { panel } = await openSidebar();
    expect(panel).toHaveAttribute('open');
    await userEvent.click(panel);
    expect(panel).not.toHaveAttribute('open');
  });

  it('cierra al cambiar de ruta', async () => {
    const { panel, rerender } = await openSidebar();
    expect(panel).toHaveAttribute('open');
    mockPathname = '/como-trabajo';
    rerender();
    expect(panel).not.toHaveAttribute('open');
  });
});

describe('Sidebar — navegación por rutas reales', () => {
  it('no muestra Chat Assistant, Panel Admin ni Iniciar sesión y ofrece enlaces reales', async () => {
    await openSidebar();
    expect(screen.queryByText('Chat Assistant')).not.toBeInTheDocument();
    expect(screen.queryByText(/panel admin/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Iniciar sesión' })).not.toBeInTheDocument();
    expect(document.querySelector('a[href="/login"]')).toBeNull();

    const catalog = screen.getByRole('link', { name: 'Catálogo de Servicios' });
    expect(catalog).toHaveAttribute('href', '/servicios');
  });

  it('enlaza las páginas propias desde "Explorar"', async () => {
    await openSidebar();
    const links: Array<[string, string]> = [
      ['Problemas frecuentes', '/problemas'],
      ['Cómo trabajo', '/como-trabajo'],
      ['Sobre mí', '/sobre-mi'],
      ['Preguntas frecuentes', '/preguntas-frecuentes'],
      ['Tecnologías', '/tecnologias'],
      ['Contacto', '/contacto'],
    ];
    for (const [name, href] of links) {
      const link = screen
        .getAllByRole('link', { name })
        .find((el) => el.getAttribute('href') === href);
      expect(link).toBeDefined();
    }
  });

  it('marca la ruta actual con aria-current, incluidas rutas hijas', async () => {
    mockPathname = '/servicios/dashboard';
    await openSidebar();
    const catalog = screen.getByRole('link', { name: 'Catálogo de Servicios' });
    expect(catalog).toHaveAttribute('aria-current', 'page');
  });

  it('muestra "En esta página" solo en el home con anclas reales', async () => {
    mockPathname = '/';
    const { panel } = await openSidebar();
    expect(screen.getByText('En esta página')).toBeInTheDocument();
    for (const anchor of ['#hero', '#problemas', '#contacto']) {
      expect(panel.querySelector(`a[href="${anchor}"]`)).not.toBeNull();
    }
  });

  it('oculta "En esta página" en subpáginas', async () => {
    mockPathname = '/como-trabajo';
    await openSidebar();
    expect(screen.queryByText('En esta página')).not.toBeInTheDocument();
  });

  it('cierra el menú al elegir un enlace', async () => {
    const { panel } = await openSidebar();
    expect(panel).toHaveAttribute('open');
    const link = screen.getByRole('link', { name: 'Cómo trabajo' });
    link.addEventListener('click', (event) => event.preventDefault());
    await userEvent.click(link);
    expect(panel).not.toHaveAttribute('open');
  });
});

describe('Sidebar — toggles de preferencias', () => {
  it('llama setAnimationsEnabled con false cuando están activas', async () => {
    const { ctx } = renderSidebar({ animationsEnabled: true });
    await userEvent.click(screen.getByRole('switch', { hidden: true }));
    expect(ctx.setAnimationsEnabled).toHaveBeenCalledWith(false);
  });

  it('llama setAnimationsEnabled con true cuando están inactivas', async () => {
    const { ctx } = renderSidebar({ animationsEnabled: false });
    await userEvent.click(screen.getByRole('switch', { hidden: true }));
    expect(ctx.setAnimationsEnabled).toHaveBeenCalledWith(true);
  });

  it('llama toggleTheme al presionar el botón de tema', async () => {
    const { ctx } = renderSidebar({ theme: 'dark' });
    await userEvent.click(screen.getByText('☀', { ignore: true }));
    expect(ctx.toggleTheme).toHaveBeenCalledTimes(1);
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
