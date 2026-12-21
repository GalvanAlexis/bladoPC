import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import PageCTA from '@/components/PageCTA';
import Breadcrumbs from '@/components/Breadcrumbs';
import ComplexityBadge from '@/components/servicios/ComplexityBadge';
import {
  findCategory,
  findServiceBySlug,
  getCatalogPages,
  getComplexityColors,
  getComplexityLabel,
  getRelatedServices,
} from '@/lib/services';
import { buildPageMetadata } from '@/lib/seo';
import { WHATSAPP_NUMBER } from '@/lib/constants';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCatalogPages().map((svc) => ({ slug: svc.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = findServiceBySlug(slug);
  if (!svc) return { title: 'Servicio no encontrado' };
  return buildPageMetadata({
    title: svc.title,
    description: svc.description,
    path: `/servicios/${svc.id}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = findServiceBySlug(slug);
  if (!svc) notFound();

  const category = findCategory(svc.category);
  const colors = getComplexityColors(svc.complexity);
  const related = getRelatedServices(svc.id, 3);
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola Blado, me interesa la solución de ${svc.title} para mi negocio. Te cuento qué necesito:`
  )}`;

  return (
    <PageShell>
      <section className="notebook-grid border-b border-[var(--border)] section-padding-compact">
        <div className="section-container">
          <Breadcrumbs
            items={[
              { label: 'Inicio', href: '/' },
              { label: 'Servicios', href: '/servicios' },
              { label: svc.title, href: `/servicios/${svc.id}`, current: true },
            ]}
          />

          <p className="mt-4 font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
            {category.title}
            {svc.solution ? ` · ${svc.solution}` : ''}
          </p>

          <div className="mt-3 flex items-start gap-3 sm:gap-4">
            <div className="servicio-card-icon" aria-hidden="true">
              {svc.icon}
            </div>
            <div className="min-w-0">
              <h1 className="text-[clamp(1.5rem,4vw,2.25rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--foreground)]">
                {svc.title}
              </h1>
              <span
                className="mt-2 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
                style={{ background: colors.bg, color: colors.text, borderColor: colors.border }}
              >
                Complejidad {getComplexityLabel(svc.complexity)}
              </span>
            </div>
          </div>

          <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[var(--foreground-2)]">
            {svc.description}
          </p>
        </div>
      </section>

      <div className="section-padding-compact">
        <div className="section-container">
          <section aria-labelledby="problema-heading" className="max-w-[68ch]">
            <h2
              id="problema-heading"
              className="text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-[-0.02em] text-[var(--foreground)]"
            >
              Problema que resuelve
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--foreground-2)]">
              {svc.problem}
            </p>
          </section>

          <section aria-labelledby="incluye-heading" className="mt-8 max-w-[68ch]">
            <h2
              id="incluye-heading"
              className="text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-[-0.02em] text-[var(--foreground)]"
            >
              Qué incluye
            </h2>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {svc.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-relaxed text-[var(--foreground)]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M13.3 4.3L6 11.6 2.7 8.3" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <section
              aria-labelledby="mide-heading"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:p-5"
            >
              <h2 id="mide-heading" className="text-base font-semibold text-[var(--foreground)]">
                Cómo se mide
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
                {svc.measure}
              </p>
            </section>

            <section
              aria-labelledby="persona-heading"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:p-5"
            >
              <h2 id="persona-heading" className="text-base font-semibold text-[var(--foreground)]">
                Para quién es
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
                {svc.persona}
              </p>
            </section>

            <section
              aria-labelledby="necesita-heading"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:p-5"
            >
              <h2 id="necesita-heading" className="text-base font-semibold text-[var(--foreground)]">
                Qué necesito de tu negocio
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
                {svc.needs}
              </p>
            </section>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section
          aria-labelledby="relacionados-heading"
          className="section-padding-compact border-t border-[var(--border)]"
        >
          <div className="section-container">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
              Misma categoría
            </p>
            <h2
              id="relacionados-heading"
              className="mt-2 text-[clamp(1.4rem,3.4vw,2rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
            >
              También te puede servir
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)] focus-within:border-[var(--accent)]"
                >
                  <Link
                    href={`/servicios/${item.id}`}
                    aria-label={`Ver detalle: ${item.title}`}
                    className="flex h-full flex-col rounded-2xl p-4 no-underline"
                  >
                    <div className="flex items-center justify-between gap-2">
                      {item.solution ? (
                        <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-warm)]">
                          {item.solution}
                        </span>
                      ) : (
                        <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                          Sistema web
                        </span>
                      )}
                      <ComplexityBadge level={item.complexity} />
                    </div>
                    <h3 className="mt-2 text-base font-semibold leading-snug text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-2 text-sm font-semibold text-[var(--accent)]">
                      Ver detalle <span aria-hidden="true">&rarr;</span>
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <PageCTA
        id="servicio-cta"
        compact
        title="¿Arrancamos?"
        description="Contame cómo trabaja hoy tu negocio y te digo si esta solución es la que necesitás, sin compromiso."
        actions={[
          {
            label: 'Hablar por WhatsApp',
            href: whatsappHref,
            variant: 'whatsapp',
            external: true,
          },
          { label: 'Ver catálogo completo', href: '/servicios', variant: 'secondary' },
        ]}
      />
    </PageShell>
  );
}
