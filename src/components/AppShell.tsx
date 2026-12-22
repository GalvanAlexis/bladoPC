"use client";

import React, { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { AppProvider } from '@/lib/AppContext';
import { MobileMenuProvider } from '@/lib/MobileMenuContext';
import PrivacyNotice from '@/components/PrivacyNotice';

function getOrCreateSessionId(): string {
  const key = 'blado_visitor_id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

function trackPageView(page: string, title: string | undefined) {
  const sessionId = getOrCreateSessionId();
  fetch('/api/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page, title, sessionId }),
  }).catch(() => {});
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showPrivacyNotice, setShowPrivacyNotice] = useState(false);
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastTrackedPath.current !== pathname) {
      lastTrackedPath.current = pathname;
      trackPageView(pathname, document.title || undefined);
    }
  }, [pathname]);

  useEffect(() => {
    const seen = localStorage.getItem('blado_privacy_seen');
    if (seen) return;

    localStorage.setItem('blado_privacy_seen', '1');
    const showTimer = setTimeout(() => setShowPrivacyNotice(true), 0);
    const hideTimer = setTimeout(() => setShowPrivacyNotice(false), 6000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AppProvider>
      <MobileMenuProvider>
        {children}

        {showPrivacyNotice && (
          <PrivacyNotice onClose={() => setShowPrivacyNotice(false)} />
        )}
      </MobileMenuProvider>
    </AppProvider>
  );
}
