import React from 'react';

const PROFILE_TAGS = [
  'Ciencia de Datos',
  'IA aplicada',
  'Full-Stack',
  'Tableros de decisión',
  'ISFDyT N.º 57',
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/GalvanAlexis' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexis-galvan' },
];

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-padding section-lazy">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Ficha personal concisa */}
          <aside className="reveal rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 lg:col-span-5">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-warm)]">
              Alexis Galván · Chascomús
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl sm:text-3xl font-bold text-[var(--foreground)]"
            >
              Trabajo con datos, no con suposiciones.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[var(--foreground-2)]">
              Estudio la <strong>Tecnicatura Superior en Ciencia de Datos e IA</strong> en el
              ISFDyT N.º 57: segundo año aprobado y último año en curso. En paralelo
              desarrollo software en producción, con experiencia real en sistemas web,
              automatizaciones y análisis de datos.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {PROFILE_TAGS.map((tag) => (
                <span key={tag} className="tech-badge">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ minHeight: '44px' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </aside>

          {/* Manifiesto sobre el futuro de Argentina y la humanidad */}
          <div className="reveal lg:col-span-7 lg:pl-4">
            <blockquote className="m-0 border-l-[3px] border-[var(--accent)] pl-5 sm:pl-7">
              <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-[var(--foreground)]">
                «El futuro de Argentina y la humanidad depende de que el conocimiento
                científico y la IA lleguen al trabajo cotidiano, no solo a las grandes
                corporaciones.»
              </p>
            </blockquote>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--foreground-2)]">
              <p>
                Acercar el análisis de datos y las decisiones con evidencia a las PyMEs y
                comercios argentinos es una forma directa de producir mejor, cuidar el
                capital de trabajo y competir con herramientas reales.
              </p>
              <p>
                Cada decisión de tu negocio —qué comprar, qué producir, qué servicio
                priorizar— mejora cuando dejás de apagar incendios a ojo y pasás a medir lo
                que ocurre en tus propios números.
              </p>
              <p className="text-[var(--muted)]">
                Atiendo presencialmente en Chascomús y de forma remota en todo el país:
                primero entendemos tu negocio, después construimos la solución más simple
                que te genere resultados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
