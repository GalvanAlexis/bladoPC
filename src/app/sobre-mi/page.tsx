import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import AboutSection from '@/components/home/AboutSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sobre mí — Blado',
  description:
    'Blado, Técnico Superior en Ciencia de Datos e IA (ISFDyT N.º 57, Chascomús) y desarrollador full-stack. Trabajo con datos, no con suposiciones, para que PyMEs y emprendedores decidan con evidencia.',
  path: '/sobre-mi',
});

export default function SobreMiPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Sobre mí"
        title="Datos con propósito para negocios reales"
        description="Soy Blado, Técnico Superior en Ciencia de Datos e IA y desarrollador full-stack. Ayudo a emprendedores, comercios y PyMEs de habla hispana a ordenar su información, automatizar tareas repetitivas y decidir con evidencia."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/tecnologias" className="btn-primary w-full sm:w-auto">
            Ver stack técnico completo
          </Link>
          <Link href="/contacto" className="btn-secondary w-full sm:w-auto">
            Hablemos de tu negocio
          </Link>
        </div>
      </PageHero>

      <AboutSection />
    </PageShell>
  );
}
