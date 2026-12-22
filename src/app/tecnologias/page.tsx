import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import PageCTA from '@/components/PageCTA';
import {
  OTHER_EXPERIENCE,
  SITE_STACK,
  TECH_EDUCATION,
  TECH_PROJECTS,
} from '@/data/tech-stack-data';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Tecnologías y stack técnico',
  description:
    'Stack completo de BladoPC: Next.js 16, React 19, TypeScript, Tailwind 4, Prisma 7, PostgreSQL/Supabase, Sentry, Jest y GitHub Actions. Experiencia previa en Python, datos e IA, NestJS, FastAPI, Go y Laravel.',
  path: '/tecnologias',
});

const PROFILE_LINKS = [
  { label: 'GitHub', href: 'https://github.com/GalvanAlexis' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexis-galvan' },
];

export default function TecnologiasPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Para equipos técnicos y reclutadores"
        title="Tecnologías y stack técnico"
        description="Todo lo que uso para construir y mantener BladoPC, separado de las herramientas que trabajé en otros proyectos. El perfil completo y la trayectoria están en LinkedIn."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {PROFILE_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              Ver {link.label}
            </a>
          ))}
        </div>
      </PageHero>

      <section
        aria-labelledby="sitio-stack-heading"
        className="notebook-grid section-padding border-t border-[var(--border)]"
      >
        <div className="section-container">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
            Verificable en este repositorio
          </p>
          <h2
            id="sitio-stack-heading"
            className="mt-2 text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            Lo que corre en este sitio
          </h2>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
            Herramientas que BladoPC usa hoy en producción, con código abierto en GitHub para
            revisar la implementación.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SITE_STACK.map((group) => (
              <article
                key={group.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h3 className="text-lg font-semibold text-[var(--foreground)]">
                  {group.area}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                  {group.note}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--foreground-2)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="otros-stack-heading"
        className="section-padding border-t border-[var(--border)]"
      >
        <div className="section-container">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
            Experiencia previa
          </p>
          <h2
            id="otros-stack-heading"
            className="mt-2 text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            Otras herramientas que trabajé
          </h2>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
            Stack usado en proyectos de datos, automatizaciones, prototipos y trabajos
            anteriores. No forma parte del sitio actual, pero sí de la experiencia.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {OTHER_EXPERIENCE.map((group) => (
              <article
                key={group.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6"
              >
                <h3 className="text-lg font-semibold text-[var(--foreground)]">
                  {group.area}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                  {group.note}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--foreground-2)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-warm)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="proyectos-heading"
        className="notebook-grid section-padding border-t border-[var(--border)]"
      >
        <div className="section-container">
          <h2
            id="proyectos-heading"
            className="text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            Proyectos para revisar
          </h2>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
            Tres trabajos que muestran el recorrido completo: producto propio, línea de
            producto y análisis de datos a escala.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {TECH_PROJECTS.map((project) => (
              <article
                key={project.name}
                className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h3 className="text-lg font-semibold leading-snug text-[var(--foreground)]">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
                  {project.summary}
                </p>
                <p className="mt-3 font-mono-tabular text-xs leading-relaxed text-[var(--muted)]">
                  {project.stack}
                </p>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
                  >
                    Ver proyecto
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="formacion-heading"
        className="section-padding border-t border-[var(--border)]"
      >
        <div className="section-container">
          <h2
            id="formacion-heading"
            className="text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            Formación e idiomas
          </h2>
          <ul className="mt-5 max-w-[72ch] space-y-3">
            {TECH_EDUCATION.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-base leading-relaxed text-[var(--foreground-2)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCTA
        id="tecnologias-cta"
        title="¿Buscás un perfil full-stack con foco en datos?"
        description="Además de este sitio, trabajé en productos web completos, integraciones de pago, paneles internos y análisis de datos. El detalle profesional está en LinkedIn; por acá podemos coordinar una charla."
        actions={[
          { label: 'Ver LinkedIn', href: 'https://www.linkedin.com/in/alexis-galvan', variant: 'primary', external: true },
          { label: 'Ver GitHub', href: 'https://github.com/GalvanAlexis', variant: 'secondary', external: true },
          { label: 'Ir a contacto', href: '/contacto', variant: 'secondary' },
        ]}
      />
    </PageShell>
  );
}
