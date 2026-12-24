import React from 'react';
import { render, screen, within } from '@testing-library/react';
import HomeLayout from '@/components/home/HomeLayout';
import { HOME_TEASERS } from '@/data/home-teasers';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => '/',
}));

describe('HomeLayout — home corto con teasers (ISS-229)', () => {
  it('renderiza solo las secciones del hub y conserva las anclas clave', () => {
    const { container } = render(<HomeLayout />);

    for (const id of ['hero', 'problemas', 'explorar', 'contacto']) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }
    for (const id of ['servicios', 'como-trabajo', 'about', 'faq']) {
      expect(container.querySelector(`#${id}`)).not.toBeInTheDocument();
    }

    expect(
      screen.getByRole('heading', { level: 2, name: /problemas frecuentes/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /servicios y respuestas frecuentes/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/el catálogo de soluciones y las dudas frecuentes para decidir por dónde seguir/i)
    ).toBeInTheDocument();
    expect(container.querySelectorAll('.section-lazy')).toHaveLength(0);
  });

  it('enlaza cada teaser con su página propia', () => {
    const { container } = render(<HomeLayout />);

    const teaserLinks = HOME_TEASERS.map((teaser) => teaser.href);
    expect(teaserLinks).toEqual(
      expect.arrayContaining([
        '/servicios',
        '/preguntas-frecuentes',
      ])
    );
    expect(teaserLinks).not.toContain('/problemas');
    expect(teaserLinks).not.toContain('/como-trabajo');
    expect(teaserLinks).not.toContain('/sobre-mi');
    expect(teaserLinks).not.toContain('/tecnologias');

    const teaserSection = container.querySelector('#explorar') as HTMLElement;
    expect(teaserSection).not.toBeNull();
    const links = within(teaserSection).getAllByRole('link');
    expect(links).toHaveLength(HOME_TEASERS.length);
    for (const teaser of HOME_TEASERS) {
      const link = links.find((item) => item.getAttribute('href') === teaser.href);
      expect(link).toBeDefined();
      expect(link).toHaveTextContent(teaser.title);
    }
    expect(screen.getByText('¿Qué necesito tener para empezar?')).toBeInTheDocument();
    expect(screen.getByText('¿Cuánto tarda?')).toBeInTheDocument();
  });

  it('la sección de problemas del home muestra las tarjetas en carrusel sin buscador', () => {
    render(<HomeLayout />);

    expect(
      screen.getByRole('region', { name: /casos frecuentes/i })
    ).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    expect(screen.queryByText(/contame tu caso/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ver todos los problemas/i })
    ).toHaveAttribute('href', '/problemas');
  });

  it('cierra con el CTA de contacto y conserva el footer con GitHub', () => {
    const { container } = render(<HomeLayout />);

    const contactSection = container.querySelector('#contacto');
    expect(contactSection).not.toBeNull();
    expect(
      within(contactSection as HTMLElement).queryByRole('link', {
        name: /contame tu caso por whatsapp/i,
      })
    ).not.toBeInTheDocument();
    expect(
      within(contactSection as HTMLElement).getByRole('link', { name: /ir a contacto/i })
    ).toHaveAttribute('href', '/contacto');

    const footer = container.querySelector('footer');
    expect(footer).not.toBeNull();
    const link = within(footer as HTMLElement).getByRole('link', { name: 'GitHub' });
    expect(link).toHaveAttribute('href', 'https://github.com/GalvanAlexis/bladoPC');
    expect(link).toHaveStyle({ minHeight: '44px', minWidth: '44px' });
  });
});
