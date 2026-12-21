/**
 * Tests para las secciones editoriales reutilizadas en páginas propias:
 * ProblemsSection (home), AboutSection (/sobre-mi) y FAQSection (/preguntas-frecuentes).
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import ProblemsSection from '@/components/home/ProblemsSection';
import AboutSection from '@/components/home/AboutSection';
import FAQSection from '@/components/home/FAQSection';
import { FAQ_DATA } from '@/data/faq-data';

describe('ProblemsSection', () => {
  it('integra el buscador de casos en la sección de problemas sin porcentajes', () => {
    const { container } = render(<ProblemsSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /problemas frecuentes/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/contame tu caso/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Vendo por redes o web' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /no sé cuánto gano por producto/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/14 casos disponibles · mostrando 3/i)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/%/);
  });
});

describe('AboutSection', () => {
  it('presenta el título Técnico Superior en Ciencia de Datos e IA y el propósito sobre Argentina y la humanidad', () => {
    const { container } = render(<AboutSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /trabajo con datos, no con suposiciones/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Técnico Superior en Ciencia de Datos e IA/, { selector: 'strong' })
    ).toBeInTheDocument();
    expect(screen.getByText(/ISFDyT N\.º 57/i, { selector: 'p' })).toBeInTheDocument();
    expect(screen.getByText(/futuro de argentina y la humanidad/i)).toBeInTheDocument();
    expect(container.textContent).toMatch(/desarrollo software full-stack/i);
  });
});

describe('FAQSection', () => {
  it('responde las dudas del nuevo enfoque en formato acordeón nativo con datos estructurados', () => {
    const { container } = render(<FAQSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /preguntas frecuentes/i })
    ).toBeInTheDocument();
    expect(container.querySelectorAll('details')).toHaveLength(FAQ_DATA.length);

    const questions = FAQ_DATA.map((item) => item.question);
    expect(questions).toEqual(
      expect.arrayContaining([
        '¿Qué necesito tener para empezar?',
        '¿Cuánto tarda?',
        '¿Cómo se mide el resultado?',
        '¿Trabajás fuera de Chascomús?',
      ])
    );

    for (const question of questions) {
      expect(screen.getByText(question)).toBeInTheDocument();
    }

    expect(container.querySelector('script[type="application/ld+json"]')).toBeTruthy();
    expect(container.textContent?.toLowerCase()).not.toMatch(/reparaci[oó]n de pc/);
    expect(container.textContent).not.toMatch(/%/);
  });
});
