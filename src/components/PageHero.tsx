import React from 'react';
import Link from 'next/link';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export default function PageHero({ kicker, title, description, children }: PageHeroProps) {
  return (
    <section className="notebook-grid border-b border-[var(--border)]">
      <div className="section-container py-10 sm:py-14">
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

        <p className="mt-4 font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-warm)]">
          {kicker}
        </p>
        <h1 className="mt-2 max-w-[24ch] text-[clamp(1.9rem,5vw,3.2rem)] font-bold tracking-[-0.03em] text-[var(--foreground)]">
          {title}
        </h1>
        <p className="mt-4 max-w-[62ch] text-base sm:text-lg leading-relaxed text-[var(--foreground-2)]">
          {description}
        </p>

        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}
