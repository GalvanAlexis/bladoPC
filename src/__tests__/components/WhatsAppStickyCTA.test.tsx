/**
 * Tests para src/components/WhatsAppStickyCTA.tsx
 * Cubre: región accesible, enlace de WhatsApp y atributos de seguridad.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import WhatsAppStickyCTA from '@/components/WhatsAppStickyCTA';
import { WHATSAPP_NUMBER } from '@/lib/constants';

describe('WhatsAppStickyCTA', () => {
  it('expone una región accesible de contacto', () => {
    render(<WhatsAppStickyCTA />);

    expect(
      screen.getByRole('region', { name: /contacto directo por whatsapp/i })
    ).toBeInTheDocument();
  });

  it('enlaza al WhatsApp configurado con mensaje precargado', () => {
    render(<WhatsAppStickyCTA />);

    const link = screen.getByRole('link', {
      name: /consultar por whatsapp con bladopc/i,
    });
    const href = link.getAttribute('href') ?? '';

    expect(href.startsWith(`https://wa.me/${WHATSAPP_NUMBER}`)).toBe(true);
    expect(href).toContain('text=');
  });

  it('abre en pestaña nueva sin acceso al opener', () => {
    render(<WhatsAppStickyCTA />);

    const link = screen.getByRole('link', {
      name: /consultar por whatsapp con bladopc/i,
    });

    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
