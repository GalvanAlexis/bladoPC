import React from 'react';

const BENEFITS = [
  {
    id: 'numeros',
    title: 'Orden y claridad en tus números',
    desc: 'Vas a ver qué se vende más, qué deja ganancia real y dónde se pierde plata, sin pelear con planillas sueltas.',
    bullets: [
      'Ventas, costos y márgenes en un solo lugar',
      'Tableros simples de leer desde el celular',
      'Datos ordenados para dejar de decidir a ojo',
    ],
  },
  {
    id: 'horas',
    title: 'Ahorro de horas semanales',
    desc: 'Automatizamos reportes, cargas repetitivas y el seguimiento de clientes o pedidos para que recuperes tiempo de trabajo.',
    bullets: [
      'Reportes que se generan solos',
      'Menos tareas manuales y menos errores',
      'Seguimiento automático de pedidos y clientes',
    ],
  },
  {
    id: 'anticipacion',
    title: 'Decisiones anticipadas con Ciencia de Datos e IA',
    desc: 'Proyectamos demanda y stock con método científico en vez de suposiciones, para que compres y produzcas con más seguridad.',
    bullets: [
      'Proyección de demanda y reposición de stock',
      'Detección de patrones en tus ventas',
      'IA aplicada a decisiones concretas',
    ],
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Charlamos por WhatsApp',
    desc: 'Me contás qué te preocupa de tu negocio y qué querés mejorar primero, sin tecnicismos.',
  },
  {
    num: '02',
    title: 'Analizamos tus datos actuales',
    desc: 'Revisamos planillas, sistemas o registros y detectamos qué información hace falta ordenar.',
  },
  {
    num: '03',
    title: 'Implementamos la mejora medida',
    desc: 'Armamos el tablero o la automatización y medimos el impacto real con números antes y después.',
  },
];

export default function ServicesSection() {
  return (
    <>
      <section
        id="servicios"
        aria-labelledby="servicios-heading"
        className="section-padding section-lazy bg-[var(--surface)] border-y border-[var(--border)]"
      >
        <div className="section-container">
          <div className="max-w-[62ch]">
            <h2
              id="servicios-heading"
              className="reveal text-[clamp(1.75rem,4.4vw,2.9rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
            >
              Menos planillas sueltas. Más decisiones claras.
            </h2>
            <p className="reveal mt-4 text-base sm:text-lg leading-relaxed text-[var(--foreground-2)]">
              Tres mejoras concretas para un comercio o una PyME, pensadas para usarse
              todos los días sin sistemas complejos.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {BENEFITS.map((benefit, index) => (
              <article
                key={benefit.id}
                className="reveal grid gap-4 py-7 sm:py-9 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-5">
                  <span
                    className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[var(--accent-warm)]"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 text-xl sm:text-2xl font-bold leading-snug text-[var(--foreground)]">
                    {benefit.title}
                  </h3>
                </div>

                <div className="md:col-span-7">
                  <p className="text-base leading-relaxed text-[var(--foreground-2)]">
                    {benefit.desc}
                  </p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2 list-none p-0 m-0">
                    {benefit.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="border-l-2 border-[var(--accent)]/40 pl-3 text-sm leading-relaxed text-[var(--muted)]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Banda de contraste oscuro para cortar el ritmo editorial */}
      <section
        aria-labelledby="proceso-heading"
        className="band-ink section-padding section-lazy"
      >
        <div className="section-container">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2
              id="proceso-heading"
              className="reveal text-[clamp(1.6rem,4vw,2.5rem)] font-bold text-[var(--ink-band-fg)]"
            >
              Cómo trabajamos en 3 pasos simples
            </h2>
            <p className="reveal font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--ink-band-muted)]">
              Método práctico · Sin rodeos
            </p>
          </div>

          <ol className="mt-10 grid gap-8 md:grid-cols-3 list-none p-0 m-0">
            {STEPS.map((step) => (
              <li
                key={step.num}
                className="reveal border-t border-white/15 pt-5"
              >
                <span className="font-mono-tabular text-sm font-bold text-[#f59e0b]">
                  Paso {step.num}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink-band-fg)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-band-muted)]">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
