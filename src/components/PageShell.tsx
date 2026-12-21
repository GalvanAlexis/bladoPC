import React from 'react';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppStickyCTA from '@/components/WhatsAppStickyCTA';
import RevealObserver from '@/components/home/RevealObserver';
import SkipLink from '@/components/SkipLink';

interface PageShellProps {
  children: React.ReactNode;
  showStickyCta?: boolean;
}

export default function PageShell({ children, showStickyCta = true }: PageShellProps) {
  return (
    <AppShell>
      <SkipLink />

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
