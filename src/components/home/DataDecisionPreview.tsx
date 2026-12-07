"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { flushSync } from 'react-dom';
import { useAppContext } from '@/lib/AppContext';

export interface SectorCase {
  id: 'comercio' | 'distribuidora' | 'servicios';
  label: string;
  folio: string;
  before: string;
  after: string;
  takeaway: string;
  metrics: { label: string; value: string }[];
  seriesLabel: string;
  barsBaseline: number[];
  barsWithData: number[];
}

const SECTOR_CASES: SectorCase[] = [
  {
    id: 'comercio',
    label: 'Comercio',
    folio: 'CASO 01 · COMERCIO LOCAL',
    before: 'Reposición por intuición y planillas sueltas sin ver qué deja margen real.',
    after: 'Tablero semanal con rotación por rubro, productos clave y alerta de quiebre.',
    takeaway: 'Detectás qué 20% del stock genera el 70% de tu ganancia y dejás de inmovilizar capital.',
    metrics: [
      { label: 'Margen neto', value: '+18%' },
      { label: 'Quiebre de stock', value: '-32%' },
      { label: 'Horas de planilla', value: '-5 h/sem' },
    ],
    seriesLabel: 'Evolución de margen neto en 6 meses (ejemplo ilustrativo)',
    barsBaseline: [38, 42, 36, 44, 41, 43],
    barsWithData: [40, 48, 56, 65, 74, 84],
  },
  {
    id: 'distribuidora',
    label: 'Distribuidora',
    folio: 'CASO 02 · DISTRIBUIDORA',
    before: 'Pedidos cargados a mano por WhatsApp sin detectar clientes que dejaron de comprar.',
    after: 'Seguimiento automático de frecuencia de compra, rutas y proyección de demanda.',
    takeaway: 'Recuperás cuentas inactivas a tiempo y comprás mercadería anticipando picos.',
    metrics: [
      { label: 'Recompra mensual', value: '+24%' },
      { label: 'Faltantes en ruta', value: '-28%' },
      { label: 'Cierre de caja', value: '-7 h/sem' },
    ],
    seriesLabel: 'Recupero de pedidos recurrentes en 6 meses (ejemplo ilustrativo)',
    barsBaseline: [45, 43, 47, 44, 46, 45],
    barsWithData: [46, 54, 62, 71, 80, 90],
  },
  {
    id: 'servicios',
    label: 'Servicios',
    folio: 'CASO 03 · SERVICIOS Y OFICIOS',
    before: 'Presupuestos sin seguimiento y agenda desordenada sin medir rentabilidad por trabajo.',
    after: 'Registro simple, recordatorios automáticos y costo real por hora trabajada.',
    takeaway: 'Sabés qué tipo de trabajo te rinde más y respondés presupuestos sin perder clientes.',
    metrics: [
      { label: 'Cierre de consultas', value: '+29%' },
      { label: 'Tareas manuales', value: '-6 h/sem' },
      { label: 'Previsibilidad', value: '+40%' },
    ],
    seriesLabel: 'Consultas convertidas en trabajos cerrados (ejemplo ilustrativo)',
    barsBaseline: [34, 38, 35, 39, 37, 40],
    barsWithData: [38, 46, 55, 64, 73, 82],
  },
];

const PERIOD_LABELS = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'];

type DocumentWithTransition = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export default function DataDecisionPreview() {
  const { animationsEnabled } = useAppContext();
  const [selectedId, setSelectedId] = useState<SectorCase['id']>('comercio');

  const current = SECTOR_CASES.find((item) => item.id === selectedId) ?? SECTOR_CASES[0];

  const handleSelect = (nextId: SectorCase['id']) => {
    if (nextId === selectedId) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = typeof document !== 'undefined' ? (document as DocumentWithTransition) : null;

    if (!animationsEnabled || prefersReduced || !doc?.startViewTransition) {
      setSelectedId(nextId);
      return;
    }

    doc.startViewTransition(() => {
      flushSync(() => {
        setSelectedId(nextId);
      });
    });
  };

  // Coordenadas para curva de tendencia proyectada sobre barras de 0..100
  const chartWidth = 300;
  const chartHeight = 112;
  const paddingX = 18;
  const stepX = (chartWidth - paddingX * 2) / (PERIOD_LABELS.length - 1);

  const linePoints = current.barsWithData
    .map((val, idx) => {
      const x = paddingX + idx * stepX;
      const y = chartHeight - 16 - (val / 100) * (chartHeight - 28);
      return `${x},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <aside
      aria-label="Simulador comparativo de decisiones con datos"
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--card-shadow-lg)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.08em] text-[var(--accent-warm)]">
          {current.folio}
        </span>
        <span className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono-tabular text-[11px] text-[var(--muted-light)]">
          Vista interactiva
        </span>
      </div>

      {/* Selector de rubro */}
      <div
        role="tablist"
        aria-label="Elegí tu tipo de negocio"
        className="mt-3 flex gap-1 overflow-x-auto border-b border-[var(--border)]"
      >
        {SECTOR_CASES.map((sector) => {
          const isSelected = sector.id === current.id;
          return (
            <button
              key={sector.id}
              id={`tab-${sector.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelect(sector.id)}
              className={`relative shrink-0 px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
              style={{ minHeight: '44px', background: 'transparent', border: 'none' }}
            >
              {sector.label}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 border-b-[3px] border-[var(--accent)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Panel de comparativa */}
      <div
        key={current.id}
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className="mt-4 space-y-4"
        style={{ viewTransitionName: animationsEnabled ? 'data-preview-panel' : 'none' }}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-2)] p-3">
            <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              Sin orden (a ojo)
            </p>
            <p className="mt-1 text-sm leading-snug text-[var(--foreground-2)]">
              {current.before}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-dim)] p-3">
            <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              Con datos ordenados
            </p>
            <p className="mt-1 text-sm leading-snug text-[var(--foreground)]">
              {current.after}
            </p>
          </div>
        </div>

        {/* Gráfico SVG comparativo */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--background)] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-medium text-[var(--foreground-2)]">
              {current.seriesLabel}
            </span>
            <div className="flex items-center gap-3 font-mono-tabular">
              <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                <span className="inline-block h-2 w-2 rounded-xs bg-[var(--border)]" aria-hidden="true" />
                Antes
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                <span className="inline-block h-2 w-2 rounded-xs bg-[var(--accent)]" aria-hidden="true" />
                Con datos
              </span>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-28 w-full overflow-visible"
            role="img"
            aria-label={current.seriesLabel}
          >
            {/* Líneas de referencia */}
            <line x1="8" y1="24" x2={chartWidth - 8} y2="24" stroke="var(--border-subtle)" strokeDasharray="3 3" />
            <line x1="8" y1="60" x2={chartWidth - 8} y2="60" stroke="var(--border-subtle)" strokeDasharray="3 3" />
            <line x1="8" y1={chartHeight - 16} x2={chartWidth - 8} y2={chartHeight - 16} stroke="var(--border)" />

            {PERIOD_LABELS.map((period, idx) => {
              const cx = paddingX + idx * stepX;
              const baseH = (current.barsBaseline[idx] / 100) * (chartHeight - 28);
              const dataH = (current.barsWithData[idx] / 100) * (chartHeight - 28);
              const baseY = chartHeight - 16 - baseH;
              const dataY = chartHeight - 16 - dataH;

              return (
                <g key={period}>
                  <rect
                    x={cx - 11}
                    y={baseY}
                    width="9"
                    height={baseH}
                    rx="2"
                    fill="var(--border)"
                    className={animationsEnabled ? 'chart-bar' : undefined}
                    style={{ '--bar-delay': `${idx * 45}ms` } as React.CSSProperties}
                  />
                  <rect
                    x={cx + 1}
                    y={dataY}
                    width="11"
                    height={dataH}
                    rx="2"
                    fill="var(--accent)"
                    className={animationsEnabled ? 'chart-bar' : undefined}
                    style={{ '--bar-delay': `${idx * 45 + 60}ms` } as React.CSSProperties}
                  />
                  <text
                    x={cx}
                    y={chartHeight - 3}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--muted)"
                    className="font-mono-tabular"
                  >
                    {period}
                  </text>
                </g>
              );
            })}

            <polyline
              fill="none"
              stroke="var(--accent-warm)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={linePoints}
              className={animationsEnabled ? 'chart-line' : undefined}
            />
          </svg>
        </div>

        {/* Métricas en monospace tabular */}
        <div className="grid grid-cols-3 gap-2 border-y border-[var(--border-subtle)] py-3">
          {current.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <p className="font-mono-tabular text-lg sm:text-xl font-bold text-[var(--accent)]">
                {metric.value}
              </p>
              <p className="text-[12px] leading-tight text-[var(--muted)]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-[var(--foreground-2)]">
          {current.takeaway}
        </p>

        <div className="flex items-center justify-between pt-1">
          <Link
            href="/ejemplos/dashboard"
            className="inline-flex items-center text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
            style={{ minHeight: '44px' }}
          >
            Ver tablero completo de ejemplo
          </Link>
        </div>
      </div>
    </aside>
  );
}
