import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import MiPanelEmptyState from '@/components/mi-panel/MiPanelEmptyState';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Mi panel',
  description: 'Panel personal en construcción para clientes de BladoPC.',
  robots: { index: false, follow: false },
};

export default async function MiPanelPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const rawFullName = user.user_metadata?.full_name;
  const rawName = user.user_metadata?.name;
  const userName =
    typeof rawFullName === 'string' && rawFullName.trim()
      ? rawFullName.trim()
      : typeof rawName === 'string' && rawName.trim()
        ? rawName.trim()
        : null;

  return (
    <AppShell>
      <Navbar />
      <Sidebar />
      <main
        id="main-content"
        tabIndex={-1}
        role="main"
        className="notebook-grid min-h-screen"
        style={{
          paddingTop: '64px',
          paddingBottom: 'calc(48px + env(safe-area-inset-bottom, 0px))',
        }}
      >
        <MiPanelEmptyState userEmail={user.email ?? null} userName={userName} />
      </main>
    </AppShell>
  );
}
