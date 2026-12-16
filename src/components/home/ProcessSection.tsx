import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Charla inicial',
    desc: 'Me contás qué te preocupa de tu negocio, sin tecnicismos. Vemos si puedo ayudarte y cuál sería el primer paso.',
  },
  {
    num: '02',
    title: 'Diagnóstico con línea base',
    desc: 'Revisamos qué datos tenés, cómo se registran y qué números importan. Antes de tocar nada, acordamos cómo vamos a medir la mejora.',
  },
  {
    num: '03',
    title: 'Implementación',
    desc: 'Armamos la solución más simple que resuelva el problema: tablero, automatización, proyección o sistema, con revisión humana donde corresponde.',
  },
  {
    num: '04',
    title: 'Medición y ajuste',
    desc: 'Comparamos contra la línea base, ajustamos lo que haga falta y dejamos documentado cómo usarlo y qué mirar.',
  },
];

export default function ProcessSection() {
  return (
    <section
      id="como-trabajo"
      aria-labelledby="proceso-heading"
      className="band-ink section-padding section-lazy"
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
          {STEPS.map((step) => (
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
