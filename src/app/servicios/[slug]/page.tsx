import { notFound } from 'next/navigation';
import Link from 'next/link';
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
  if (!svc) return { title: 'Servicio no encontrado — BladoPC' };
  return {
    title: `${svc.title} — BladoPC`,
    description: svc.description,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = findServiceBySlug(slug);
  if (!svc) notFound();

  const category = findCategory(svc.category);
  const colors = getComplexityColors(svc.complexity);
  const example = svc.examples?.[0];
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola Alexis, me interesa el servicio de ${svc.title} para mi negocio. ¿Me contás cómo sería?`
  )}`;

  return (
    <div className="min-h-screen bg-[var(--background)] text-foreground">
      <div className="section-container py-20 sm:py-28">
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

        <div className="mt-5 max-w-[68ch] rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            Qué cambia en tu negocio
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">{svc.benefit}</p>
        </div>

        <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-muted">
          Ideal para: {svc.persona}
        </p>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mt-6 w-full justify-center sm:w-auto"
        >
          Consultar por este servicio
        </a>

        {example && (
          <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
              Ejemplo real
            </p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">{example.title}</h2>
            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[var(--foreground-2)]">
              {example.desc}
            </p>
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                Resultado
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">{example.benefit}</p>
            </div>
            {(svc.ejemploSlug || svc.ejemploUrl) && (
              <a
                href={svc.ejemploUrl ?? `/ejemplos/${svc.ejemploSlug}`}
                {...(svc.ejemploUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent no-underline hover:underline"
              >
                Ver el ejemplo completo &rarr;
              </a>
            )}
          </div>
        )}

        <h2 className="mt-12 text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-[-0.02em]">
          Cómo trabajamos
        </h2>
        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
          Tres pasos, sin reuniones eternas ni términos técnicos.
        </p>

        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          {category.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                Paso {index + 1}
              </span>
              <h3 className="mt-2 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-[-0.02em]">
          Qué incluye
        </h2>
        <ul className="mt-5 grid max-w-[68ch] gap-2 sm:grid-cols-2">
          {category.deliverables.map((item) => (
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

        <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 text-center sm:p-8">
          <h2 className="text-xl font-semibold text-foreground">¿Arrancamos?</h2>
          <p className="mx-auto mt-2 max-w-[48ch] text-sm leading-relaxed text-[var(--foreground-2)]">
            Contame cómo trabaja hoy tu negocio y te digo si este servicio es el que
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
    </div>
  );
}
