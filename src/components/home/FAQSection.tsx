import React from 'react';
import { FAQ_DATA } from '@/data/faq-data';
import { serializeJsonLd } from '@/lib/structured-data';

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

interface FAQSectionProps {
  showHeading?: boolean;
}

export default function FAQSection({ showHeading = true }: FAQSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby={showHeading ? 'faq-heading' : undefined}
      aria-label={showHeading ? undefined : 'Preguntas frecuentes'}
      className="notebook-grid section-padding border-t border-[var(--border)]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />

      <div className="section-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {showHeading && (
            <div className="lg:col-span-4">
              <h2
                id="faq-heading"
                className="reveal text-[clamp(1.7rem,4vw,2.6rem)] font-bold tracking-[-0.025em] text-[var(--foreground)]"
              >
                Preguntas frecuentes
              </h2>
              <p className="reveal mt-3 text-base leading-relaxed text-[var(--foreground-2)]">
                Dudas habituales antes de ordenar los datos de tu negocio o PyME.
              </p>
            </div>
          )}

          <div
            className={`${
              showHeading ? 'lg:col-span-8' : ''
            } divide-y divide-[var(--border)] border-y border-[var(--border)]`}
          >
            {FAQ_DATA.map((item, index) => (
              <details key={index} className="reveal group">
                <summary
                  className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-base sm:text-lg font-semibold text-[var(--foreground)] list-none select-none hover:text-[var(--accent)] transition-colors"
                  style={{ minHeight: '52px' }}
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono-tabular text-lg font-bold text-[var(--accent)] shrink-0 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="pb-5 pr-6 text-sm sm:text-base leading-relaxed text-[var(--foreground-2)]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
