import React from 'react';
import Link from 'next/link';
import {
  CATALOGO,
  CATEGORIAS,
  getComplexityLabel,
  getComplexityColors,
  type ServiceItem,
} from '@/lib/services';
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
  const detailHref = `/servicios/${svc.id}`;

  return (
    <article className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="servicio-card-icon" aria-hidden="true">
          {svc.icon}
        </div>
        <ComplexityBadge level={svc.complexity} />
      </div>

      {svc.solution ? (
        <span className="mt-4 font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[var(--accent-warm)]">
          {svc.solution}
        </span>
      ) : null}
      <h3
        className={`${svc.solution ? 'mt-1' : 'mt-4'} text-[17px] font-semibold leading-snug text-foreground`}
      >
        {svc.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[var(--foreground-2)]">
        {svc.description}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        <span className="font-semibold text-[var(--foreground-2)]">Para quién es: </span>
        {svc.persona}
      </p>

      <Link
        href={detailHref}
        aria-label={`Ver detalle: ${svc.title}`}
        className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent no-underline hover:underline"
      >
        Ver detalle &rarr;
      </Link>

      <a
        href={whatsappLink(
          `Hola Alexis, me interesa la solución de ${svc.title} para mi negocio. ¿Me contás cómo sería?`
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
        Catálogo de soluciones
      </p>
      <h1 className="mt-3 text-[clamp(1.75rem,5vw,3rem)] font-bold leading-tight tracking-[-0.02em] text-foreground">
        Soluciones de Ciencia de Datos e IA para tu negocio
      </h1>
      <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[var(--foreground-2)]">
        Ocho soluciones por caso para ordenar tus datos, entender tus números y
        automatizar lo repetitivo. Cuando hace falta una interfaz propia, los sistemas
        web aparecen como vehículo para usarla todos los días. Cada ficha explica qué
        problema resuelve, qué incluye, cómo se mide, para quién es y qué necesito de tu
        negocio, sin porcentajes prometidos de antemano.
      </p>

      <a
        href={whatsappLink(
          'Hola Alexis, tengo un problema en mi negocio y quiero ordenar mis datos. Te cuento qué me pasa:'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp mt-6 w-full justify-center sm:w-auto"
      >
        Contame tu problema por WhatsApp
      </a>

      {CATEGORIAS.map((category) => {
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
              {category.kicker}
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
