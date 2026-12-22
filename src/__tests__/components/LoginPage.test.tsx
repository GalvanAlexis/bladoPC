import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '@/app/login/page';
import { metadata as loginMetadata } from '@/app/login/layout';
import { translateAuthError } from '@/lib/auth-errors';

const mockPush = jest.fn();
const mockRefresh = jest.fn();
const mockSignIn = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    refresh: mockRefresh,
  }),
  usePathname: () => '/login',
}));

jest.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: {
      signInWithPassword: mockSignIn,
    },
  }),
}));

const originalFetch = globalThis.fetch;

beforeEach(() => {
  mockPush.mockClear();
  mockRefresh.mockClear();
  mockSignIn.mockReset();
  mockSignIn.mockResolvedValue({ error: null });
  globalThis.fetch = jest.fn(() =>
    Promise.resolve({ ok: true } as Response)
  ) as typeof fetch;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('LoginPage (ISS-223 / ISS-232)', () => {
  it('define metadata propia, sin indexar, con canonical /login', () => {
    expect(loginMetadata.title).toBe('Iniciar sesión');
    expect(loginMetadata.alternates?.canonical).toBe('/login');
    expect(loginMetadata.robots).toEqual({ index: false, follow: false });
  });

  it('renderiza skip link, landmark main, enlace al inicio, footer y campos con label', () => {
    render(<LoginPage />);

    expect(
      screen.getByRole('link', { name: /saltar al contenido principal/i })
    ).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('heading', { level: 1, name: 'Iniciar sesión' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver al inicio/i })).toHaveAttribute('href', '/');
    expect(
      within(screen.getByRole('contentinfo')).getByText(/BladoPC · Blado/)
    ).toBeInTheDocument();

    const emailInput = screen.getByLabelText('Correo electrónico');
    const passwordInput = screen.getByLabelText('Contraseña');
    expect(emailInput).toHaveAttribute('autocomplete', 'email');
    expect(passwordInput).toHaveAttribute('autocomplete', 'current-password');
  });

  it('redirige a /mi-panel tras autenticar y traduce el error de Supabase a español', async () => {
    mockSignIn.mockResolvedValueOnce({
      error: { message: 'Invalid login credentials' },
    });
    render(<LoginPage />);

    const form = within(screen.getByRole('main'));

    await userEvent.type(form.getByLabelText('Correo electrónico'), 'dueno@pyme.com');
    await userEvent.type(form.getByLabelText('Contraseña'), 'secreto123');
    await userEvent.click(form.getByRole('button', { name: 'Iniciar sesión' }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/correo o contraseña incorrectos/i);
    expect(alert).not.toHaveTextContent(/invalid login credentials/i);
    expect(form.getByLabelText('Correo electrónico')).toHaveAttribute('aria-invalid', 'true');
    expect(form.getByLabelText('Correo electrónico')).toHaveAttribute(
      'aria-describedby',
      'login-error'
    );
    expect(mockPush).not.toHaveBeenCalled();

    mockSignIn.mockResolvedValueOnce({ error: null });
    await userEvent.click(form.getByRole('button', { name: 'Iniciar sesión' }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/mi-panel');
      expect(mockRefresh).toHaveBeenCalledTimes(1);
    });
  });
});

describe('translateAuthError (ISS-232)', () => {
  it.each([
    ['Invalid login credentials', /correo o contraseña incorrectos/i],
    ['Email not confirmed', /todavía no está confirmado/i],
    ['Too many requests', /demasiados intentos/i],
    ['Failed to fetch', /no pudimos conectar/i],
    ['Error desconocido del proveedor', /no pudimos iniciar sesión/i],
  ])('traduce %s sin exponer el mensaje original en inglés', (raw, expected) => {
    const translated = translateAuthError(raw);
    expect(translated).toMatch(expected);
    expect(translated).not.toBe(raw);
  });

  it('devuelve mensaje genérico en español cuando no hay mensaje', () => {
    expect(translateAuthError(undefined)).toMatch(/no pudimos iniciar sesión/i);
    expect(translateAuthError('')).toMatch(/no pudimos iniciar sesión/i);
  });
});
