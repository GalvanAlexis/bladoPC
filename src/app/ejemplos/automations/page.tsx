'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AUTOMATION_EJEMPLOS } from '@/lib/automations-data';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const ACCENT = '#f472b6';

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function AutomationsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => setExpandedId(expandedId === id ? null : id);

  return (
    <div className="min-h-screen bg-[var(--background)] text-foreground">
      <div className="section-container py-20 sm:py-28">
        <Link
          href="/servicios"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted no-underline transition-colors hover:text-foreground"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Volver al catálogo
        </Link>

        <div className="section-divider" />

        <span
          className="inline-block rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]"
          style={{ background: 'rgba(236,72,153,0.1)', color: ACCENT, borderColor: 'rgba(236,72,153,0.2)' }}
        >
          Automatización de procesos e IA
        </span>

        <h1 className="mt-4 text-[clamp(1.75rem,5vw,2.75rem)] font-bold leading-tight tracking-[-0.02em]">
          Automatizaciones con beneficio concreto
        </h1>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--foreground-2)]">
          Cada ejemplo muestra el problema, cuánto tiempo ahorra y qué incluye. El
          beneficio está siempre a la vista; el detalle técnico se abre solo si te interesa.
        </p>

        <a
          href={whatsappLink(
            'Hola Alexis, quiero automatizar una tarea de mi negocio. Te cuento cuál:'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mt-6 w-full justify-center sm:w-auto"
        >
          Contame qué querés automatizar
        </a>

        <div className="mt-10 flex flex-col gap-3">
          {AUTOMATION_EJEMPLOS.map((ex) => {
            const isOpen = expandedId === ex.id;
            const panelId = `automation-panel-${ex.id}`;

            return (
              <article
                key={ex.id}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
              >
                <button
                  type="button"
                  onClick={() => toggle(ex.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-start gap-3 p-5 text-left"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: 'rgba(236,72,153,0.1)', color: ACCENT }}
                    aria-hidden="true"
                  >
                    {ex.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold leading-snug text-foreground">
                      {ex.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-[var(--foreground-2)]">
                      {ex.desc}
                    </span>
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="var(--muted)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-1 shrink-0 transition-transform"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    aria-hidden="true"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </button>

                <div className="px-5 pb-5">
                  <div className="rounded-xl border border-[rgba(34,197,94,0.2)] bg-[rgba(34,197,94,0.06)] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22c55e]">
                      Beneficio para tu negocio
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">{ex.benefit}</p>
                  </div>
                </div>

                {isOpen && (
                  <div id={panelId} className="flex flex-col gap-5 px-5 pb-5">
                    <div>
                      <h2 className="text-sm font-semibold text-foreground">Qué incluye</h2>
                      <ul className="mt-3 flex flex-col gap-2">
                        {ex.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm leading-relaxed text-[var(--foreground-2)]"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 16 16"
                              fill="none"
                              stroke={ACCENT}
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="mt-1 shrink-0"
                              aria-hidden="true"
                            >
                              <path d="M13.3 4.3L6 11.6 2.7 8.3" />
                            </svg>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-sm font-semibold text-foreground">Tecnologías usadas</h2>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {ex.tech.map((tech) => (
                          <span key={tech} className="tech-badge">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={whatsappLink(
                        `Hola Alexis, me interesa la automatización «${ex.title}» para mi negocio. ¿Me contás cómo sería?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp w-full justify-center text-sm sm:w-auto"
                    >
                      Consultar por esta automatización
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 text-center sm:p-8">
          <h2 className="text-xl font-semibold text-foreground">
            ¿Cuál automatización necesita tu negocio?
          </h2>
          <p className="mx-auto mt-2 max-w-[48ch] text-sm leading-relaxed text-[var(--foreground-2)]">
            Contame qué proceso repetitivo te está frenando y te digo cómo automatizarlo,
            sin compromiso.
          </p>
          <a
            href={whatsappLink(
              'Hola Alexis, tengo un proceso repetitivo que quiero automatizar. Te cuento:'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-5 w-full justify-center sm:w-auto"
          >
            Escribime por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
