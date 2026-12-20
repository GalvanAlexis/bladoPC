import React from 'react';
import { PROCESS_STEPS } from '@/data/process-data';

export default function ProcessSection() {
  return (
    <section
      id="como-trabajo"
      aria-labelledby="proceso-heading"
      className="band-ink section-padding"
    >
      <div className="section-container">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[58ch]">
            <h2
              id="proceso-heading"
              className="reveal text-[clamp(1.6rem,4vw,2.5rem)] font-bold text-[var(--ink-band-fg)]"
            >
              Cómo trabajo
            </h2>
            <p className="reveal mt-3 text-base leading-relaxed text-[var(--ink-band-muted)]">
              Cuatro pasos para pasar de las dudas a decisiones medibles, sin proyectos
              eternos ni promesas infladas.
            </p>
          </div>
          <p className="reveal font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--ink-band-muted)]">
            Método práctico · Sin rodeos
          </p>
        </div>

        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 list-none p-0 m-0">
          {PROCESS_STEPS.map((step) => (
            <li key={step.num} className="reveal border-t border-white/15 pt-5">
              <span className="font-mono-tabular text-sm font-bold text-[#f59e0b]">
                Paso {step.num}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--ink-band-fg)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-band-muted)]">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
