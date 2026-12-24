"use client";

/**
 * Sidebar — ISS-230
 * Menú móvil en <dialog> modal nativo con navegación por rutas reales.
 */
import React, { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import { useMobileMenu } from '@/lib/MobileMenuContext';
import { WHATSAPP_NUMBER } from '@/lib/constants';

const HOME_SECTIONS = [
  { id: 'hero', label: 'Inicio' },
  { id: 'problemas', label: 'Problemas frecuentes' },
  { id: 'contacto', label: 'Contacto' },
];

const NAV_ITEMS = [
  { label: 'Inicio', path: '/' },
  { label: 'Catálogo de Servicios', path: '/servicios' },
  { label: 'Problemas frecuentes', path: '/problemas' },
  { label: 'Cómo trabajo', path: '/como-trabajo' },
  { label: 'Sobre mí', path: '/sobre-mi' },
  { label: 'Preguntas frecuentes', path: '/preguntas-frecuentes' },
  { label: 'Tecnologías', path: '/tecnologias' },
  { label: 'Contacto', path: '/contacto' },
];

const sectionTitleStyle: React.CSSProperties = {
  padding: '6px 20px 8px',
  margin: 0,
  fontSize: '12px',
  fontWeight: 600,
  color: 'var(--muted)',
};

const rowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  minHeight: '48px',
  textAlign: 'left',
  padding: '10px 20px',
  fontSize: '16px',
  fontWeight: 500,
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
};

export default function Sidebar() {
  const pathname = usePathname();
  const { animationsEnabled, setAnimationsEnabled, theme, toggleTheme } = useAppContext();
  const { isOpen, close } = useMobileMenu();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isHome = pathname === '/';
  const isActive = (path: string) =>
    pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      try {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      } catch {
        dialog.removeAttribute('open');
      }
    }
    close();
  }, [close]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        try {
          if (typeof dialog.showModal === 'function') {
            dialog.showModal();
          } else {
            dialog.setAttribute('open', '');
          }
        } catch {
          dialog.setAttribute('open', '');
        }
      }
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      try {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      } catch {
        dialog.removeAttribute('open');
      }
    }
  }, [isOpen]);

  useEffect(() => {
    close();
  }, [pathname, close]);

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeDialog();
  };

  const handleSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (!isHome) return;
    event.preventDefault();
    closeDialog();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola Blado, quiero consultar sobre análisis de datos para mi negocio.')}`;

  return (
    <dialog
      ref={dialogRef}
      id="mobile-menu"
      aria-label="Menú de navegación"
      className="mobile-menu-dialog"
      onClose={close}
      onClick={handleDialogClick}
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
            ref={closeButtonRef}
            type="button"
            onClick={closeDialog}
            autoFocus
            style={{
              minWidth: '44px',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--foreground-2)',
              background: 'var(--surface-2)',
              border: '1px solid var(--border-strong)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
            aria-label="Cerrar panel"
          >
            {'\u2715'}
          </button>
        </div>

        {/* Contacto rápido */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-whatsapp"
            style={{ width: '100%' }}
          >
            Consultar por WhatsApp
          </a>
        </div>

        {/* Secciones del home: solo existen en la ruta / */}
        {isHome && (
          <section
            aria-labelledby="mobile-menu-this-page"
            style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}
          >
            <p id="mobile-menu-this-page" style={sectionTitleStyle}>
              En esta página
            </p>
            {HOME_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(event) => handleSectionClick(event, s.id)}
                style={{
                  ...rowStyle,
                  color: 'var(--foreground)',
                  textDecoration: 'none',
                }}
              >
                {s.label}
              </a>
            ))}
          </section>
        )}

        {/* Otras páginas: rutas reales */}
        <section
          aria-labelledby="mobile-menu-explore"
          style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}
        >
          <p id="mobile-menu-explore" style={sectionTitleStyle}>
            Explorar
          </p>
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={active ? 'page' : undefined}
                onClick={closeDialog}
                style={{
                  ...rowStyle,
                  color: active ? 'var(--accent)' : 'var(--foreground)',
                  fontWeight: active ? 600 : 500,
                  borderLeft: active ? '3px solid var(--accent)' : '3px solid transparent',
                  textDecoration: 'none',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </section>

        {/* Cuenta */}
        <section
          aria-labelledby="mobile-menu-account"
          style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}
        >
          <p id="mobile-menu-account" style={sectionTitleStyle}>
            Tu cuenta
          </p>
          <Link
            href="/login"
            aria-current={isActive('/login') ? 'page' : undefined}
            onClick={closeDialog}
            style={{
              ...rowStyle,
              gap: '10px',
              color: isActive('/login') ? 'var(--accent)' : 'var(--foreground)',
              fontWeight: isActive('/login') ? 600 : 500,
              borderLeft: isActive('/login') ? '3px solid var(--accent)' : '3px solid transparent',
              textDecoration: 'none',
            }}
          >
            Iniciar sesión
          </Link>
        </section>

        {/* Preferencias */}
        <section
          aria-labelledby="mobile-menu-preferences"
          style={{ padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}
        >
          <p id="mobile-menu-preferences" style={sectionTitleStyle}>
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
                borderColor: animationsEnabled ? 'var(--accent)' : 'var(--border-strong)',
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
                border: '1px solid var(--border-strong)',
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
    </dialog>
  );
}
