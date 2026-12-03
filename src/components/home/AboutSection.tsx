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
    <section id="about" className="section-padding section-lazy">
      <div className="section-container">
        <div className="section-divider reveal" />
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
          Quién está detrás
        </p>
        <h2 className="reveal mt-3 text-[clamp(1.6rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-foreground">
          Soy Alexis Galván. Trabajo con datos, no con suposiciones.
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="skill-card reveal flex flex-col">
            <h3 className="text-xl font-semibold text-foreground">
              Formación y experiencia real
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-2)]">
              Estudio la Tecnicatura Superior en Ciencia de Datos e IA en el ISFDyT N.º
              57: segundo año aprobado y último año en curso. En paralelo desarrollo
              software en producción, con experiencia real en sistemas web,
              automatizaciones y análisis de datos.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-2)]">
              Mi objetivo es simple: que la tecnología y los datos te devuelvan tiempo y
              claridad para decidir mejor.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {PROFILE_TAGS.map((tag) => (
                <span key={tag} className="tech-badge">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-accent no-underline hover:underline"
                >
                  {link.label} &rarr;
                </a>
              ))}
            </div>
          </article>

          <article className="skill-card reveal flex flex-col">
            <h3 className="text-xl font-semibold text-foreground">
              Futuro de Argentina y la humanidad
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-2)]">
              Creo que el pensamiento científico, los datos y la IA no son solo para las
              grandes empresas. Acercarlos a las PyMEs argentinas es una forma concreta de
              producir mejor, competir con más herramientas y construir un país más
              sólido.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-2)]">
              Cada decisión de tu negocio —qué comprar, qué vender, dónde ajustar— puede
              apoyarse en evidencia en lugar de la intuición. Esa es la diferencia entre
              apagar incendios y hacer crecer un negocio.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-2)]">
              Trabajo de forma presencial en Chascomús y remota en toda Argentina, con un
              enfoque práctico: primero entender tu negocio, después proponer la solución
              más simple que funcione.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
