import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import PageCTA from '@/components/PageCTA';
import { PROCESS_STEPS } from '@/data/process-data';
import { buildPageMetadata } from '@/lib/seo';
import { WHATSAPP_NUMBER } from '@/lib/constants';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cómo trabajo',
  description:
    'Cuatro pasos claros para pasar de las dudas a decisiones medibles: charla inicial, diagnóstico con línea base, implementación por partes y medición con ajuste. Sin proyectos eternos.',
  path: '/como-trabajo',
});

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola Blado, quiero coordinar una charla inicial para contarte el problema de mi negocio.'
)}`;

const NEEDS = [
  'Los datos reales que ya usás, aunque estén desordenados: planillas, sistema del comercio, tickets, cuaderno o mensajes.',
  'Una persona que conozca cómo trabaja el negocio día a día.',
  'Una charla inicial de 30 minutos para entender qué te cuesta hoy y qué decisión querés tomar con más claridad.',
];

const NOT_NEEDED = [
  'Saber de tecnología o manejar herramientas de datos.',
  'Comprar un software nuevo antes de revisar lo que ya tenés.',
  'Tener todo ordenado desde el primer día.',
];

export default function ComoTrabajoPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Método de trabajo"
        title="Cómo trabajo, paso a paso"
        description="Cuatro pasos para pasar de las dudas a decisiones medibles, sin proyectos eternos ni promesas infladas. Primero entendemos tu negocio; después construimos la solución más simple que sirva."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full sm:w-auto"
          >
            Coordinar charla inicial
          </a>
          <a href="#pasos" className="btn-secondary w-full sm:w-auto">
            Ver los cuatro pasos
          </a>
        </div>
      </PageHero>

      <section
        id="pasos"
        aria-labelledby="pasos-heading"
        className="notebook-grid section-padding border-t border-[var(--border)]"
      >
        <div className="section-container">
          <h2
            id="pasos-heading"
            className="text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            El camino de tu caso
          </h2>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
            Cada paso deja algo concreto: una idea clara, una línea base acordada, avances
            que podés revisar y una guía para que el equipo lo use sin depender de Blado.
          </p>

          <ol className="mt-8 grid list-none gap-5 p-0 sm:grid-cols-2">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.num}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <span className="font-mono-tabular text-sm font-bold text-[var(--accent-warm)]">
                  Paso {step.num}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--foreground)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
                  {step.desc}
                </p>
                <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="necesita-heading"
        className="section-padding border-t border-[var(--border)]"
      >
        <div className="section-container grid gap-8 lg:grid-cols-2">
          <div>
            <h2
              id="necesita-heading"
              className="text-[clamp(1.4rem,3.4vw,2rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
            >
              Qué necesito de tu negocio
            </h2>
            <ul className="mt-5 space-y-3">
              {NEEDS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base leading-relaxed text-[var(--foreground-2)]"
                >
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6">
            <h2 className="text-[clamp(1.25rem,3vw,1.6rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]">
              Qué no hace falta
            </h2>
            <ul className="mt-5 space-y-3">
              {NOT_NEEDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base leading-relaxed text-[var(--foreground-2)]"
                >
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-warm)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PageCTA
        id="como-trabajo-cta"
        title="¿Arrancamos por la charla inicial?"
        description="Me contás qué te preocupa de tu negocio, sin tecnicismos. Vemos si puedo ayudarte y cuál sería el primer paso."
        actions={[
          { label: 'Escribir por WhatsApp', href: WHATSAPP_HREF, variant: 'whatsapp', external: true },
          { label: 'Ver problemas frecuentes', href: '/problemas', variant: 'secondary' },
        ]}
      />
    </PageShell>
  );
}
