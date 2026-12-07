import React from 'react';
import Link from 'next/link';

const CAPABILITIES = [
  {
    id: 'analitica',
    code: 'A·01',
    title: 'Analítica y tableros',
    problem:
      'Tenés los datos, pero repartidos entre planillas, el sistema del comercio y la memoria. Armo un tablero simple para ver ventas, costos y márgenes en una sola pantalla.',
    resolves: [
      'Saber qué producto deja ganancia real y cuál solo mueve volumen',
      'Ver la evolución del mes sin abrir diez archivos distintos',
      'Leer los números clave desde el celular',
    ],
    tools: ['SQL', 'Python', 'Pandas', 'Power BI', 'Looker Studio'],
  },
  {
    id: 'ciencia-datos',
    code: 'A·02',
    title: 'Ciencia de Datos e IA',
    problem:
      'Comprar de más o quedarte sin stock cuesta plata. Con proyecciones y modelos sencillos podés anticipar demanda y detectar patrones que a ojo no se ven.',
    resolves: [
      'Proyectar cuánto vas a vender en las próximas semanas',
      'Detectar qué clientes o productos se comportan distinto',
      'Automatizar tareas repetitivas con IA, sin humo',
    ],
    tools: ['Python', 'scikit-learn', 'Pandas', 'APIs de IA'],
  },
  {
    id: 'sistemas',
    code: 'A·03',
    title: 'Sistemas web y automatización',
    problem:
      'Si tu equipo carga los mismos datos tres veces o arma reportes a mano, hay horas que se pierden cada semana. Construyo la herramienta o automatización que lo resuelve.',
    resolves: [
      'Reportes que se generan solos y llegan cuando los necesitás',
      'Formularios y paneles internos adaptados a cómo trabajás',
      'Integraciones entre las herramientas que ya usás',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Node.js'],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-padding section-lazy bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[60ch]">
            <h2
              id="skills-heading"
              className="reveal text-[clamp(1.7rem,4vw,2.65rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
            >
              Qué puedo resolver con lo que sé
            </h2>
            <p className="reveal mt-3 text-base leading-relaxed text-[var(--foreground-2)]">
              Sin porcentajes inventados: estas son las tres áreas en las que trabajo y
              el problema concreto que resuelve cada una en un negocio.
            </p>
          </div>

          <Link
            href="/servicios"
            className="reveal inline-flex items-center text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)] shrink-0"
            style={{ minHeight: '44px' }}
          >
            Ver catálogo completo de soluciones
          </Link>
        </div>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {CAPABILITIES.map((capability) => (
            <article
              key={capability.id}
              className="reveal grid gap-5 py-7 sm:py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="font-mono-tabular text-xs font-semibold tracking-[0.1em] text-[var(--accent-warm)]">
                  {capability.code}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-[var(--foreground)]">
                  {capability.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--foreground-2)]">
                  {capability.problem}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[var(--muted)]">
                  {capability.resolves.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3">
                <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Herramientas
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {capability.tools.map((tool) => (
                    <span key={tool} className="tech-badge font-mono-tabular">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
