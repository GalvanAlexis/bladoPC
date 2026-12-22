import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import PageHero from '@/components/PageHero';
import PageCTA from '@/components/PageCTA';
import FAQSection from '@/components/home/FAQSection';
import { buildPageMetadata } from '@/lib/seo';
import { WHATSAPP_NUMBER } from '@/lib/constants';

export const metadata: Metadata = buildPageMetadata({
  title: 'Preguntas frecuentes',
  description:
    'Dudas habituales antes de ordenar los datos de tu negocio o PyME: qué necesitás para empezar, cuánto tarda, cómo se mide el resultado, si trabajás fuera de Chascomús y qué no hacés.',
  path: '/preguntas-frecuentes',
});

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola Blado, tengo una duda que no vi en las preguntas frecuentes y quiero consultarte.'
)}`;

export default function PreguntasFrecuentesPage() {
  return (
    <PageShell>
      <PageHero
        kicker="Preguntas frecuentes"
        title="Dudas habituales, respuestas directas"
        description="Antes de ordenar los datos de tu negocio o PyME suelen aparecer las mismas preguntas. Están todas acá; si falta la tuya, escribime."
      />

      <FAQSection showHeading={false} />

      <PageCTA
        id="faq-cta"
        title="¿Te quedó otra duda?"
        description="Escribime y la respondo sin vueltas técnicas. Si tu caso necesita otra mirada, te lo digo con claridad."
        actions={[
          { label: 'Preguntar por WhatsApp', href: WHATSAPP_HREF, variant: 'whatsapp', external: true },
          { label: 'Ir a contacto', href: '/contacto', variant: 'secondary' },
        ]}
      />
    </PageShell>
  );
}
