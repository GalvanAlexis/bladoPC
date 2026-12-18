import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import WhatsAppStickyCTA from '@/components/WhatsAppStickyCTA';
import HeroSection from '@/components/home/HeroSection';
import ContactSection from '@/components/home/ContactSection';
import FAQSection from '@/components/home/FAQSection';
import RevealObserver from '@/components/home/RevealObserver';

const ProblemsSection = dynamic(() => import('@/components/home/ProblemsSection'));
const ServicesSection = dynamic(() => import('@/components/home/ServicesSection'));
const ProcessSection = dynamic(() => import('@/components/home/ProcessSection'));
const AboutSection = dynamic(() => import('@/components/home/AboutSection'));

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

        <Suspense fallback={<div style={{ minHeight: '420px' }} />}>
          <ProblemsSection />
        </Suspense>

        <Suspense fallback={<div style={{ minHeight: '480px' }} />}>
          <ServicesSection />
        </Suspense>

        <Suspense fallback={<div style={{ minHeight: '320px' }} />}>
          <ProcessSection />
        </Suspense>

        <Suspense fallback={<div style={{ minHeight: '420px' }} />}>
          <AboutSection />
        </Suspense>

        <FAQSection />
        <ContactSection />

        <footer
          style={{
            borderTop: '1px solid var(--border)',
            padding: '28px 20px',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: '14px', color: 'var(--muted)', margin: 0 }}>
            &copy; {new Date().getFullYear()} BladoPC &middot; Alexis Galván &middot;{' '}
            <a
              href="https://github.com/GalvanAlexis/bladoPC"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent)', textDecoration: 'underline' }}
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
