import { notFound } from 'next/navigation';
import Link from 'next/link';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import {
  findCategory,
  findServiceBySlug,
  getCatalogPages,
  getComplexityColors,
  getComplexityLabel,
} from '@/lib/services';
import { WHATSAPP_NUMBER } from '@/lib/constants';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCatalogPages().map((svc) => ({ slug: svc.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = findServiceBySlug(slug);
  if (!svc) return { title: 'Servicio no encontrado' };
  return {
    title: svc.title,
    description: svc.description,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = findServiceBySlug(slug);
  if (!svc) notFound();

  const category = findCategory(svc.category);
  const colors = getComplexityColors(svc.complexity);
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola Alexis, me interesa la solución de ${svc.title} para mi negocio. Te cuento qué necesito:`
  )}`;

  return (
    <AppShell>
      <Navbar />
      <Sidebar />
      <main
        id="main-content"
        tabIndex={-1}
        role="main"
        className="min-h-screen bg-[var(--background)] text-foreground"
      >
        <div className="section-container py-24 sm:py-28">
        <Link
          href="/servicios"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted no-underline transition-colors hover:text-foreground"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Volver al catálogo
        </Link>

        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
          {category.title}
          {svc.solution ? ` · ${svc.solution}` : ''}
        </p>

        <div className="mt-3 flex items-start gap-4">
          <div className="servicio-card-icon" aria-hidden="true">
            {svc.icon}
          </div>
          <div>
            <h1 className="text-[clamp(1.5rem,4vw,2.25rem)] font-bold leading-tight tracking-[-0.02em]">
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

        <div className="section-divider" />

        <p className="max-w-[68ch] text-base leading-relaxed text-[var(--foreground-2)]">
          {svc.description}
        </p>

        <section aria-labelledby="problema-heading" className="mt-10 max-w-[68ch]">
          <h2
            id="problema-heading"
            className="text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-[-0.02em]"
          >
            Problema que resuelve
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--foreground-2)]">
            {svc.problem}
          </p>
        </section>

        <section aria-labelledby="incluye-heading" className="mt-10 max-w-[68ch]">
          <h2
            id="incluye-heading"
            className="text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-[-0.02em]"
          >
            Qué incluye
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {svc.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-foreground">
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

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <section
            aria-labelledby="mide-heading"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-5"
          >
            <h2
              id="mide-heading"
              className="text-base font-semibold text-foreground"
            >
              Cómo se mide
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
              {svc.measure}
            </p>
          </section>

          <section
            aria-labelledby="persona-heading"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-5"
          >
            <h2
              id="persona-heading"
              className="text-base font-semibold text-foreground"
            >
              Para quién es
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
              {svc.persona}
            </p>
          </section>

          <section
            aria-labelledby="necesita-heading"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-5"
          >
            <h2
              id="necesita-heading"
              className="text-base font-semibold text-foreground"
            >
              Qué necesito de tu negocio
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
              {svc.needs}
            </p>
          </section>
        </div>

        <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 text-center sm:p-8">
          <h2 className="text-xl font-semibold text-foreground">¿Arrancamos?</h2>
          <p className="mx-auto mt-2 max-w-[48ch] text-sm leading-relaxed text-[var(--foreground-2)]">
            Contame cómo trabaja hoy tu negocio y te digo si esta solución es la que
            necesitás, sin compromiso.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-5 w-full justify-center sm:w-auto"
          >
            Hablar por WhatsApp
          </a>
        </div>
        </div>
      </main>
    </AppShell>
  );
}
