import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Iniciar sesión',
  description: 'Acceso de clientes al panel personal de BladoPC.',
  alternates: { canonical: '/login' },
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
