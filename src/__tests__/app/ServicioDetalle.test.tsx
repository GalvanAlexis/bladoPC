import { render, screen, within } from '@testing-library/react';
import ServicePage from '@/app/servicios/[slug]/page';
import { findServiceBySlug, getRelatedServices } from '@/lib/services';

let mockPathname = '/servicios/dashboard';
const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
  usePathname: () => mockPathname,
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

const originalFetch = globalThis.fetch;

beforeEach(() => {
  mockPathname = '/servicios/dashboard';
  mockPush.mockClear();
  globalThis.fetch = jest.fn(() =>
    Promise.resolve({ ok: true } as Response)
  ) as typeof fetch;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('/servicios/[slug] (ISS-231)', () => {
  it('muestra el detalle dentro del shell con breadcrumbs, secciones y CTA', async () => {
    const svc = findServiceBySlug('dashboard');
    expect(svc).toBeDefined();

    const element = await ServicePage({ params: Promise.resolve({ slug: 'dashboard' }) });
    render(element);

    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(
      screen.getByRole('link', { name: /saltar al contenido principal/i })
    ).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('heading', { level: 1, name: svc!.title })).toBeInTheDocument();

    const breadcrumbs = screen.getByRole('navigation', { name: 'Breadcrumbs' });
    const links = within(breadcrumbs).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/',
      '/servicios',
      '/servicios/dashboard',
    ]);
    expect(links[2]).toHaveAttribute('aria-current', 'page');
    expect(links[2]).toHaveTextContent(svc!.title);

    for (const heading of [
      /problema que resuelve/i,
      /qué incluye/i,
      /cómo se mide/i,
      /para quién es/i,
      /qué necesito de tu negocio/i,
      /también te puede servir/i,
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument();
    }

    expect(screen.getByText(svc!.problem)).toBeInTheDocument();
    expect(screen.getByText(svc!.measure)).toBeInTheDocument();

    const whatsapp = screen.getByRole('link', { name: /hablar por whatsapp/i });
    expect(whatsapp).toHaveAttribute('href', expect.stringContaining('https://wa.me/'));
    expect(screen.getByRole('link', { name: /ver catálogo completo/i })).toHaveAttribute(
      'href',
      '/servicios'
    );
    expect(
      within(screen.getByRole('contentinfo')).getByText(/BladoPC · Blado/)
    ).toBeInTheDocument();
  });

  it('enlaza servicios relacionados de la misma categoría', async () => {
    const related = getRelatedServices('dashboard');
    expect(related).toHaveLength(3);

    const element = await ServicePage({ params: Promise.resolve({ slug: 'dashboard' }) });
    render(element);

    const region = screen.getByRole('region', { name: /también te puede servir/i });
    for (const item of related) {
      const link = within(region).getByRole('link', {
        name: new RegExp(
          `ver detalle: ${item.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`,
          'i'
        ),
      });
      expect(link).toHaveAttribute('href', `/servicios/${item.id}`);
    }
  });

  it('no promete porcentajes ni expone el nombre real', async () => {
    const element = await ServicePage({ params: Promise.resolve({ slug: 'dashboard' }) });
    const { container } = render(element);

    expect(container.textContent).not.toMatch(/%/);
    expect(container.textContent).not.toMatch(/Alexis/);
  });
});
