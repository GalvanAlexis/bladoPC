import React from 'react';

const PROBLEMS = [
  {
    id: 'ventas',
    title: 'Caída de ventas',
    quote:
      'Vendo menos que el año pasado y no sé si es el precio, el stock o la competencia.',
  },
  {
    id: 'margenes',
    title: 'Márgenes que no cierran',
    quote:
      'Aumenté los precios y perdí ventas; no sé qué producto me deja plata y cuál solo mueve volumen.',
  },
  {
    id: 'caja',
    title: 'Caja justa',
    quote:
      'Cobro a 30 días y pago al contado; no sé cuánto puedo invertir sin quedarme sin caja.',
  },
  {
    id: 'datos',
    title: 'Datos repartidos',
    quote:
      'Tengo la información en cuatro lados que no se hablan; el stock del Excel siempre está desactualizado.',
  },
  {
    id: 'ia',
    title: 'IA sin orden',
    quote:
      'Cada uno usa ChatGPT como quiere; no sé si ahorramos tiempo ni si los datos están protegidos.',
  },
  {
    id: 'conocimiento',
    title: 'Falta de conocimiento',
    quote:
      'Sé que los datos sirven, pero no sé por dónde empezar ni a quién pedirle algo concreto.',
  },
  {
    id: 'digitalizacion',
    title: 'Digitalización despareja',
    quote:
      'Tengo Instagram y WhatsApp, pero no una web ni forma de medir qué me trae clientes.',
  },
  {
    id: 'competencia',
    title: 'Competir sin precio',
    quote:
      'Necesito ser más eficiente con lo que ya tengo, no competir por precio.',
  },
];

export default function ProblemsSection() {
  return (
    <section
      id="problemas"
      aria-labelledby="problemas-heading"
      className="notebook-grid section-padding border-t border-[var(--border)]"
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
            Situaciones que aparecen en comercios, PyMEs y emprendimientos. Si te pasa
            alguna, hay una forma concreta de empezar a resolverla con datos, sin
            fórmulas mágicas.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map((problem, index) => (
            <article
              key={problem.id}
              className="reveal rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
            >
              <div className="flex items-baseline gap-3">
                <span
                  className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[var(--accent-warm)]"
                  aria-hidden="true"
                >
                  P{index + 1}
                </span>
                <h3 className="text-lg font-bold text-[var(--foreground)]">
                  {problem.title}
                </h3>
              </div>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--foreground-2)]">
                «{problem.quote}»
              </p>
            </article>
          ))}
        </div>

        <p className="reveal mt-8 max-w-[68ch] text-sm sm:text-base leading-relaxed text-[var(--muted)]">
          Ninguno de estos problemas se resuelve con una herramienta mágica: se ordena la
          información, se mide lo que pasa y se automatiza lo repetitivo. En la sección
          siguiente está qué se entrega en cada caso y cómo se mide.
        </p>
      </div>
    </section>
  );
}
