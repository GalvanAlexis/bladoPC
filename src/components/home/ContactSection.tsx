import React from 'react';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const WHATSAPP_MESSAGE =
  'Hola Alexis, quiero contar con tu ayuda para mejorar las decisiones de mi negocio con datos.';

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const GMAIL_COMPOSE =
  'https://mail.google.com/mail/?view=cm&fs=1&to=alexisvladimirgalvan@gmail.com&su=Consulta%20sobre%20datos%20para%20mi%20negocio';

const CONTACT_DATA = {
  email: 'alexisvladimirgalvan@gmail.com',
  phone: '+54 2241 567142',
  location: 'Chascomús, Buenos Aires, Argentina',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/GalvanAlexis',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/alexis-galvan',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
  ],
};

export default function ContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="section-padding section-lazy bg-surface"
    >
      <div className="section-container">
        <div className="section-divider reveal" />
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
          Contacto
        </p>
        <h2
          id="contacto-heading"
          className="reveal mt-3 text-[clamp(1.6rem,4vw,2.75rem)] font-bold tracking-[-0.02em] text-foreground"
        >
          Hablemos de tu negocio
        </h2>
        <p className="reveal mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--foreground-2)]">
          Contame qué te gustaría mejorar. Respondo consultas de Chascomús y de todo el
          país, sin compromiso y sin vueltas técnicas.
        </p>

        <div className="reveal mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground">
            La forma más rápida: WhatsApp
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
            Un mensaje corto alcanza. Contame qué vendés o qué servicio das y qué decisión
            te gustaría tomar con más claridad.
          </p>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-5 w-full sm:w-auto"
          >
            Contame tu problema por WhatsApp
          </a>
          <p className="mt-3 text-sm text-muted">{CONTACT_DATA.phone}</p>
        </div>

        <div className="reveal mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-6">
            <h3 className="text-base font-semibold text-foreground">Dónde atiendo</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground-2)]">
              {CONTACT_DATA.location}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Presencial en Chascomús. Remoto en toda Argentina.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-6">
            <h3 className="text-base font-semibold text-foreground">Correo</h3>
            <a
              href={GMAIL_COMPOSE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block break-words text-sm font-medium text-accent no-underline hover:underline"
            >
              {CONTACT_DATA.email}
            </a>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Respondo en menos de 24 horas hábiles.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-6">
            <h3 className="text-base font-semibold text-foreground">Redes y código</h3>
            <div className="mt-3 flex flex-col gap-2">
              {CONTACT_DATA.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent no-underline hover:underline"
                >
                  <span aria-hidden="true" className="text-[var(--muted-light)]">
                    {social.icon}
                  </span>
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
