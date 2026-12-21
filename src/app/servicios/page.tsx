import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import ServiciosCatalogo from '@/components/servicios/ServiciosCatalogo';

export const metadata: Metadata = {
  title: 'Servicios - Ciencia de Datos e IA para PyMEs',
  description:
    'Soluciones de Ciencia de Datos e IA para ordenar datos, armar tableros, proyectar demanda, automatizar tareas, ordenar clientes y usar IA con criterio. Sistemas web como vehículo. Chascomús y remoto en Argentina y Sudamérica hispana.',
  alternates: { canonical: '/servicios' },
};

export default function ServiciosPage() {
  return (
    <PageShell>
      <ServiciosCatalogo />
    </PageShell>
  );
}
