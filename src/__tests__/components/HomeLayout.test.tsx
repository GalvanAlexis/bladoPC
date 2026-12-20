import React from 'react';
import { render, screen, within } from '@testing-library/react';
import HomeLayout from '@/components/home/HomeLayout';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => '/',
}));

describe('HomeLayout', () => {
  it('renderiza todas las secciones del home en la primera pasada', () => {
    const { container } = render(<HomeLayout />);

    for (const id of [
      'hero',
      'problemas',
      'servicios',
      'como-trabajo',
      'about',
      'faq',
      'contacto',
    ]) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }

    expect(
      screen.getByRole('heading', { level: 2, name: /problemas frecuentes/i })
    ).toBeInTheDocument();
    expect(container.querySelectorAll('.section-lazy')).toHaveLength(0);
  });

  it('expone el enlace GitHub del footer con área táctil mínima de 44 px', () => {
    const { container } = render(<HomeLayout />);
    const footer = container.querySelector('footer');

    expect(footer).not.toBeNull();

    const link = within(footer as HTMLElement).getByRole('link', { name: 'GitHub' });
    expect(link).toHaveAttribute('href', 'https://github.com/GalvanAlexis/bladoPC');
    expect(link).toHaveStyle({ minHeight: '44px', minWidth: '44px' });
  });
});
