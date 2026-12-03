import AppShell from '@/components/AppShell';
import ServiciosCatalogo from '@/components/servicios/ServiciosCatalogo';

export const metadata = {
  title: 'Servicios — Ciencia de Datos e IA para PyMEs',
  description:
    'Análisis de datos, tableros de decisión, automatización con IA, modelos predictivos y sistemas web a medida para PyMEs de Chascomús y toda Argentina.',
};

export default function ServiciosPage() {
  return (
    <AppShell>
      <ServiciosCatalogo />
    </AppShell>
  );
}
