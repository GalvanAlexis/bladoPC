import React from 'react';
import CaseFinder from '@/components/home/CaseFinder';

export default function ProblemsSection() {
  return (
    <section
      id="problemas"
      aria-labelledby="problemas-heading"
      className="notebook-grid section-padding-compact border-t border-[var(--border)]"
    >
      <div className="section-container">
        <div className="max-w-[64ch]">
          <span className="reveal font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
            Lo que se repite en el día a día
          </span>
          <h2
            id="problemas-heading"
            className="reveal mt-2 text-[clamp(1.75rem,4.4vw,2.9rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            Problemas frecuentes
          </h2>
          <p className="reveal mt-4 text-base sm:text-lg leading-relaxed text-[var(--foreground-2)]">
            Situaciones que aparecen en comercios, PyMEs y emprendimientos. Deslizá
            entre las tarjetas y tocá la que se parezca a la tuya para ver cómo se
            resuelve con datos, sin fórmulas mágicas.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <CaseFinder showFullPageLink />
        </div>
      </div>
    </section>
  );
}
