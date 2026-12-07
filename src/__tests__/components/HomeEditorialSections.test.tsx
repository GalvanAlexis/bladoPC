/**
 * Tests para las secciones editoriales del Home (ISS-210):
 * ServicesSection, AboutSection, SkillsSection y FAQSection.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import ServicesSection from '@/components/home/ServicesSection';
import AboutSection from '@/components/home/AboutSection';
import SkillsSection from '@/components/home/SkillsSection';
import FAQSection from '@/components/home/FAQSection';

describe('ServicesSection', () => {
  it('renderiza las 3 mejoras numeradas y los 3 pasos de trabajo sin botones WhatsApp duplicados', () => {
    render(<ServicesSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /menos planillas sueltas/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /cómo trabajamos en 3 pasos simples/i })
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /whatsapp/i })).not.toBeInTheDocument();
  });
});

describe('AboutSection', () => {
  it('muestra formación en ISFDyT N.º 57 y el propósito sobre Argentina y la humanidad', () => {
    render(<AboutSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /trabajo con datos, no con suposiciones/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/ISFDyT N\.º 57/i, { selector: 'p' })).toBeInTheDocument();
    expect(screen.getByText(/futuro de argentina y la humanidad/i)).toBeInTheDocument();
  });
});

describe('SkillsSection', () => {
  it('expone las fichas de capacidades y enlaza al catálogo /servicios', () => {
    render(<SkillsSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /qué puedo resolver con lo que sé/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ver catálogo completo de soluciones/i })
    ).toHaveAttribute('href', '/servicios');
  });
});

describe('FAQSection', () => {
  it('renderiza las preguntas frecuentes en formato acordeón nativo sin mención a reparación de PC', () => {
    const { container } = render(<FAQSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /preguntas frecuentes/i })
    ).toBeInTheDocument();
    expect(container.querySelectorAll('details').length).toBeGreaterThan(0);
    expect(container.textContent?.toLowerCase()).not.toMatch(/reparaci[oó]n de pc/);
  });
});
