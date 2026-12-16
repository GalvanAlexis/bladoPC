/**
 * Tests para src/components/home/HeroSection.tsx y HeroHeadlineRotator.tsx
 * Cubre: titular inicial y rotativo con timers, hover/focus sin bloqueo, reduced motion, pausa y CTAs.
 */
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HeroSection from '@/components/home/HeroSection';
import { HEADLINE_PHRASES, ROTATION_INTERVAL_MS } from '@/components/home/HeroHeadlineRotator';
import { AppContext } from '@/lib/AppContext';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const originalMatchMedia = window.matchMedia;

describe('HeroSection', () => {
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    window.matchMedia = originalMatchMedia;
  });

  it('renderiza el titular inicial orientado al problema, el rol, la descripción y el CTA secundario', () => {
    render(<HeroSection />);

    expect(HEADLINE_PHRASES[0]).toBe(
      'Ordená los datos de tu negocio y decidí con evidencia.'
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      HEADLINE_PHRASES[0]
    );
    expect(screen.getByText('Técnico Superior en Ciencia de Datos e IA')).toBeInTheDocument();
    expect(screen.getByText(/ordenar sus datos/i)).toBeInTheDocument();
    expect(screen.getByText(/Chascomús y de forma remota/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver soluciones/i })).toHaveAttribute(
      'href',
      '#servicios'
    );
  });

  it('rota por las 4 frases sin quedar bloqueado por hover o focus en el bloque', () => {
    jest.useFakeTimers();
    render(<HeroSection />);

    const heading = screen.getByRole('heading', { level: 1 });
    fireEvent.mouseEnter(heading);
    fireEvent.focus(heading);

    for (let i = 1; i < HEADLINE_PHRASES.length; i++) {
      act(() => {
        jest.advanceTimersByTime(ROTATION_INTERVAL_MS + 300);
      });
      expect(heading).toHaveTextContent(HEADLINE_PHRASES[i]);
    }
  });

  it('mantiene el cambio de frases sin desplazamiento cuando prefers-reduced-motion está activo', () => {
    jest.useFakeTimers();
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
      })),
    });

    render(<HeroSection />);
    const heading = screen.getByRole('heading', { level: 1 });

    act(() => {
      jest.advanceTimersByTime(ROTATION_INTERVAL_MS);
    });
    expect(heading).toHaveTextContent(HEADLINE_PHRASES[1]);
    expect(heading).toHaveStyle({ transform: 'translateY(0)' });
  });

  it('permite pausar y reanudar la rotación manualmente', async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<HeroSection />);
    await user.click(screen.getByRole('button', { name: /pausar titulares/i }));

    act(() => {
      jest.advanceTimersByTime(ROTATION_INTERVAL_MS * 2);
    });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      HEADLINE_PHRASES[0]
    );
    expect(screen.getByRole('button', { name: /reanudar titulares/i })).toBeInTheDocument();
  });

  it('mantiene fija la frase principal cuando animationsEnabled es false', () => {
    jest.useFakeTimers();
    render(
      <AppContext.Provider
        value={{
          animationsEnabled: false,
          setAnimationsEnabled: jest.fn(),
          theme: 'light',
          toggleTheme: jest.fn(),
        }}
      >
        <HeroSection />
      </AppContext.Provider>
    );

    expect(screen.queryByRole('button', { name: /pausar titulares/i })).not.toBeInTheDocument();
    act(() => {
      jest.advanceTimersByTime(ROTATION_INTERVAL_MS * 2);
    });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      HEADLINE_PHRASES[0]
    );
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
