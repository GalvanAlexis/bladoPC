import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import HomeLayout from '@/components/home/HomeLayout';

export const metadata: Metadata = {
  title: 'BladoPC | Ciencia de Datos e IA para PyMEs',
  description:
    'BladoPC - Alexis Galván. Análisis de datos, tableros de control y automatizaciones con IA para PyMEs y comercios de Chascomús y toda Argentina.',
  openGraph: {
    title: 'BladoPC | Ciencia de Datos e IA para PyMEs',
    description:
      'Decisiones basadas en datos reales, tableros simples y automatizaciones con IA para PyMEs en Chascomús y toda Argentina.',
    url: 'https://bladopc.vercel.app',
  },
  twitter: {
    title: 'BladoPC | Ciencia de Datos e IA para PyMEs',
    description:
      'Decisiones basadas en datos reales, tableros simples y automatizaciones con IA para PyMEs en Chascomús y toda Argentina.',
  },
};

export default function Home() {
  return (
    <AppShell>
      <HomeLayout />
    </AppShell>
  );
}
