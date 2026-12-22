import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import PageCTA from '@/components/PageCTA';
import CaseFinder from '@/components/home/CaseFinder';
import { buildPageMetadata } from '@/lib/seo';
import { WHATSAPP_NUMBER } from '@/lib/constants';

export const metadata: Metadata = buildPageMetadata({
  title: 'Problemas frecuentes — Contame tu caso',
  description:
    'Elegí tu tipo de negocio o contá tu caso en pocas palabras y mirá cómo se resuelve con datos, automatización o IA aplicada. Soluciones concretas para emprendedores, comercios y PyMEs.',
  path: '/problemas',
});

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola Blado, te cuento mi caso: no encontré mi problema en el buscador y quiero ver cómo se puede resolver.'
)}`;

export default function ProblemasPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Problemas frecuentes"
        title="Empezá por lo que te pasa hoy"
        description="Buscá tu problema o elegí tu tipo de negocio. Te muestro cómo se puede resolver con datos, automatización o IA aplicada, sin fórmulas mágicas ni promesas infladas."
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
        aria-label="Buscador de casos"
        className="notebook-grid section-padding border-t border-[var(--border)]"
      >
        <div className="section-container">
          <CaseFinder />
        </div>
      </section>

      <PageCTA
        id="problemas-cta"
        title="¿Tu caso no aparece en la lista?"
        description="Los problemas de un negocio rara vez vienen solos. Contame qué te cuesta hoy —ventas, stock, caja, horas perdidas o clientes— y vemos cuál es el primer paso posible."
        actions={[
          { label: 'Contame tu caso por WhatsApp', href: WHATSAPP_HREF, variant: 'whatsapp', external: true },
          { label: 'Ir a contacto', href: '/contacto', variant: 'secondary' },
        ]}
      />
    </PageShell>
  );
}
