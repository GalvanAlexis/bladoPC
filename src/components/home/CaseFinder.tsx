'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CASE_ITEMS, CASE_PROFILES, type CaseItem } from '@/data/case-finder-data';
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
  previewCount?: number;
}

export default function CaseFinder({ previewCount }: CaseFinderProps) {
  const [activeProfile, setActiveProfile] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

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

  const isPreviewing = Boolean(
    previewCount && !hasFilters && !showAll && filtered.length > previewCount
  );
  const visible = isPreviewing ? filtered.slice(0, previewCount) : filtered;

  const selected =
    visible.find((item) => item.id === selectedId) ?? null;

  const toggleProfile = (profileId: string) => {
    setActiveProfile((current) => (current === profileId ? null : profileId));
    setSelectedId(null);
  };

  const resetFilters = () => {
    setActiveProfile(null);
    setQuery('');
    setSelectedId(null);
  };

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
          Escribí lo que te pasa o elegí tu tipo de negocio. Te muestro una forma concreta de resolverlo.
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

      <div className="mt-6" aria-live="polite">
        <p className="text-sm text-[var(--muted)]">
          {isPreviewing
            ? `${filtered.length} casos disponibles · mostrando ${visible.length}`
            : filtered.length === 1
              ? '1 caso encontrado'
              : `${filtered.length} casos encontrados`}
        </p>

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
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {visible.map((item) => {
              const isSelected = selected?.id === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className="flex min-h-11 w-full flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors"
                    style={{
                      borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                      background: isSelected ? 'var(--accent-dim)' : 'var(--surface)',
                    }}
                  >
                    <span className="text-base font-semibold leading-snug text-[var(--foreground)]">
                      {item.title}
                    </span>
                    <span className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                      {item.serviceTitle}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {previewCount && !hasFilters && filtered.length > previewCount && (
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {!showAll && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="btn-secondary min-h-11 justify-center"
            >
              Ver los {filtered.length} casos
            </button>
          )}
          <Link href="/problemas" className="btn-secondary min-h-11 justify-center">
            Abrir buscador completo
          </Link>
        </div>
      )}

      {selected && (
        <div
          role="region"
          aria-label="Cómo se resuelve tu caso"
          className="mt-6 rounded-2xl border-2 border-[var(--accent)] bg-[var(--surface)] p-5 sm:p-7"
        >
          <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
            Cómo se resuelve
          </p>
          <h3 className="mt-1.5 text-xl sm:text-2xl font-bold leading-snug text-[var(--foreground)]">
            {selected.title}
          </h3>

          <dl className="m-0 mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                Qué te pasa
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                {selected.problem}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                Qué hacemos
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                {selected.solution}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                Primer paso
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                {selected.firstStep}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
              className="btn-secondary w-full justify-center sm:w-auto"
            >
              Ver servicio completo
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
