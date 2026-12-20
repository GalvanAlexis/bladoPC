import React from 'react';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppStickyCTA from '@/components/WhatsAppStickyCTA';
import RevealObserver from '@/components/home/RevealObserver';

interface PageShellProps {
  children: React.ReactNode;
  showStickyCta?: boolean;
}

export default function PageShell({ children, showStickyCta = true }: PageShellProps) {
  return (
    <AppShell>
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
        {children}
        <SiteFooter />
      </main>

      {showStickyCta && <WhatsAppStickyCTA />}
    </AppShell>
  );
}
