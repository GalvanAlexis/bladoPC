import React from 'react';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const WHATSAPP_MESSAGE =
  'Hola Alexis, quiero mejorar las decisiones de mi negocio con datos e IA.';

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const BENEFITS = [
  {
    id: 'numeros',
    title: 'Orden y claridad en tus números',
    desc: 'Vas a ver qué se vende más, qué deja ganancia real y dónde se pierde plata, sin pelear con planillas sueltas.',
    bullets: [
      'Ventas, costos y márgenes en un solo lugar',
      'Tableros simples de leer en el celular',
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
      'Proyección de demanda y stock',
      'Detección de patrones en tus ventas',
      'IA aplicada a decisiones concretas',
    ],
  },
];

const STEPS = [
  {
    title: 'Charlamos por WhatsApp',
    desc: 'Me contás qué te preocupa de tu negocio y qué querés mejorar primero.',
  },
  {
    title: 'Analizamos tus datos actuales',
    desc: 'Revisamos planillas, sistemas o registros y detectamos qué información hace falta.',
  },
  {
    title: 'Implementamos la mejora medida',
    desc: 'Armamos el tablero o la automatización y medimos el resultado con números.',
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="section-padding section-lazy bg-surface">
      <div className="section-container">
        <div className="section-divider reveal" />
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
          Qué mejora en tu negocio
        </p>
        <h2 className="reveal mt-3 text-[clamp(1.6rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-foreground">
          Menos planillas sueltas. Más decisiones claras.
        </h2>
        <p className="reveal mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
          Tres mejoras concretas para un comercio o una PyME, sin sistemas caros ni
          información escondida detrás de menús.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {BENEFITS.map((benefit, index) => (
            <article key={benefit.id} className="skill-card reveal flex flex-col">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
                {benefit.desc}
              </p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                {benefit.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="reveal mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground">
            Cómo trabajamos en 3 pasos simples
          </h3>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                  Paso {index + 1}
                </p>
                <h4 className="mt-2 text-base font-semibold text-foreground">
                  {step.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp reveal mt-8 w-full sm:w-auto"
        >
          Contame tu problema por WhatsApp
        </a>
      </div>
    </section>
  );
}
