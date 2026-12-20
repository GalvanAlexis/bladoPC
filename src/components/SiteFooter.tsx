import React from 'react';

export default function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '20px',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontSize: '14px',
          color: 'var(--muted)',
          margin: 0,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0 8px',
        }}
      >
        <span>
          &copy; {new Date().getFullYear()} BladoPC &middot; Blado
        </span>
        <a
          href="https://github.com/GalvanAlexis/bladoPC"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: 'var(--accent)',
            textDecoration: 'underline',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '44px',
            minWidth: '44px',
            padding: '0 8px',
          }}
        >
          GitHub
        </a>
      </p>
    </footer>
  );
}
