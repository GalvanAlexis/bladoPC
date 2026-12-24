import React from 'react';
import Link from 'next/link';
import { HOME_TEASERS } from '@/data/home-teasers';

export default function HomeTeasers() {
  return (
    <section
      id="explorar"
      aria-labelledby="explorar-heading"
      className="notebook-grid section-padding-compact border-t border-[var(--border)]"
    >
      <div className="section-container">
        <div className="max-w-[60ch]">
          <span className="reveal font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
            Explorar
          </span>
          <h2
            id="explorar-heading"
            className="reveal mt-2 text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            Servicios y respuestas frecuentes
          </h2>
          <p className="reveal mt-3 text-base leading-relaxed text-[var(--foreground-2)]">
            El catálogo de soluciones y las dudas frecuentes para decidir por dónde
            seguir.
          </p>
        </div>

        <ul className="mt-7 grid list-none gap-3 p-0 sm:grid-cols-2">
          {HOME_TEASERS.map((teaser) => (
            <li
              key={teaser.href}
              className={`reveal${teaser.featured ? ' sm:col-span-2' : ''}`}
            >
              <Link
                href={teaser.href}
                className={`group block h-full rounded-2xl border bg-[var(--surface)] no-underline transition-[border-color,box-shadow] hover:border-[var(--accent)] hover:shadow-[var(--card-shadow-hover)] ${
                  teaser.featured
                    ? 'border-[var(--accent)] p-6'
                    : 'border-[var(--border)] p-5'
                }`}
              >
                <article className="flex h-full flex-col">
                  <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                    {teaser.kicker}
                  </span>
                  <h3 className="mt-1.5 flex items-start justify-between gap-3 text-lg font-bold tracking-[-0.015em] text-[var(--foreground)]">
                    <span>{teaser.title}</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
                    {teaser.description}
                  </p>
                  {teaser.featured && teaser.preview && (
                    <ul className="mt-4 list-none space-y-2 p-0">
                      {teaser.preview.map((question) => (
                        <li
                          key={question}
                          className="flex items-center gap-2 text-sm font-medium text-[var(--foreground-2)]"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[var(--accent)]"
                          >
                            ▸
                          </span>
                          {question}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
