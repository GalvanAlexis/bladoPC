import React from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import WhatsAppStickyCTA from '@/components/WhatsAppStickyCTA';
import HeroSection from '@/components/home/HeroSection';
import ProblemsSection from '@/components/home/ProblemsSection';
import HomeTeasers from '@/components/home/HomeTeasers';
import PageCTA from '@/components/PageCTA';
import RevealObserver from '@/components/home/RevealObserver';
import SiteFooter from '@/components/SiteFooter';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola Blado, te cuento el problema de mi negocio: quiero ordenar mis datos y decidir con evidencia.'
)}`;

export default function HomeLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-1/2 -translate-x-1/2 -top-[100%] focus:top-0 z-[9999] px-6 py-3 bg-[var(--accent)] text-[var(--accent-fg)] font-semibold text-sm rounded-b-lg no-underline transition-[top] duration-200"
      >
        Saltar al contenido principal
      </a>

      <RevealObserver />
      <Navbar />
      <Sidebar />

      <main
        id="main-content"
        tabIndex={-1}
        role="main"
        style={{
          paddingTop: '64px',
          paddingBottom: 'calc(84px + env(safe-area-inset-bottom, 0px))',
        }}
      >
        <HeroSection />
        <ProblemsSection />
        <HomeTeasers />
        <PageCTA
          id="contacto"
          compact
          title="¿Hablamos de tu caso?"
          description="Contame qué te cuesta hoy en tu negocio, sin tecnicismos. Vemos si puedo ayudarte y cuál sería el primer paso posible."
          actions={[
            {
              label: 'Contame tu caso por WhatsApp',
              href: WHATSAPP_HREF,
              variant: 'whatsapp',
              external: true,
            },
            {
              label: 'Ir a contacto',
              href: '/contacto',
              variant: 'secondary',
            },
          ]}
        />

        <SiteFooter />
      </main>

      <WhatsAppStickyCTA />
    </>
  );
}
