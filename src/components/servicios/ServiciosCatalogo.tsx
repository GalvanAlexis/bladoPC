import React from 'react';
import Link from 'next/link';
import { CATALOGO, CATEGORIAS, getComplexityLabel, getComplexityColors, type ServiceItem } from '@/lib/services';
import { WHATSAPP_NUMBER } from '@/lib/constants';

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ComplexityBadge({ level }: { level: string }) {
  const label = getComplexityLabel(level);
  const color = getComplexityColors(level);
  return (
    <span
      className="whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
      style={{ background: color.bg, color: color.text, borderColor: color.border }}
    >
      {label}
    </span>
  );
}

function ServiceCard({ svc }: { svc: ServiceItem }) {
  const detailHref = svc.ejemploUrl ?? (svc.ejemploSlug ? `/ejemplos/${svc.ejemploSlug}` : `/servicios/${svc.id}`);
  const detailLabel = svc.ejemploUrl || svc.ejemploSlug ? 'Ver ejemplo' : 'Ver detalle';
  const detailClasses =
    'mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent no-underline hover:underline';

  return (
    <article className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="servicio-card-icon" aria-hidden="true">
          {svc.icon}
        </div>
        <ComplexityBadge level={svc.complexity} />
      </div>

      <h3 className="mt-4 text-[17px] font-semibold leading-snug text-foreground">{svc.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[var(--foreground-2)]">{svc.description}</p>

      <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
          Qué cambia en tu negocio
        </p>
        <p className="mt-1 text-[15px] leading-relaxed text-foreground">{svc.benefit}</p>
      </div>

      {svc.ejemploUrl ? (
        <a href={detailHref} target="_blank" rel="noopener noreferrer" className={detailClasses}>
          {detailLabel} &rarr;
        </a>
      ) : (
        <Link href={detailHref} className={detailClasses}>
          {detailLabel} &rarr;
        </Link>
      )}

      <a
        href={whatsappLink(
          `Hola Alexis, me interesa el servicio de ${svc.title} para mi negocio. ¿Me contás cómo sería?`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp mt-4 w-full justify-center text-sm"
      >
        Consultar por este servicio
      </a>
    </article>
  );
}

export default function ServiciosCatalogo() {
  return (
    <div className="section-container py-20 sm:py-28">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted no-underline transition-colors hover:text-foreground"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Volver al inicio
      </Link>

      <div className="section-divider" />

      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
        Catálogo de servicios
      </p>
      <h1 className="mt-3 text-[clamp(1.75rem,5vw,3rem)] font-bold leading-tight tracking-[-0.02em] text-foreground">
        Qué puedo mejorar en tu negocio
      </h1>
      <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
        Cuatro formas concretas de trabajar con tus datos. Empezás por la que más te
        urge y desde ahí escalamos, sin contratar nada que no vayas a usar.
      </p>

      <a
        href={whatsappLink(
          'Hola Alexis, quiero mejorar mi negocio con datos e IA. Te cuento qué necesito:'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp mt-6 w-full justify-center sm:w-auto"
      >
        Contame tu problema por WhatsApp
      </a>

      {CATEGORIAS.map((category, categoryIndex) => {
        const services = CATALOGO.filter((svc) => svc.category === category.id).sort(
          (a, b) => a.order - b.order
        );
        if (services.length === 0) return null;

        return (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-title`}
            className="mt-14 scroll-mt-24"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
              Pilar {categoryIndex + 1}
            </p>
            <h2
              id={`${category.id}-title`}
              className="mt-2 text-[clamp(1.35rem,3.2vw,2rem)] font-bold tracking-[-0.02em] text-foreground"
            >
              {category.title}
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[var(--foreground-2)]">
              {category.outcome}
            </p>
            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
              Ideal para: {category.audience}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((svc) => (
                <ServiceCard key={svc.id} svc={svc} />
              ))}
            </div>
          </section>
        );
      })}

      <div className="mt-16 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 text-center sm:p-8">
        <h2 className="text-xl font-semibold text-foreground">¿No sabés por dónde empezar?</h2>
        <p className="mx-auto mt-2 max-w-[48ch] text-sm leading-relaxed text-[var(--foreground-2)]">
          Escribime y en una charla corta vemos qué conviene resolver primero en tu
          negocio, sin compromiso.
        </p>
        <a
          href={whatsappLink(
            'Hola Alexis, no sé bien por dónde empezar. Te cuento cómo trabajo hoy en mi negocio:'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mt-5 w-full justify-center sm:w-auto"
        >
          Escribime por WhatsApp
        </a>
      </div>
    </div>
  );
}
