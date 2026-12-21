import React from 'react';

interface PrivacyNoticeProps {
  onClose: () => void;
}

export default function PrivacyNotice({ onClose }: PrivacyNoticeProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 'calc(78px + env(safe-area-inset-bottom, 0px))',
        left: '16px',
        right: '16px',
        zIndex: 50,
        maxWidth: '340px',
        padding: '8px 8px 8px 16px',
        borderRadius: '10px',
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        color: 'var(--foreground-2)',
        fontSize: '13px',
        lineHeight: 1.5,
        boxShadow: 'var(--card-shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      <span style={{ flex: 1 }}>
        Este sitio registra datos anónimos de visita (página, país, dispositivo) con fines estadísticos.
      </span>
      <button
        type="button"
        onClick={onClose}
        style={{
          flexShrink: 0,
          width: '44px',
          height: '44px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'none',
          border: 'none',
          borderRadius: '8px',
          color: 'var(--muted)',
          cursor: 'pointer',
          fontSize: '14px',
        }}
        aria-label="Cerrar aviso de privacidad"
      >
        {'\u2715'}
      </button>
    </div>
  );
}
