import React from 'react';
import Link from 'next/link';

type CtaVariant = 'primary' | 'secondary' | 'whatsapp';

export interface CtaAction {
  label: string;
  href: string;
  variant?: CtaVariant;
  external?: boolean;
}

interface PageCTAProps {
  id: string;
  title: string;
  description: string;
  actions: CtaAction[];
  compact?: boolean;
}

const VARIANT_CLASS: Record<CtaVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  whatsapp: 'btn-whatsapp',
};

export default function PageCTA({
  id,
  title,
  description,
  actions,
  compact = false,
}: PageCTAProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${compact ? 'section-padding-compact' : 'section-padding'} border-t border-[var(--border)]`}
    >
      <div className="section-container">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 sm:p-8">
          <h2
            id={`${id}-heading`}
            className="text-[clamp(1.4rem,3.4vw,2rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--foreground-2)]">
            {description}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {actions.map((action) => {
              const className = `${VARIANT_CLASS[action.variant ?? 'primary']} w-full sm:w-auto`;
              if (action.external) {
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {action.label}
                  </a>
                );
              }
              return (
                <Link key={action.label} href={action.href} className={className}>
                  {action.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
