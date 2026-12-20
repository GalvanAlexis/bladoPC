import React from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import WhatsAppStickyCTA from '@/components/WhatsAppStickyCTA';
import HeroSection from '@/components/home/HeroSection';
import ProblemsSection from '@/components/home/ProblemsSection';
import ServicesSection from '@/components/home/ServicesSection';
import ProcessSection from '@/components/home/ProcessSection';
import AboutSection from '@/components/home/AboutSection';
import FAQSection from '@/components/home/FAQSection';
import ContactSection from '@/components/home/ContactSection';
import RevealObserver from '@/components/home/RevealObserver';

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
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />

        <footer
          style={{
            borderTop: '1px solid var(--border)',
            padding: '20px',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontSize: '14px',
              color: 'var(--muted)',
              margin: 0,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0 8px',
            }}
          >
            <span>
              &copy; {new Date().getFullYear()} BladoPC &middot; Alexis Galván
            </span>
            <a
              href="https://github.com/GalvanAlexis/bladoPC"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--accent)',
                textDecoration: 'underline',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '44px',
                minWidth: '44px',
                padding: '0 8px',
              }}
            >
              GitHub
            </a>
          </p>
        </footer>
      </main>

      <WhatsAppStickyCTA />
    </>
  );
}
