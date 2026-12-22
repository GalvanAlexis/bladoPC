'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CASE_ITEMS, CASE_PROFILES, type CaseItem } from '@/data/case-finder-data';
import { useAppContext } from '@/lib/AppContext';
import { WHATSAPP_NUMBER } from '@/lib/constants';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchesQuery(item: CaseItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const haystack = normalizeText(
    `${item.title} ${item.problem} ${item.solution} ${item.serviceTitle} ${item.keywords}`
  );
  return normalizedQuery
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function whatsappHrefFor(item: CaseItem): string {
  const message = `Hola Blado, te cuento mi caso: ${item.title}. Me gustaría ver cómo se puede resolver.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

interface CaseFinderProps {
  showFullPageLink?: boolean;
}

export default function CaseFinder({ showFullPageLink = false }: CaseFinderProps) {
  const { animationsEnabled } = useAppContext();
  const [activeProfile, setActiveProfile] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const normalizedQuery = normalizeText(query);
  const hasFilters = Boolean(activeProfile || normalizedQuery);

  const filtered = useMemo(
    () =>
      CASE_ITEMS.filter((item) => {
        const profileOk = !activeProfile || item.profiles.includes(activeProfile);
        return profileOk && matchesQuery(item, normalizedQuery);
      }),
    [activeProfile, normalizedQuery]
  );

  const selected = useMemo(
    () => filtered.find((item) => item.id === selectedId) ?? null,
    [filtered, selectedId]
  );

  const canRotate = filtered.length >= 2 && animationsEnabled;
  const isRotating = canRotate && !isPaused && !selected;
  const showLoopClone = filtered.length >= 2;
  const durationSeconds = Math.max(28, Math.round(filtered.length * 3.5));

  const closeDetail = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      try {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      } catch {
        dialog.removeAttribute('open');
      }
    }
    setSelectedId(null);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if ('closedBy' in dialog) {
      (dialog as HTMLDialogElement & { closedBy?: string }).closedBy = 'any';
    }

    if (selected) {
      if (!dialog.open) {
        try {
          if (typeof dialog.showModal === 'function') {
            dialog.showModal();
          } else {
            dialog.setAttribute('open', '');
          }
        } catch {
          dialog.setAttribute('open', '');
        }
      }
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      try {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      } catch {
        dialog.removeAttribute('open');
      }
    }
  }, [selected]);

  const toggleProfile = (profileId: string) => {
    setActiveProfile((current) => (current === profileId ? null : profileId));
    setSelectedId(null);
  };

  const resetFilters = () => {
    setActiveProfile(null);
    setQuery('');
    setSelectedId(null);
  };

  const scrollCarouselBy = (direction: -1 | 1) => {
    setIsPaused(true);
    const viewport = viewportRef.current;
    if (!viewport || typeof viewport.scrollBy !== 'function') return;
    viewport.scrollBy({ left: direction * 300, behavior: 'smooth' });
  };

  const handleDialogBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closeDetail();
    }
  };

  const countLabel = !hasFilters
    ? `${filtered.length} casos en carrusel`
    : filtered.length === 1
      ? '1 caso encontrado'
      : `${filtered.length} casos encontrados`;

  return (
    <div>
      <div className="reveal rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
        <label
          htmlFor="case-search"
          className="block text-base font-bold text-[var(--foreground)]"
        >
          Contame tu caso en pocas palabras
        </label>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Escribí lo que te pasa o elegí tu tipo de negocio. Tocá cualquier tarjeta para ver cómo se resuelve.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            id="case-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedId(null);
            }}
            placeholder="Ej.: no sé cuánto gano por producto"
            autoComplete="off"
            className="min-h-11 w-full flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          />
          {(query || activeProfile) && (
            <button
              type="button"
              onClick={resetFilters}
              className="btn-secondary min-h-11 justify-center whitespace-nowrap"
            >
              Limpiar
            </button>
          )}
        </div>

        <p className="mt-5 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
          ¿Qué tipo de negocio tenés?
        </p>
        <div
          className="mt-2 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por tipo de negocio"
        >
          {CASE_PROFILES.map((profile) => {
            const active = activeProfile === profile.id;
            return (
              <button
                key={profile.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleProfile(profile.id)}
                className="min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  background: active ? 'var(--accent)' : 'var(--surface-2)',
                  color: active ? 'var(--accent-fg)' : 'var(--foreground)',
                }}
              >
                {profile.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[var(--muted)]" aria-live="polite">
            {countLabel}
          </p>

          {filtered.length >= 2 && (
            <div className="flex flex-wrap items-center gap-2">
              {animationsEnabled && (
                <button
                  type="button"
                  aria-pressed={isPaused}
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="btn-secondary min-h-11 px-3 py-2 text-xs"
                >
                  {isPaused ? 'Reanudar rotación' : 'Pausar rotación'}
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollCarouselBy(-1)}
                aria-label="Desplazar casos a la izquierda"
                className="btn-secondary min-h-11 min-w-11 justify-center px-3 py-2 text-sm"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollCarouselBy(1)}
                aria-label="Desplazar casos a la derecha"
                className="btn-secondary min-h-11 min-w-11 justify-center px-3 py-2 text-sm"
              >
                →
              </button>
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-center">
            <p className="text-base font-semibold text-[var(--foreground)]">
              No encontramos ese caso con esas palabras.
            </p>
            <p className="mt-2 text-sm text-[var(--foreground-2)]">
              Probá con otra frase o escribinos por WhatsApp para contarnos tu situación.
            </p>
            <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
              <button type="button" onClick={resetFilters} className="btn-secondary justify-center">
                Ver todos los casos
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hola Blado, te cuento mi caso en mis palabras:'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center"
              >
                Contarlo por WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Casos frecuentes"
            className="mt-3"
          >
            <div
              ref={viewportRef}
              className="case-carousel-viewport"
              data-rotating={isRotating ? 'true' : 'false'}
              data-manual={!isRotating ? 'true' : 'false'}
            >
              <div
                className="case-carousel-track"
                style={
                  {
                    '--carousel-duration': `${durationSeconds}s`,
                  } as React.CSSProperties
                }
              >
                <ul className="case-carousel-list">
                  {filtered.map((item) => {
                    const isSelected = selected?.id === item.id;
                    return (
                      <li key={item.id} className="case-carousel-item">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`Ver solución: ${item.title}`}
                          onClick={() => setSelectedId(item.id)}
                          className="case-card-btn"
                          data-selected={isSelected ? 'true' : 'false'}
                        >
                          <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-warm)]">
                            {item.serviceTitle}
                          </span>
                          <span className="text-base font-bold leading-snug text-[var(--foreground)]">
                            {item.title}
                          </span>
                          <span className="mt-auto pt-2 text-xs font-semibold text-[var(--accent)]">
                            Ver solución →
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {showLoopClone && (
                  <ul className="case-carousel-list case-carousel-clone" aria-hidden="true">
                    {filtered.map((item) => (
                      <li key={`${item.id}-clone`} className="case-carousel-item">
                        <button
                          type="button"
                          tabIndex={-1}
                          onClick={() => setSelectedId(item.id)}
                          className="case-card-btn"
                        >
                          <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-warm)]">
                            {item.serviceTitle}
                          </span>
                          <span className="text-base font-bold leading-snug text-[var(--foreground)]">
                            {item.title}
                          </span>
                          <span className="mt-auto pt-2 text-xs font-semibold text-[var(--accent)]">
                            Ver solución →
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {showFullPageLink && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/problemas" className="btn-secondary min-h-11 justify-center">
            Abrir buscador completo
          </Link>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={selected ? 'case-dialog-title' : undefined}
        className="case-detail-dialog"
        onClose={closeDetail}
        onClick={handleDialogBackdropClick}
      >
        {selected && (
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  Cómo se resuelve · {selected.serviceTitle}
                </p>
                <h2
                  id="case-dialog-title"
                  className="mt-1.5 text-xl sm:text-2xl font-bold leading-snug text-[var(--foreground)]"
                >
                  {selected.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDetail}
                autoFocus
                aria-label="Cerrar detalle del caso"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-base font-semibold text-[var(--foreground)] hover:border-[var(--accent)]"
              >
                {'\u2715'}
              </button>
            </div>

            <dl className="m-0 mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Qué te pasa
                </dt>
                <dd className="m-0 mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                  {selected.problem}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Solución breve
                </dt>
                <dd className="m-0 mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                  {selected.solution}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Primer paso
                </dt>
                <dd className="m-0 mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                  {selected.firstStep}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappHrefFor(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center sm:w-auto"
              >
                Consultar este caso por WhatsApp
              </a>
              <Link
                href={`/servicios/${selected.serviceId}`}
                onClick={closeDetail}
                className="btn-secondary w-full justify-center sm:w-auto"
              >
                Ver servicio completo
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
