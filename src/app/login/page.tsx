'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import SiteFooter from '@/components/SiteFooter';
import SkipLink from '@/components/SkipLink';
import { createClient } from '@/lib/supabase/client';
import { translateAuthError } from '@/lib/auth-errors';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(translateAuthError(authError.message));
        setLoading(false);
      } else {
        router.push('/mi-panel');
        router.refresh();
      }
    } catch {
      setError('No pudimos iniciar sesión. Verificá tu conexión e intentá nuevamente.');
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <SkipLink />
      <Navbar />
      <Sidebar />
      <main
        id="main-content"
        tabIndex={-1}
        role="main"
        className="notebook-grid flex min-h-screen flex-col"
        style={{ paddingTop: '64px' }}
      >
        <div className="flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--muted)] no-underline transition-colors hover:text-[var(--foreground)]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Volver al inicio
            </Link>

            <p className="mt-2 font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)] m-0">
              Acceso de clientes
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
              Iniciar sesión
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Ingresá con tu cuenta para ver tu panel personal.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-semibold text-[var(--foreground-2)] mb-1.5"
              >
                Correo electrónico
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="next"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'login-error' : undefined}
                className="w-full min-h-[48px] px-4 py-2.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-base text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors"
                placeholder="tu@correo.com"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-[var(--foreground-2)] mb-1.5"
              >
                Contraseña
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                enterKeyHint="done"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'login-error' : undefined}
                className="w-full min-h-[48px] px-4 py-2.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-base text-[var(--foreground)] placeholder:text-[var(--muted)] transition-colors"
                placeholder="••••••••"
              />
            </div>

            {error ? (
              <div
                id="login-error"
                role="alert"
                className="p-3 rounded-lg border border-[var(--badge-compleja-border)] bg-[var(--badge-compleja-bg)] text-[var(--badge-compleja-text)] text-sm"
              >
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] py-2.5 px-4 bg-[var(--accent)] text-[var(--accent-fg)] font-semibold text-base rounded-lg hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer mt-2"
            >
              {loading ? 'Iniciando...' : 'Iniciar sesión'}
            </button>
          </form>
          </div>
        </div>
        <SiteFooter />
      </main>
    </AppShell>
  );
}
