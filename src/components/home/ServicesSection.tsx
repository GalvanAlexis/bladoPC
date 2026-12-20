import React from 'react';
import Link from 'next/link';

interface Solution {
  code: string;
  title: string;
  problem: string;
  solution: string;
  deliverable: string;
  measure: string;
  href: string;
}

const SOLUTIONS: Solution[] = [
  {
    code: 'S1',
    title: 'Diagnóstico de datos del negocio',
    problem: 'Sé que los datos sirven, pero no sé por dónde empezar ni qué tengo.',
    solution:
      'Relevamos qué datos existen (planillas, sistema de facturación, WhatsApp, redes, stock), revisamos su calidad y priorizamos los casos de uso con una hoja de ruta corta.',
    deliverable:
      'Informe de diagnóstico de 2 a 4 páginas, matriz de oportunidades y propuesta de un primer piloto acotado.',
    measure:
      'Cantidad de fuentes relevadas, problemas de calidad documentados y decisiones tomadas a partir del informe.',
    href: '/servicios/diagnostico-datos',
  },
  {
    code: 'S2',
    title: 'Tablero de rentabilidad y ventas',
    problem: 'No sé cuánto gano de verdad ni qué producto deja plata.',
    solution:
      'Ordenamos ventas, costos y gastos en una base confiable y armamos un tablero simple para ver evolución, ranking de productos, márgenes y canales.',
    deliverable:
      'Base ordenada, tablero para celular y escritorio e informe con las decisiones concretas que habilita.',
    measure:
      'Línea base acordada antes de empezar: horas de cierre y productos analizados. Después se compara contra decisiones efectivamente tomadas. Solo se publica una mejora si sale de datos reales del negocio.',
    href: '/servicios/dashboard',
  },
  {
    code: 'S3',
    title: 'Proyección de demanda y reposición de stock',
    problem: 'Compro de más o me quedo sin stock.',
    solution:
      'Analizamos el historial de ventas para estimar demanda, detectar estacionalidad y calcular puntos de reposición y alertas de quiebre o sobre-stock.',
    deliverable:
      'Modelo simple de pronóstico, planilla o tablero de reposición y reglas de alerta.',
    measure:
      'Error del pronóstico contra las ventas reales, en unidades y en pesos, comparado con el método actual. Evolución de quiebres y sobrantes después de un período acordado.',
    href: '/servicios/prediccion',
  },
  {
    code: 'S4',
    title: 'Automatización de tareas repetitivas',
    problem: 'Cargo los mismos datos en tres lugares y pierdo horas.',
    solution:
      'Detectamos la tarea más pesada (carga de pedidos, reportes, seguimiento de clientes, respuestas repetitivas o clasificación de mensajes) y armamos un flujo que la hace sola, con revisión humana donde corresponde. La IA entra solo cuando aporta.',
    deliverable:
      'Flujo automatizado funcionando, instructivo de uso y monitoreo básico de errores.',
    measure:
      'Horas semanales antes y después, tareas automatizadas y errores evitados, medidos contra la línea base acordada antes de implementar.',
    href: '/servicios/automations',
  },
  {
    code: 'S5',
    title: 'Clientes y seguimiento ordenado',
    problem:
      'No sé quién me compra, quién dejó de comprar ni a quién tengo que llamar.',
    solution:
      'Consolidamos clientes y ventas, calculamos frecuencia, ticket y recompra, segmentamos de forma simple y automatizamos recordatorios o seguimientos.',
    deliverable:
      'Base de clientes unificada, tablero de clientes y flujo de seguimiento.',
    measure:
      'Clientes inactivos identificados, contactos recuperados y cambios en la frecuencia de recompra contra la línea base, luego de 60 a 90 días.',
    href: '/servicios/seguimiento-clientes',
  },
  {
    code: 'S6',
    title: 'Diagnóstico y orden de IA en la PyME',
    problem:
      'Cada uno usa la IA como quiere y no sé si sirve ni si los datos están protegidos.',
    solution:
      'Relevamos qué herramientas de IA ya se usan, revisamos riesgos (datos sensibles, errores), definimos pautas mínimas de uso y priorizamos casos de uso con un piloto medible.',
    deliverable:
      'Informe de diagnóstico de IA, política mínima de uso de una página y piloto implementado.',
    measure:
      'Impacto del piloto contra la línea base, adopción de las pautas por el equipo y tiempo ahorrado en tareas concretas.',
    href: '/servicios/diagnostico-ia',
  },
  {
    code: 'S7',
    title: 'Sistemas web simples',
    problem:
      'Tengo los datos en un lado y el negocio en otro; necesito una herramienta propia que funcione todos los días.',
    solution:
      'Cuando el tablero o la automatización necesitan una interfaz, construimos una landing, una aplicación web instalable, una tienda o un panel interno conectado a los datos reales del negocio.',
    deliverable:
      'Aplicación web o sitio con panel de métricas conectado a los datos reales.',
    measure:
      'Uso real de la herramienta (visitas, consultas o pedidos registrados) con analítica propia, sin porcentajes prometidos de antemano.',
    href: '/servicios/sistemas-web',
  },
  {
    code: 'S8',
    title: 'Capacitación práctica para el equipo',
    problem: 'Compré herramientas pero nadie las usa bien.',
    solution:
      'Talleres cortos de 2 a 4 horas con los datos reales del negocio: planillas ordenadas, lectura de tableros, uso responsable de IA y ejercicios prácticos.',
    deliverable:
      'Taller, guía de una página y ejercicios armados con datos propios.',
    measure:
      'Tareas y herramientas adoptadas por el equipo después del taller, medidas en el uso cotidiano.',
    href: '/servicios/capacitacion',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="notebook-grid section-padding bg-[var(--surface)] border-y border-[var(--border)]"
    >
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[64ch]">
            <span className="reveal font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
              Ocho formas concretas de resolver
            </span>
            <h2
              id="servicios-heading"
              className="reveal mt-2 text-[clamp(1.75rem,4.4vw,2.9rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
            >
              Soluciones por caso
            </h2>
            <p className="reveal mt-4 text-base sm:text-lg leading-relaxed text-[var(--foreground-2)]">
              Cada solución parte de un problema concreto de tu negocio y explica qué se
              entrega y cómo se mide el resultado. Sin porcentajes prometidos de antemano.
            </p>
          </div>

          <Link
            href="/servicios"
            className="reveal inline-flex items-center text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)] shrink-0"
            style={{ minHeight: '44px' }}
          >
            Ver catálogo completo
          </Link>
        </div>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {SOLUTIONS.map((item) => (
            <article
              key={item.code}
              className="reveal grid gap-6 py-8 sm:py-10 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-5">
                <span className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[var(--accent-warm)]">
                  {item.code}
                </span>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-bold leading-snug text-[var(--foreground)]">
                  {item.title}
                </h3>
                <Link
                  href={item.href}
                  aria-label={`Ver servicio: ${item.title}`}
                  className="mt-4 inline-flex items-center text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
                  style={{ minHeight: '44px' }}
                >
                  Ver servicio
                </Link>
              </div>

              <dl className="m-0 grid gap-4 sm:grid-cols-2 md:col-span-7">
                <div>
                  <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                    Problema
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                    {item.problem}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                    Solución
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                    {item.solution}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                    Entregable
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                    {item.deliverable}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                    Cómo se mide
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--foreground-2)]">
                    {item.measure}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
