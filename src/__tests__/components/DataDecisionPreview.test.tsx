/**
 * Tests para src/components/home/DataDecisionPreview.tsx
 * Cubre: pestañas accesibles por rubro, cambio de métricas/gráfico y enlace a /ejemplos/dashboard.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DataDecisionPreview from '@/components/home/DataDecisionPreview';

describe('DataDecisionPreview', () => {
  it('muestra por defecto el caso de Comercio local y sus métricas', () => {
    render(<DataDecisionPreview />);

    expect(screen.getByRole('tab', { name: 'Comercio' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(screen.getByText(/CASO 01 · COMERCIO LOCAL/i)).toBeInTheDocument();
    expect(screen.getByText('+18%')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /evolución de margen neto/i })
    ).toBeInTheDocument();
  });

  it('actualiza la comparativa y las métricas al cambiar de rubro', async () => {
    render(<DataDecisionPreview />);

    await userEvent.click(screen.getByRole('tab', { name: 'Distribuidora' }));
    expect(screen.getByRole('tab', { name: 'Distribuidora' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(screen.getByText(/CASO 02 · DISTRIBUIDORA/i)).toBeInTheDocument();
    expect(screen.getByText('+24%')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('tab', { name: 'Servicios' }));
    expect(screen.getByText(/CASO 03 · SERVICIOS Y OFICIOS/i)).toBeInTheDocument();
    expect(screen.getByText('+29%')).toBeInTheDocument();
  });

  it('incluye un enlace hacia el tablero completo de ejemplo', () => {
    render(<DataDecisionPreview />);

    expect(
      screen.getByRole('link', { name: /ver tablero completo de ejemplo/i })
    ).toHaveAttribute('href', '/ejemplos/dashboard');
  });
});
