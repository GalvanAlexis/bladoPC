'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CASE_ITEMS, type CaseItem } from '@/data/case-finder-data';
import { useAppContext } from '@/lib/AppContext';
import { WHATSAPP_NUMBER } from '@/lib/constants';

function whatsappHrefFor(item: CaseItem): string {
  const message = `Hola Blado, te cuento mi caso: ${item.title}. Me gustaría ver cómo se puede resolver.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function CaseCardBody({ item }: { item: CaseItem }) {
  return (
    <>
      <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-warm)]">
        {item.serviceTitle}
      </span>
      <span className="text-xl sm:text-2xl font-bold leading-snug text-[var(--foreground)]">
        {item.title}
      </span>
      <span className="mt-auto pt-4 text-base font-semibold text-[var(--accent)]">
        Ver solución →
      </span>
    </>
  );
}

interface CaseFinderProps {
  showFullPageLink?: boolean;
}

export default function CaseFinder({ showFullPageLink = false }: CaseFinderProps) {
  const { animationsEnabled } = useAppContext();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const selected = useMemo(
    () => CASE_ITEMS.find((item) => item.id === selectedId) ?? null,
    [selectedId]
  );

  const canRotate = CASE_ITEMS.length >= 2 && animationsEnabled;
  const isRotating = canRotate && !isPaused && !selected;
  const showLoopClone = CASE_ITEMS.length >= 2;
  const durationSeconds = Math.max(28, Math.round(CASE_ITEMS.length * 3.5));

  const closeDetail = () => {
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
  };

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

  const handleDialogBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      closeDetail();
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[var(--muted)] sm:text-base">
          Tocá una tarjeta para ver cómo se resuelve.
        </p>

        {CASE_ITEMS.length >= 2 && animationsEnabled && (
          <button
            type="button"
            aria-pressed={isPaused}
            onClick={() => setIsPaused((prev) => !prev)}
            className="btn-secondary min-h-11 px-3 py-2 text-xs"
          >
            {isPaused ? 'Reanudar rotación' : 'Pausar rotación'}
          </button>
        )}
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Casos frecuentes"
        className="mt-3"
      >
        <div
          className="case-carousel-viewport"
          data-rotating={isRotating ? 'true' : 'false'}
          data-manual={!isRotating ? 'true' : 'false'}
          onPointerDown={() => {
            // El primer contacto del dedo (o del puntero) toma el control:
            // pausa la rotación para que el carrusel quede deslizable.
            setIsPaused(true);
          }}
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
              {CASE_ITEMS.map((item) => {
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
                      <CaseCardBody item={item} />
                    </button>
                  </li>
                );
              })}
            </ul>

            {showLoopClone && (
              <ul className="case-carousel-list case-carousel-clone" aria-hidden="true">
                {CASE_ITEMS.map((item) => (
                  <li key={`${item.id}-clone`} className="case-carousel-item">
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setSelectedId(item.id)}
                      className="case-card-btn"
                    >
                      <CaseCardBody item={item} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <p className="case-swipe-hint" aria-hidden="true">
          <span aria-hidden="true">↔</span> Deslizá con el dedo para ver más casos
        </p>
      </div>

      {showFullPageLink && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/problemas" className="btn-secondary min-h-11 justify-center">
            Ver todos los problemas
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
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] text-base font-semibold text-[var(--foreground)] hover:border-[var(--accent)]"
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
                className="link-whatsapp w-full justify-center sm:w-auto"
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
