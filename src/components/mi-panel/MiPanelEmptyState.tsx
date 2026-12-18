import React from 'react';
import Link from 'next/link';
import { WHATSAPP_NUMBER } from '@/lib/constants';
import LogoutButton from '@/components/mi-panel/LogoutButton';

export interface MiPanelEmptyStateProps {
  userEmail?: string | null;
  userName?: string | null;
}

const PLANNED_SECTIONS = [
  {
    code: '01',
    title: 'Mis datos',
    description:
      'Resumen de las fuentes conectadas de tu negocio, su estado de actualización y criterios acordados.',
  },
  {
    code: '02',
    title: 'Mis tableros',
    description:
      'Acceso directo a tus tableros de ventas, costos, stock o seguimiento comercial según tu proyecto.',
  },
  {
    code: '03',
    title: 'Mis solicitudes',
    description:
      'Historial de pedidos, avances de cada etapa y próximos pasos documentados sin perder contexto.',
  },
];

export default function MiPanelEmptyState({
  userEmail,
  userName,
}: MiPanelEmptyStateProps) {
  const displayName = userName?.trim() || null;
  const displayEmail = userEmail?.trim() || null;
  const greetingTarget = displayName || displayEmail || 'bienvenido a tu panel';

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola Alexis, ingresé a mi panel personal y quería hacerte una consulta sobre mi proyecto.'
  )}`;

  return (
    <section
      aria-labelledby="mi-panel-heading"
      className="section-container py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[780px]">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)] m-0">
              Panel personal · En construcción
            </p>
            {displayEmail ? (
              <p className="font-mono-tabular text-xs text-[var(--muted)] m-0 break-all">
                {displayEmail}
              </p>
            ) : null}
          </div>

          <h1
            id="mi-panel-heading"
            className="mt-6 text-[clamp(1.65rem,4vw,2.35rem)] font-bold leading-tight text-[var(--foreground)] break-words"
          >
            Hola, {greetingTarget}
          </h1>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--foreground-2)]">
            Tu panel personal todavía está en construcción. Por ahora no mostramos
            métricas ni tableros ficticios: cuando activemos tu espacio de trabajo,
            acá vas a encontrar la información real de tu negocio en un solo lugar.
          </p>

          <div
            className="mt-8 grid gap-4 sm:grid-cols-3"
            aria-label="Próximas secciones del panel personal"
          >
            {PLANNED_SECTIONS.map((item) => (
              <article
                key={item.code}
                className="flex flex-col rounded-xl border border-dashed border-[var(--border)] bg-[var(--background)] p-4"
              >
                <span className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[var(--accent)]">
                  Próximamente · {item.code}
                </span>
                <h2 className="mt-2 text-base font-semibold text-[var(--foreground)] font-sans">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)] m-0">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <footer className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
            <Link
              href="/servicios"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] no-underline transition-colors hover:bg-[var(--accent-hover)]"
            >
              Volver a las soluciones
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex min-h-[44px] items-center justify-center px-4 py-2 text-sm"
            >
              Escribir por WhatsApp
            </a>

            <div className="sm:ml-auto">
              <LogoutButton />
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
