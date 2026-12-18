import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import ServiciosCatalogo from '@/components/servicios/ServiciosCatalogo';

export const metadata = {
  title: 'Servicios — Ciencia de Datos e IA para PyMEs',
  description:
    'Soluciones de Ciencia de Datos e IA para ordenar datos, armar tableros, proyectar demanda, automatizar tareas, ordenar clientes y usar IA con criterio. Sistemas web como vehículo. Chascomús y remoto en Argentina y Sudamérica hispana.',
};

export default function ServiciosPage() {
  return (
    <AppShell>
      <Navbar />
      <Sidebar />
      <main id="main-content" tabIndex={-1} role="main">
        <ServiciosCatalogo />
      </main>
    </AppShell>
  );
}
