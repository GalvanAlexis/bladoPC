import React from 'react';
import Link from 'next/link';
import HeroHeadlineRotator from '@/components/home/HeroHeadlineRotator';

export default function HeroSection() {
  return (
    <section id="hero" className="notebook-grid relative overflow-hidden">
      <div className="section-container py-12 sm:py-16 lg:py-20">
        <div className="hero-stagger max-w-[68ch]">
            <p className="font-mono-tabular text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Ciencia de Datos · IA aplicada · Chascomús y remoto
            </p>

            <HeroHeadlineRotator />

            <p className="mt-4 max-w-[54ch] text-[clamp(1.1rem,2.4vw,1.3rem)] font-semibold leading-snug text-[var(--foreground)]">
              Técnico Superior en Ciencia de Datos e IA
            </p>

            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--foreground-2)]">
              Ayudo a PyMEs, comercios y emprendedores a ordenar sus datos, automatizar
              tareas repetitivas y usar IA con orden. Atiendo presencialmente en
              Chascomús y de forma remota en toda Argentina y Sudamérica hispana.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/servicios" className="btn-primary w-full sm:w-auto">
                Ver soluciones
              </Link>
            </div>
        </div>
      </div>
    </section>
  );
}
