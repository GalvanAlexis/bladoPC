import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import ContactSection from '@/components/home/ContactSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contacto',
  description:
    'Hablá con Blado por WhatsApp o correo. Contame qué te cuesta hoy de tu negocio —ventas, stock, caja o horas perdidas— y vemos cómo resolverlo con datos e IA aplicada.',
  path: '/contacto',
});

export default function ContactoPage() {
  return (
    <PageShell showStickyCta={false}>
      <PageHero
        kicker="Contacto"
        title="Contame qué te pasa en tu negocio"
        description="Un mensaje corto alcanza. Atiendo presencialmente en Chascomús y de forma remota en toda Argentina y Sudamérica hispana, sin compromiso."
      />

      <ContactSection />
    </PageShell>
  );
}
