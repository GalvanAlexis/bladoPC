import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PrivacyNotice from '@/components/PrivacyNotice';

describe('PrivacyNotice (ISS-232)', () => {
  it('muestra el aviso con tildes correctas y sin faltas', () => {
    render(<PrivacyNotice onClose={() => {}} />);

    const notice = screen.getByRole('status');
    expect(notice).toHaveTextContent(
      'Este sitio registra datos anónimos de visita (página, país, dispositivo) con fines estadísticos.'
    );
    expect(notice.textContent).not.toMatch(/\b(anonimos|pagina|pais|estadisticos)\b/);
  });

  it('expone un botón de cierre con área táctil de 44 px y cierra al activarlo', async () => {
    const onClose = jest.fn();
    render(<PrivacyNotice onClose={onClose} />);

    const button = screen.getByRole('button', { name: 'Cerrar aviso de privacidad' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button.style.width).toBe('44px');
    expect(button.style.height).toBe('44px');

    await userEvent.click(button);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
