import React from 'react';
import DataDecisionPreview from '@/components/home/DataDecisionPreview';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const WHATSAPP_MESSAGE =
  'Hola Alexis, te cuento mi problema: quiero tomar mejores decisiones en mi negocio con datos e IA.';

const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function HeroSection() {
  return (
    <section id="hero" className="notebook-grid relative overflow-hidden">
      <div className="section-container py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="hero-stagger lg:col-span-6">
            <p className="font-mono-tabular text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Ciencia de Datos · IA aplicada · Chascomús y toda Argentina
            </p>

            <h1 className="mt-4 max-w-[16ch] text-[clamp(2.15rem,6.5vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--foreground)]">
              Decidí con números reales, no a ojo.
            </h1>

            <p className="mt-5 max-w-[54ch] text-[clamp(1.05rem,2.3vw,1.22rem)] leading-relaxed text-[var(--foreground-2)]">
              Análisis de datos, tableros simples y automatización con IA para comercios y
              PyMEs de Chascomús y toda Argentina.
            </p>

            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[var(--muted)]">
              Empezamos con los datos que ya tenés, aunque hoy estén en planillas o en un
              cuaderno.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full sm:w-auto"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-1.102-1.083-1.847-2.37-2.063-2.77-.217-.4-.023-.617.163-.817.167-.18.371-.373.557-.563.186-.19.248-.32.372-.532.124-.212.062-.398-.031-.557-.093-.16-.671-1.618-.919-2.215-.242-.58-.488-.5-.671-.51-.173-.008-.372-.01-.57-.01-.199 0-.521.074-.794.372-.273.297-1.045 1.02-1.045 2.488 0 1.468 1.067 2.886 1.217 3.085.15.2 2.095 3.2 5.076 4.487.708.306 1.261.488 1.693.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Contame tu problema por WhatsApp
              </a>

              <a href="#servicios" className="btn-secondary w-full sm:w-auto">
                Ver qué puedo mejorar en tu negocio
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <DataDecisionPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
