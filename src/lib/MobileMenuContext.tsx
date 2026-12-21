"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface MobileMenuContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const MobileMenuContext = createContext<MobileMenuContextValue>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export function useMobileMenu() {
  return useContext(MobileMenuContext);
}

export function MobileMenuProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return <MobileMenuContext.Provider value={value}>{children}</MobileMenuContext.Provider>;
}
