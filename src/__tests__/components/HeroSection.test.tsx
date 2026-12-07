/**
 * Tests para src/components/home/HeroSection.tsx y HeroHeadlineRotator.tsx
 * Cubre: titular inicial y rotativo con timers, pausa accesible, subtítulo/descripción y CTAs.
 */
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HeroSection from '@/components/home/HeroSection';
import { HEADLINE_PHRASES, ROTATION_INTERVAL_MS } from '@/components/home/HeroHeadlineRotator';
import { AppContext } from '@/lib/AppContext';
import { WHATSAPP_NUMBER } from '@/lib/constants';

describe('HeroSection', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('renderiza el titular inicial, subtítulo, descripción y CTA secundario', () => {
    render(<HeroSection />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      HEADLINE_PHRASES[0]
    );
    expect(screen.getByText('Ciencia de Datos aplicada a tu negocio')).toBeInTheDocument();
    expect(screen.getByText(/sin soluciones genéricas/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ver qué puedo mejorar en tu negocio/i })
    ).toHaveAttribute('href', '#servicios');
  });

  it('rota por las 4 frases cuando las animaciones están activas', () => {
    jest.useFakeTimers();
    render(<HeroSection />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(HEADLINE_PHRASES[0]);

    for (let i = 1; i < HEADLINE_PHRASES.length; i++) {
      act(() => {
        jest.advanceTimersByTime(ROTATION_INTERVAL_MS + 350);
      });
      expect(heading).toHaveTextContent(HEADLINE_PHRASES[i]);
    }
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
