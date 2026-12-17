import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import HomeLayout from '@/components/home/HomeLayout';

export const metadata: Metadata = {
  title: {
    absolute: 'BladoPC | Problemas reales de tu PyME, resueltos con datos e IA',
  },
  description:
    'Alexis Galván, Técnico Superior en Ciencia de Datos e IA. Ordenamos los datos de tu negocio, armamos tableros claros, automatizamos tareas y aplicamos IA con criterio en Chascomús, Argentina y Sudamérica hispana.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'BladoPC | Problemas reales de tu PyME, resueltos con datos e IA',
    description:
      'Problemas reales de tu PyME, resueltos con datos e IA: diagnóstico, tableros de rentabilidad, demanda, automatizaciones y sistemas simples.',
    url: 'https://bladopc.vercel.app',
  },
  twitter: {
    title: 'BladoPC | Problemas reales de tu PyME, resueltos con datos e IA',
    description:
      'Alexis Galván, Técnico Superior en Ciencia de Datos e IA. Soluciones con evidencia para PyMEs en Chascomús, Argentina y Sudamérica hispana.',
  },
};

export default function Home() {
  return (
    <AppShell>
      <HomeLayout />
    </AppShell>
  );
}
