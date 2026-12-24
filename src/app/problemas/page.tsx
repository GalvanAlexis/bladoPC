import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import PageCTA from '@/components/PageCTA';
import CaseFinder from '@/components/home/CaseFinder';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Problemas frecuentes - Soluciones concretas con datos',
  description:
    'Situaciones frecuentes en emprendimientos, comercios y PyMEs: deslizá entre las tarjetas y tocá tu problema para ver cómo se resuelve con datos, automatización o IA aplicada.',
  path: '/problemas',
});

export default function ProblemasPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Problemas frecuentes"
        title="Empezá por lo que te pasa hoy"
        description="Deslizá entre los problemas más comunes y tocá la tarjeta que se parezca al tuyo. Te muestro cómo se puede resolver con datos, automatización o IA aplicada, sin fórmulas mágicas ni promesas infladas."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/servicios" className="btn-secondary w-full sm:w-auto">
            Ver catálogo completo
          </Link>
          <Link href="/contacto" className="btn-primary w-full sm:w-auto">
            Hablar con Blado
          </Link>
        </div>
      </PageHero>

      <section
        aria-label="Problemas frecuentes en carrusel"
        className="notebook-grid section-padding border-t border-[var(--border)]"
      >
        <div className="section-container">
          <CaseFinder />
        </div>
      </section>

      <PageCTA
        id="problemas-cta"
        title="¿Tu caso no aparece en la lista?"
        description="Los problemas de un negocio rara vez vienen solos. Contame qué te cuesta hoy -ventas, stock, caja, horas perdidas o clientes- y vemos cuál es el primer paso posible."
        actions={[
          { label: 'Ir a contacto', href: '/contacto', variant: 'primary' },
        ]}
      />
    </PageShell>
  );
}
