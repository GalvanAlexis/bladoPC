import React from 'react';
import { render, screen, within } from '@testing-library/react';
import ProblemasPage, { metadata as problemasMetadata } from '@/app/problemas/page';
import ComoTrabajoPage, { metadata as comoTrabajoMetadata } from '@/app/como-trabajo/page';
import SobreMiPage, { metadata as sobreMiMetadata } from '@/app/sobre-mi/page';
import PreguntasFrecuentesPage, {
  metadata as preguntasMetadata,
} from '@/app/preguntas-frecuentes/page';
import ContactoPage, { metadata as contactoMetadata } from '@/app/contacto/page';
import TecnologiasPage, { metadata as tecnologiasMetadata } from '@/app/tecnologias/page';
import { FAQ_DATA } from '@/data/faq-data';
import { PROCESS_STEPS } from '@/data/process-data';
import { SITE_STACK, OTHER_EXPERIENCE, TECH_PROJECTS } from '@/data/tech-stack-data';

let mockPathname = '/problemas';
const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
  usePathname: () => mockPathname,
}));

const originalFetch = globalThis.fetch;

beforeEach(() => {
  mockPathname = '/problemas';
  mockPush.mockClear();
  globalThis.fetch = jest.fn(() =>
    Promise.resolve({ ok: true } as Response)
  ) as typeof fetch;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('Páginas propias — metadata (ISS-227)', () => {
  const pages = [
    ['/problemas', problemasMetadata, /problemas frecuentes/i],
    ['/como-trabajo', comoTrabajoMetadata, /cómo trabajo/i],
    ['/sobre-mi', sobreMiMetadata, /sobre mí/i],
    ['/preguntas-frecuentes', preguntasMetadata, /preguntas frecuentes/i],
    ['/contacto', contactoMetadata, /contacto/i],
    ['/tecnologias', tecnologiasMetadata, /tecnologías y stack técnico/i],
  ] as const;

  it.each(pages)(
    '%s define título, descripción y canonical propios',
    (route, metadata, titlePattern) => {
      expect(String(metadata.title)).toMatch(titlePattern);
      expect(metadata.description?.length ?? 0).toBeGreaterThan(40);
      expect(metadata.alternates?.canonical).toBe(route);
      expect(metadata.openGraph?.url).toBe(`https://bladopc.vercel.app${route}`);
      expect(String(metadata.openGraph?.title)).toContain('| BladoPC');
    }
  );
});

describe('/problemas', () => {
  it('muestra las tarjetas de problemas dentro del shell y con CTA contextual', () => {
    mockPathname = '/problemas';
    render(<ProblemasPage />);

    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(
      screen.getByRole('link', { name: /saltar al contenido principal/i })
    ).toHaveAttribute('href', '#main-content');
    expect(
      screen.getByRole('heading', { level: 1, name: /empezá por lo que te pasa hoy/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /no sé cuánto gano por producto/i })
    ).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    expect(screen.queryByText(/contame tu caso/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /vendo por redes o web/i })
    ).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver catálogo completo/i })).toHaveAttribute(
      'href',
      '/servicios'
    );
    expect(
      screen.queryByRole('link', { name: /contame tu caso por whatsapp/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ir a contacto/i })
    ).toHaveAttribute('href', '/contacto');
  });
});

describe('/como-trabajo', () => {
  it('explica los cuatro pasos con su detalle y qué necesita del negocio', () => {
    mockPathname = '/como-trabajo';
    render(<ComoTrabajoPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /cómo trabajo, paso a paso/i })
    ).toBeInTheDocument();

    for (const step of PROCESS_STEPS) {
      expect(
        screen.getByRole('heading', { level: 3, name: step.title })
      ).toBeInTheDocument();
      expect(screen.getByText(step.detail)).toBeInTheDocument();
    }

    expect(
      screen.getByRole('heading', { level: 2, name: /qué necesito de tu negocio/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /qué no hace falta/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /escribir por whatsapp/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ver problemas frecuentes/i })
    ).toHaveAttribute('href', '/problemas');
  });
});

describe('/sobre-mi', () => {
  it('presenta la ficha de Blado y enlaza al stack técnico', () => {
    mockPathname = '/sobre-mi';
    render(<SobreMiPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /datos con propósito para negocios reales/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /trabajo con datos, no con suposiciones/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ver stack técnico completo/i })
    ).toHaveAttribute('href', '/tecnologias');
    expect(screen.queryByText(/Alexis/i)).not.toBeInTheDocument();
  });
});

describe('/preguntas-frecuentes', () => {
  it('reutiliza el acordeón nativo sin duplicar el h2 y suma CTA', () => {
    mockPathname = '/preguntas-frecuentes';
    const { container } = render(<PreguntasFrecuentesPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /dudas habituales, respuestas directas/i })
    ).toBeInTheDocument();
    expect(container.querySelectorAll('details')).toHaveLength(FAQ_DATA.length);
    expect(
      screen.queryByRole('heading', { level: 2, name: /preguntas frecuentes/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: /preguntas frecuentes/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /preguntar por whatsapp/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ir a contacto/i })
    ).toHaveAttribute('href', '/contacto');
  });
});

describe('/contacto', () => {
  it('muestra los canales de contacto y oculta el CTA fijo por ser redundante', () => {
    mockPathname = '/contacto';
    render(<ContactoPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /contame qué te pasa en tu negocio/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /hablemos de tu negocio/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /contame tu problema por whatsapp/i })
    ).toHaveAttribute('href', expect.stringContaining('https://wa.me/'));
    expect(
      screen.getByRole('link', { name: 'alexisvladimirgalvan@gmail.com' })
    ).toHaveAttribute('href', expect.stringContaining('mail.google.com'));
    expect(
      screen.queryByRole('region', { name: /contacto directo por whatsapp/i })
    ).not.toBeInTheDocument();
  });
});

describe('/tecnologias', () => {
  it('separa el stack del sitio de la experiencia previa y enlaza perfiles sin foto', () => {
    mockPathname = '/tecnologias';
    const { container } = render(<TecnologiasPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /tecnologías y stack técnico/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /lo que corre en este sitio/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /otras herramientas que trabajé/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /proyectos para revisar/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /formación e idiomas/i })
    ).toBeInTheDocument();

    for (const group of [...SITE_STACK, ...OTHER_EXPERIENCE]) {
      expect(
        screen.getByRole('heading', { level: 3, name: group.area })
      ).toBeInTheDocument();
    }
    for (const project of TECH_PROJECTS) {
      expect(
        screen.getByRole('heading', { level: 3, name: project.name })
      ).toBeInTheDocument();
    }

    expect(screen.getByText(/Next\.js 16\.5\.3/)).toBeInTheDocument();
    expect(screen.getByText(/Sitio 100 % estático/)).toBeInTheDocument();
    expect(screen.getByText(/Python con Pandas/)).toBeInTheDocument();
    const linkedinLinks = screen.getAllByRole('link', { name: /ver linkedin/i });
    expect(linkedinLinks.length).toBeGreaterThan(0);
    for (const link of linkedinLinks) {
      expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/alexis-galvan');
    }
    const githubLinks = screen.getAllByRole('link', { name: /ver github/i });
    expect(githubLinks.length).toBeGreaterThan(0);
    for (const link of githubLinks) {
      expect(link).toHaveAttribute('href', 'https://github.com/GalvanAlexis');
    }
    expect(container.querySelectorAll('img')).toHaveLength(0);
    expect(container.textContent).not.toMatch(/Alexis/);
  });
});

describe('Footer compartido', () => {
  it('mantiene la marca BladoPC · Blado y el enlace GitHub con área táctil', () => {
    mockPathname = '/tecnologias';
    render(<TecnologiasPage />);
    const footer = screen.getByRole('contentinfo');

    expect(within(footer).getByText(/BladoPC · Blado/)).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/GalvanAlexis/bladoPC'
    );
  });
});
