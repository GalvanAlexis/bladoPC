"use client";

/**
 * Sidebar — ISS-203
 * Panel lateral de navegación móvil accesible y cómodo para usuarios no técnicos.
 */
import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const HOME_SECTIONS = [
  { id: 'hero', label: 'Inicio' },
  { id: 'problemas', label: 'Problemas frecuentes' },
  { id: 'contacto', label: 'Contacto' },
];

const NAV_ITEMS = [
  { label: 'Catálogo de Servicios', path: '/servicios' },
  { label: 'Cómo trabajo', path: '/como-trabajo' },
  { label: 'Sobre mí', path: '/sobre-mi' },
  { label: 'Preguntas frecuentes', path: '/preguntas-frecuentes' },
  { label: 'Tecnologías', path: '/tecnologias' },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { animationsEnabled, setAnimationsEnabled, theme, toggleTheme } = useAppContext();

  const closePopover = () => {
    try {
      const el = document.getElementById('mobile-menu') as (HTMLElement & { hidePopover?: () => void }) | null;
      el?.hidePopover?.();
    } catch {}
  };

  const scrollTo = (id: string) => {
    if (pathname !== '/') {
      closePopover();
      router.push(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    closePopover();
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola Blado, quiero consultar sobre análisis de datos para mi negocio.')}`;

  return (
    <div
      id="mobile-menu"
      popover="auto"
      role="dialog"
      aria-label="Panel de navegacion"
      style={{
        margin: 0,
        top: 0,
        left: 0,
        bottom: 0,
        height: '100dvh',
        width: 'min(85vw, 310px)',
        background: 'var(--surface)',
        color: 'var(--foreground)',
        border: 'none',
        borderRight: '1px solid var(--border)',
        padding: 0,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--foreground)' }}>
            Menú BladoPC
          </span>
          <button
            type="button"
            popoverTarget="mobile-menu"
            popoverTargetAction="hide"
            style={{
              minWidth: '44px',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--foreground-2)',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
            aria-label="Cerrar panel"
          >
            ✕
          </button>
        </div>

        {/* Contacto rápido */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
            style={{ width: '100%' }}
          >
            Consultar por WhatsApp
          </a>
        </div>

        {/* Secciones del home */}
        <section style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}>
          <p style={{ padding: '6px 20px 8px', fontSize: '12px', fontWeight: 600, color: 'var(--muted)' }}>
            En esta página
          </p>
          {HOME_SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                minHeight: '48px',
                textAlign: 'left',
                padding: '10px 20px',
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--foreground)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {s.label}
            </button>
          ))}
        </section>

        {/* Otras páginas */}
        <section style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}>
          <p style={{ padding: '6px 20px 8px', fontSize: '12px', fontWeight: 600, color: 'var(--muted)' }}>
            Explorar
          </p>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => {
                closePopover();
                router.push(item.path);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                minHeight: '48px',
                textAlign: 'left',
                padding: '10px 20px',
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--foreground)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </section>

        {/* Cuenta */}
        <section style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}>
          <p style={{ padding: '6px 20px 8px', fontSize: '12px', fontWeight: 600, color: 'var(--muted)' }}>
            Tu cuenta
          </p>
          <button
            type="button"
            onClick={() => {
              closePopover();
              router.push('/login');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              minHeight: '48px',
              textAlign: 'left',
              padding: '10px 20px',
              fontSize: '16px',
              fontWeight: 500,
              color: 'var(--foreground)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Iniciar sesión
          </button>
        </section>

        {/* Preferencias */}
        <section style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}>
          <p style={{ padding: '6px 20px 8px', fontSize: '12px', fontWeight: 600, color: 'var(--muted)' }}>
            Preferencias
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 20px', minHeight: '48px' }}>
            <span style={{ fontSize: '15px', color: 'var(--foreground-2)' }}>Animaciones</span>
            <button
              type="button"
              role="switch"
              aria-checked={animationsEnabled}
              aria-label="Alternar animaciones"
              onClick={() => setAnimationsEnabled(!animationsEnabled)}
              style={{
                position: 'relative',
                width: '44px',
                height: '24px',
                borderRadius: '99px',
                border: '1px solid',
                borderColor: animationsEnabled ? 'var(--accent)' : 'var(--border)',
                background: animationsEnabled ? 'var(--accent-dim)' : 'var(--surface-2)',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: '3px',
                  left: animationsEnabled ? '22px' : '3px',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  background: animationsEnabled ? 'var(--accent)' : 'var(--muted)',
                  transition: 'left 0.2s ease',
                }}
              />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 20px', minHeight: '48px' }}>
            <span style={{ fontSize: '15px', color: 'var(--foreground-2)' }}>
              Tema {theme === 'dark' ? 'oscuro' : 'claro'}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
              style={{
                minWidth: '44px',
                minHeight: '44px',
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                cursor: 'pointer',
                color: 'var(--foreground)',
                fontSize: '18px',
                lineHeight: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {theme === 'dark' ? '\u2600' : '\u263E'}
            </button>
          </div>
        </section>

        {/* Footer */}
        <section style={{ marginTop: 'auto', padding: '16px 20px 28px' }}>
          <a
            href="https://github.com/GalvanAlexis/bladoPC"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '44px',
              fontSize: '14px',
              color: 'var(--accent)',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            GitHub del proyecto
          </a>
          <div style={{ marginTop: '6px', fontSize: '12px', color: 'var(--muted)' }}>
            v1.0.0 — BladoPC
          </div>
        </section>
      </div>
    </div>
  );
}
