import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '@/app/login/page';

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

describe('LoginPage (ISS-223)', () => {
  it('renderiza landmark main, enlace al inicio y campos asociados con label', () => {
    render(<LoginPage />);

    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('heading', { level: 1, name: 'Iniciar sesión' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver al inicio/i })).toHaveAttribute('href', '/');

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Contraseña');
    expect(emailInput).toHaveAttribute('autocomplete', 'email');
    expect(passwordInput).toHaveAttribute('autocomplete', 'current-password');
  });

  it('redirige a /mi-panel tras autenticar y anuncia errores con role="alert"', async () => {
    mockSignIn.mockResolvedValueOnce({ error: { message: 'Credenciales inválidas' } });
    render(<LoginPage />);

    const form = within(screen.getByRole('main'));

    await userEvent.type(form.getByLabelText('Email'), 'dueno@pyme.com');
    await userEvent.type(form.getByLabelText('Contraseña'), 'secreto123');
    await userEvent.click(form.getByRole('button', { name: 'Iniciar sesión' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Credenciales inválidas');
    expect(mockPush).not.toHaveBeenCalled();

    mockSignIn.mockResolvedValueOnce({ error: null });
    await userEvent.click(form.getByRole('button', { name: 'Iniciar sesión' }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/mi-panel');
      expect(mockRefresh).toHaveBeenCalledTimes(1);
    });
  });
});
