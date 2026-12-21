'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import PageCTA from '@/components/PageCTA';
import ComplexityBadge from '@/components/servicios/ComplexityBadge';
import {
  CATALOGO,
  CATEGORIAS,
  type ServiceCategoryId,
  type ServiceItem,
} from '@/lib/services';
import { WHATSAPP_NUMBER } from '@/lib/constants';

type FilterId = 'todas' | ServiceCategoryId;

const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: 'todas', label: 'Todas' },
  { id: 'soluciones', label: 'Soluciones' },
  { id: 'sistemas', label: 'Sistemas web' },
];

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ServiceCard({ svc }: { svc: ServiceItem }) {
  const detailHref = `/servicios/${svc.id}`;

  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)] focus-within:border-[var(--accent)]">
      <Link
        href={detailHref}
        aria-label={`Ver detalle: ${svc.title}`}
        className="flex h-full flex-col rounded-2xl p-4 no-underline sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className="servicio-card-icon"
              style={{ width: 40, height: 40, borderRadius: 10 }}
              aria-hidden="true"
            >
              {svc.icon}
            </div>
            <div className="min-w-0">
              {svc.solution ? (
                <span className="block font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-warm)]">
                  {svc.solution}
                </span>
              ) : null}
              <h3 className="mt-0.5 text-base font-semibold leading-snug text-[var(--foreground)]">
                {svc.title}
              </h3>
            </div>
          </div>
          <ComplexityBadge level={svc.complexity} />
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[var(--foreground-2)]">
          {svc.description}
        </p>

        <span className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
          Ver detalle <span aria-hidden="true">&rarr;</span>
        </span>
      </Link>
    </article>
  );
}

export default function ServiciosCatalogo() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('todas');

  const visibleCategories = useMemo(
    () =>
      CATEGORIAS.filter(
        (category) => activeFilter === 'todas' || category.id === activeFilter
      ),
    [activeFilter]
  );

  const visibleCount = useMemo(
    () =>
      activeFilter === 'todas'
        ? CATALOGO.length
        : CATALOGO.filter((svc) => svc.category === activeFilter).length,
    [activeFilter]
  );

  return (
    <>
      <PageHero
        kicker="Catálogo de soluciones"
        title="Soluciones de Ciencia de Datos e IA para tu negocio"
        description="Ocho soluciones por caso para ordenar tus datos, entender tus números y automatizar lo repetitivo. Cuando hace falta una interfaz propia, los sistemas web aparecen como vehículo para usarla todos los días. Cada ficha explica qué problema resuelve, qué incluye, cómo se mide, para quién es y qué necesito de tu negocio, sin porcentajes prometidos de antemano."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappLink(
              'Hola Blado, tengo un problema en mi negocio y quiero ordenar mis datos. Te cuento qué me pasa:'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full sm:w-auto"
          >
            Contame tu problema por WhatsApp
          </a>
          <Link href="/problemas" className="btn-secondary w-full sm:w-auto">
            Buscar por problema
          </Link>
        </div>
      </PageHero>

      <section
        aria-label="Catálogo de servicios"
        className="notebook-grid section-padding-compact border-t border-[var(--border)]"
      >
        <div className="section-container">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filtrar servicios por categoría"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              const count =
                filter.id === 'todas'
                  ? CATALOGO.length
                  : CATALOGO.filter((svc) => svc.category === filter.id).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className="min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    background: active ? 'var(--accent)' : 'var(--surface-2)',
                    color: active ? 'var(--accent-fg)' : 'var(--foreground)',
                  }}
                >
                  {filter.label} ({count})
                </button>
              );
            })}
          </div>

          <p
            className="mt-4 text-sm text-[var(--muted)]"
            aria-live="polite"
          >
            {visibleCount === 1
              ? 'Mostrando 1 servicio'
              : `Mostrando ${visibleCount} de ${CATALOGO.length} servicios`}
          </p>

          {visibleCategories.map((category) => {
            const services = CATALOGO.filter(
              (svc) => svc.category === category.id
            ).sort((a, b) => a.order - b.order);
            if (services.length === 0) return null;

            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-title`}
                className="mt-8 scroll-mt-24 first-of-type:mt-6"
              >
                <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
                  {category.kicker}
                </p>
                <h2
                  id={`${category.id}-title`}
                  className="mt-2 text-[clamp(1.35rem,3.2vw,2rem)] font-bold tracking-[-0.02em] text-[var(--foreground)]"
                >
                  {category.title}
                </h2>
                <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[var(--foreground-2)]">
                  {category.outcome}
                </p>
                <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[var(--muted)]">
                  Ideal para: {category.audience}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((svc) => (
                    <ServiceCard key={svc.id} svc={svc} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <PageCTA
        id="servicios-cta"
        compact
        title="¿No sabés por dónde empezar?"
        description="Escribime y en una charla corta vemos qué conviene resolver primero en tu negocio, sin compromiso."
        actions={[
          {
            label: 'Escribime por WhatsApp',
            href: whatsappLink(
              'Hola Blado, no sé bien por dónde empezar. Te cuento cómo trabajo hoy en mi negocio:'
            ),
            variant: 'whatsapp',
            external: true,
          },
          { label: 'Buscar por problema', href: '/problemas', variant: 'secondary' },
        ]}
      />
    </>
  );
}
