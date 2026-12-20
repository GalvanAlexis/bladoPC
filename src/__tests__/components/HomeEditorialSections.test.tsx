/**
 * Tests para las secciones editoriales del Home (ISS-217):
 * ProblemsSection, ServicesSection (soluciones por caso), ProcessSection,
 * AboutSection y FAQSection.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import ProblemsSection from '@/components/home/ProblemsSection';
import ServicesSection from '@/components/home/ServicesSection';
import ProcessSection from '@/components/home/ProcessSection';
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
      screen.getByRole('button', { name: /cada uno usa chatgpt como quiere/i })
    ).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/%/);
  });
});

describe('ServicesSection', () => {
  it('presenta las ocho soluciones por caso con problema, solución, entregable y medición', () => {
    const { container } = render(<ServicesSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /soluciones por caso/i })
    ).toBeInTheDocument();
    expect(container.querySelectorAll('article')).toHaveLength(8);

    expect(
      screen.getByRole('heading', { level: 3, name: /diagnóstico de datos del negocio/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /tablero de rentabilidad y ventas/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /proyección de demanda y reposición de stock/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /automatización de tareas repetitivas/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /clientes y seguimiento ordenado/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /diagnóstico y orden de ia en la pyme/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /sistemas web simples/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /capacitación práctica para el equipo/i })
    ).toBeInTheDocument();

    expect(screen.getAllByText('Problema')).toHaveLength(8);
    expect(screen.getAllByText('Solución')).toHaveLength(8);
    expect(screen.getAllByText('Entregable')).toHaveLength(8);
    expect(screen.getAllByText('Cómo se mide')).toHaveLength(8);

    const expectedLinks: Array<[RegExp, string]> = [
      [/ver servicio: diagnóstico de datos del negocio/i, '/servicios/diagnostico-datos'],
      [/ver servicio: tablero de rentabilidad y ventas/i, '/servicios/dashboard'],
      [/ver servicio: proyección de demanda y reposición de stock/i, '/servicios/prediccion'],
      [/ver servicio: automatización de tareas repetitivas/i, '/servicios/automations'],
      [/ver servicio: clientes y seguimiento ordenado/i, '/servicios/seguimiento-clientes'],
      [/ver servicio: diagnóstico y orden de ia en la pyme/i, '/servicios/diagnostico-ia'],
      [/ver servicio: sistemas web simples/i, '/servicios/sistemas-web'],
      [/ver servicio: capacitación práctica para el equipo/i, '/servicios/capacitacion'],
    ];
    for (const [name, href] of expectedLinks) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    }
    expect(
      screen.getByRole('link', { name: /ver catálogo completo/i })
    ).toHaveAttribute('href', '/servicios');

    expect(screen.queryByText(/ejemplo real/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /whatsapp/i })).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/%/);
  });
});

describe('ProcessSection', () => {
  it('muestra los cuatro pasos honestos de trabajo', () => {
    render(<ProcessSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /cómo trabajo/i })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(
      screen.getByRole('heading', { level: 3, name: /charla inicial/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /diagnóstico con línea base/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /implementación/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /medición y ajuste/i })
    ).toBeInTheDocument();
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
