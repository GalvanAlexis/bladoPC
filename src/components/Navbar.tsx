"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import { useMobileMenu } from '@/lib/MobileMenuContext';

const NAV_LINKS = [
  { href: '/servicios', label: 'Servicios' },
  { href: '/problemas', label: 'Problemas' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/preguntas-frecuentes', label: 'Preguntas' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useAppContext();
  const { isOpen: isMenuOpen, open: openMenu } = useMobileMenu();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = pathname === '/';
  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled ? 'var(--surface)' : 'var(--nav-bg-to)',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'background-color 0.25s ease, border-color 0.25s ease',
      }}
    >
      <nav
        aria-label="Navegación principal"
        className={`w-full max-w-[1040px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 transition-[height] duration-200 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        {/* Izquierda: Menú móvil legible + Marca */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openMenu}
            aria-label="Abrir menú de navegación"
            aria-haspopup="dialog"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden inline-flex items-center gap-2 px-3 rounded-lg border text-sm font-semibold cursor-pointer"
            style={{
              minHeight: '44px',
              background: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--foreground)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <span>Menú</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 no-underline"
            style={{ minHeight: '44px', color: 'var(--foreground)' }}
          >
            <span className="font-display text-xl font-bold tracking-tight select-none">
              BladoPC
            </span>
          </Link>
        </div>

        {/* Centro: Links directos en escritorio */}
        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className="nav-link inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium no-underline transition-colors hover:bg-[var(--surface-2)]"
                style={{
                  minHeight: '44px',
                  color: isActive(item.href) ? 'var(--accent)' : 'var(--foreground-2)',
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Derecha: Tema + Volver en subpáginas */}
        <div className="flex items-center gap-2">
          {!isHome && (
            <Link
              href="/"
              className="hidden sm:inline-flex items-center px-3 rounded-lg text-sm font-medium border no-underline"
              style={{
                minHeight: '44px',
                background: 'var(--surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground-2)',
              }}
            >
              Inicio
            </Link>
          )}

          <Link
            href="/login"
            aria-current={isActive('/login') ? 'page' : undefined}
            className="nav-link hidden md:inline-flex items-center px-3 rounded-lg text-sm font-medium no-underline transition-colors hover:bg-[var(--surface-2)]"
            style={{
              minHeight: '44px',
              color: isActive('/login') ? 'var(--accent)' : 'var(--foreground-2)',
            }}
          >
            Iniciar sesión
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="inline-flex items-center justify-center rounded-lg border cursor-pointer"
            style={{
              minWidth: '44px',
              minHeight: '44px',
              background: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--foreground-2)',
            }}
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
