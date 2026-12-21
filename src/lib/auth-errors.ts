const GENERIC_AUTH_ERROR =
  'No pudimos iniciar sesión. Intentá nuevamente en unos instantes.';

const AUTH_ERROR_MESSAGES: Array<{ match: RegExp; message: string }> = [
  {
    match: /invalid login credentials/i,
    message: 'Correo o contraseña incorrectos. Verificá los datos e intentá nuevamente.',
  },
  {
    match: /email not confirmed/i,
    message: 'Tu correo todavía no está confirmado. Revisá tu bandeja de entrada.',
  },
  {
    match: /too many requests|rate limit/i,
    message: 'Demasiados intentos seguidos. Esperá unos minutos antes de volver a probar.',
  },
  {
    match: /failed to fetch|network/i,
    message: 'No pudimos conectar con el servidor. Verificá tu conexión e intentá nuevamente.',
  },
];

export function translateAuthError(message: string | null | undefined): string {
  if (!message) return GENERIC_AUTH_ERROR;
  const found = AUTH_ERROR_MESSAGES.find(({ match }) => match.test(message));
  return found ? found.message : GENERIC_AUTH_ERROR;
}
