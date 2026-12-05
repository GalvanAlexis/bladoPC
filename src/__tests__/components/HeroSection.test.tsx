/**
 * Tests para src/components/home/HeroSection.tsx
 * Cubre: titular principal, CTA secundario y enlace de WhatsApp válido.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import HeroSection from '@/components/home/HeroSection';
import { WHATSAPP_NUMBER } from '@/lib/constants';

describe('HeroSection', () => {
  it('renderiza el titular y el CTA secundario', () => {
    render(<HeroSection />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Decidí con números reales, no a ojo.'
    );
    expect(
      screen.getByRole('link', { name: /ver qué puedo mejorar en tu negocio/i })
    ).toHaveAttribute('href', '#servicios');
  });

  it('enlaza al WhatsApp configurado con mensaje precargado', () => {
    render(<HeroSection />);

    const link = screen.getByRole('link', { name: /contame tu problema por whatsapp/i });
    const href = link.getAttribute('href') ?? '';

    expect(href.startsWith(`https://wa.me/${WHATSAPP_NUMBER}`)).toBe(true);
    expect(href).toContain('text=');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('no conserva textos del servicio de reparación de PC', () => {
    const { container } = render(<HeroSection />);

    expect(container.textContent?.toLowerCase()).not.toMatch(
      /reparaci[oó]n de pc|diagn[oó]stico t[eé]cnico/
    );
  });
});
