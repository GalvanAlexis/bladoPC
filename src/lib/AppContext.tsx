"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';

interface AppContextValue {
  animationsEnabled: boolean;
  setAnimationsEnabled: (v: boolean) => void;
  theme: Theme;
  toggleTheme: () => void;
}

export const AppContext = createContext<AppContextValue>({
  animationsEnabled: true,
  setAnimationsEnabled: () => {},
  theme: 'light',
  toggleTheme: () => {},
});

export function useAppContext() {
  return useContext(AppContext);
}

const THEME_EVENT = 'blado-theme-change';

function getStoredTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = localStorage.getItem('blado-theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {}
  return 'light';
}

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    getStoredTheme,
    () => 'light'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('blado-dark', theme === 'dark');
    document.documentElement.classList.toggle('blado-light', theme === 'light');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: Theme = getStoredTheme() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('blado-theme', next);
    } catch {}
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return (
    <AppContext.Provider value={{ animationsEnabled, setAnimationsEnabled, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}
