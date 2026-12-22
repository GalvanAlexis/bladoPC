import React from 'react';

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="fixed left-1/2 -translate-x-1/2 -top-[100%] focus:top-0 z-[9999] px-6 py-3 bg-[var(--accent)] text-[var(--accent-fg)] font-semibold text-sm rounded-b-lg no-underline transition-[top] duration-200"
    >
      Saltar al contenido principal
    </a>
  );
}
