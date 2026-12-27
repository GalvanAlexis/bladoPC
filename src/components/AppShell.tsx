"use client";

import React from 'react';
import { AppProvider } from '@/lib/AppContext';
import { MobileMenuProvider } from '@/lib/MobileMenuContext';

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <MobileMenuProvider>{children}</MobileMenuProvider>
    </AppProvider>
  );
}
