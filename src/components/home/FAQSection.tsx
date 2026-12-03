import React from 'react';
import { FAQ_DATA } from '@/data/faq-data';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_DATA.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-padding section-lazy"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="section-container">
        <div className="section-divider reveal" />
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
          Preguntas frecuentes
        </p>
        <h2
          id="faq-heading"
          className="reveal mt-3 mb-10 text-[clamp(1.6rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-foreground"
        >
          Dudas de dueños de negocio, respondidas sin vueltas
        </h2>

        <div className="mx-auto flex max-w-[800px] flex-col gap-3">
          {FAQ_DATA.map((item) => (
            <details
              key={item.question}
              className="reveal group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
            >
              <summary className="flex cursor-pointer select-none items-center justify-between gap-4 px-5 py-5 text-base font-semibold text-foreground sm:px-6 [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-sm text-accent transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="border-t border-[var(--border-subtle)] px-5 pb-5 pt-4 text-sm leading-relaxed text-[var(--foreground-2)] sm:px-6">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
