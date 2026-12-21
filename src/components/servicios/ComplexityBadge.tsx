import React from 'react';
import { getComplexityColors, getComplexityLabel } from '@/lib/services';

export default function ComplexityBadge({ level }: { level: string }) {
  const label = getComplexityLabel(level);
  const color = getComplexityColors(level);
  return (
    <span
      className="shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
      style={{ background: color.bg, color: color.text, borderColor: color.border }}
    >
      {label}
    </span>
  );
}
