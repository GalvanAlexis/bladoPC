/**
 * Tests para src/components/WhatsAppStickyCTA.tsx
 * Cubre: visibilidad permanente, botón circular solo ícono, enlace estándar y atributos de seguridad.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import WhatsAppStickyCTA from '@/components/WhatsAppStickyCTA';
import { WHATSAPP_NUMBER } from '@/lib/constants';

describe('WhatsAppStickyCTA (ISS-235)', () => {
  it('expone una región accesible de contacto y permanece visible aunque existan #hero y #contacto', () => {
    render(
      <>
        <section id="hero" />
        <section id="contacto" />
        <WhatsAppStickyCTA />
      </>
    );

    const region = screen.getByRole('region', { name: /contacto directo por whatsapp/i });
    expect(region).toBeInTheDocument();
    expect(region).not.toHaveAttribute('aria-hidden', 'true');
  });

  it('muestra únicamente el logotipo circular sin texto visible y mantiene nombre accesible', () => {
    render(<WhatsAppStickyCTA />);

    const link = screen.getByRole('link', {
      name: /iniciar conversación por whatsapp con bladopc/i,
    });
    expect(link.textContent?.trim()).toBe('');

    const svg = link.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('enlaza al WhatsApp configurado con mensaje estándar para iniciar conversación', () => {
    render(<WhatsAppStickyCTA />);

    const link = screen.getByRole('link', {
      name: /iniciar conversación por whatsapp con bladopc/i,
    });
    const href = link.getAttribute('href') ?? '';

    expect(href.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
    expect(decodeURIComponent(href)).toContain(
      'Hola Blado, quiero iniciar una conversación sobre mi negocio.'
    );
  });

  it('abre en pestaña nueva sin acceso al opener', () => {
    render(<WhatsAppStickyCTA />);

    const link = screen.getByRole('link', {
      name: /iniciar conversación por whatsapp con bladopc/i,
    });

    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
