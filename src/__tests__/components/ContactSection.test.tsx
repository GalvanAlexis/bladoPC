/**
 * Tests para src/components/home/ContactSection.tsx
 * Cubre: datos de contacto, enlaces de WhatsApp, correo y redes.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import ContactSection from '@/components/home/ContactSection';
import { WHATSAPP_NUMBER } from '@/lib/constants';

describe('ContactSection', () => {
  it('renderiza el encabezado y el teléfono', () => {
    render(<ContactSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /hablemos de tu negocio/i })
    ).toBeInTheDocument();
    expect(screen.getByText('+54 2241 567142')).toBeInTheDocument();
  });

  it('enlaza al WhatsApp configurado', () => {
    render(<ContactSection />);

    const link = screen.getByRole('link', { name: /contame tu problema por whatsapp/i });
    expect(link.getAttribute('href')).toContain(`https://wa.me/${WHATSAPP_NUMBER}`);
  });

  it('precarga un mensaje orientado a un problema del negocio', () => {
    render(<ContactSection />);

    const link = screen.getByRole('link', { name: /contame tu problema por whatsapp/i });
    const href = link.getAttribute('href') ?? '';
    const message = new URL(href).searchParams.get('text') ?? '';

    expect(message).toMatch(/problema/i);
    expect(message).toMatch(/negocio/i);
  });

  it('enlaza al correo con el destinatario correcto', () => {
    render(<ContactSection />);

    const link = screen.getByRole('link', { name: /alexisvladimirgalvan@gmail\.com/i });
    const href = link.getAttribute('href') ?? '';

    expect(href).toContain('mail.google.com');
    expect(href).toContain('to=alexisvladimirgalvan@gmail.com');
  });

  it('incluye los perfiles de GitHub y LinkedIn', () => {
    render(<ContactSection />);

    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/GalvanAlexis'
    );
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/alexis-galvan'
    );
  });

  it('no conserva textos del servicio de reparación de PC', () => {
    const { container } = render(<ContactSection />);

    expect(container.textContent?.toLowerCase()).not.toMatch(
      /reparaci[oó]n de pc|diagn[oó]stico t[eé]cnico/
    );
  });
});
