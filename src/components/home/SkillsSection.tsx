import React from 'react';

const CAPABILITIES = [
  {
    id: 'analitica',
    title: 'Analítica y tableros',
    problem:
      'Tenés los datos, pero repartidos entre planillas, el sistema del comercio y la memoria. Te armo un tablero simple para ver ventas, costos y márgenes en una sola pantalla.',
    resolves: [
      'Saber qué producto deja ganancia real y cuál solo mueve volumen',
      'Ver la evolución del mes sin abrir diez archivos distintos',
      'Leer los números clave desde el celular',
    ],
    tools: ['SQL', 'Python', 'Pandas', 'Power BI', 'Looker Studio'],
  },
  {
    id: 'ciencia-datos',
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
    title: 'Sistemas web y automatización',
    problem:
      'Si tu equipo carga los mismos datos tres veces o arma reportes a mano, hay horas que se pierden cada semana. Construyo la herramienta o la automatización que lo resuelve.',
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
    <section id="skills" aria-labelledby="skills-heading" className="section-padding section-lazy bg-surface">
      <div className="section-container">
        <div className="section-divider reveal" />
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
          Capacidades aplicadas
        </p>
        <h2
          id="skills-heading"
          className="reveal mt-3 text-[clamp(1.6rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-foreground"
        >
          Qué puedo resolver con lo que sé
        </h2>
        <p className="reveal mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
          Sin porcentajes inventados: estas son las tres áreas en las que trabajo y el
          problema concreto que resuelve cada una en un negocio.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {CAPABILITIES.map((capability) => (
            <article key={capability.id} className="skill-card reveal flex flex-col">
              <h3 className="text-lg font-semibold leading-snug text-foreground">
                {capability.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-2)]">
                {capability.problem}
              </p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                {capability.resolves.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {capability.tools.map((tool) => (
                  <span key={tool} className="tech-badge">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
