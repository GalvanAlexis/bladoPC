"use client";

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useAppContext } from '@/lib/AppContext';

export const HEADLINE_PHRASES = [
  'Decidí con números reales, no a ojo.',
  'Aumentá tus ganancias.',
  'Disminuí tus costos.',
  'Dejá el papel y el Excel.',
] as const;

export const ROTATION_INTERVAL_MS = 3800;
const FADE_DURATION_MS = 280;

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener?.('change', callback);
  return () => mq.removeEventListener?.('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function HeroHeadlineRotator() {
  const { animationsEnabled } = useAppContext();
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const [index, setIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);

  const canRotate = animationsEnabled && !prefersReduced;
  const activeRun = canRotate && !userPaused && !interactionPaused;

  useEffect(() => {
    if (!activeRun) return;

    let swapTimer: ReturnType<typeof setTimeout> | null = null;

    const interval = setInterval(() => {
      setIsFading(true);
      swapTimer = setTimeout(() => {
        setIndex((prev) => (prev + 1) % HEADLINE_PHRASES.length);
        setIsFading(false);
      }, FADE_DURATION_MS);
    }, ROTATION_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, [activeRun]);

  const currentPhrase = canRotate ? HEADLINE_PHRASES[index] : HEADLINE_PHRASES[0];
  const showingFade = activeRun && isFading;

  return (
    <div
      className="mt-4"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onBlur={() => setInteractionPaused(false)}
    >
      <div className="min-h-[5.4rem] sm:min-h-[7.2rem] lg:min-h-[8.8rem] flex items-center">
        <h1
          aria-live="off"
          className="max-w-[16ch] text-[clamp(2.15rem,6.5vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--foreground)] transition-[opacity,transform] duration-[280ms] ease-out"
          style={{
            opacity: showingFade ? 0 : 1,
            transform: showingFade ? 'translateY(-6px)' : 'translateY(0)',
          }}
        >
          {currentPhrase}
        </h1>
      </div>

      {canRotate && (
        <div className="mt-2 flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {HEADLINE_PHRASES.map((phrase, idx) => (
              <span
                key={phrase}
                className="h-1.5 rounded-full transition-all duration-200"
                style={{
                  width: idx === index ? '20px' : '6px',
                  background: idx === index ? 'var(--accent)' : 'var(--border)',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsFading(false);
              setUserPaused((prev) => !prev);
            }}
            aria-label={userPaused ? 'Reanudar titulares' : 'Pausar titulares'}
            className="inline-flex items-center px-2 font-mono-tabular text-[11px] font-medium text-[var(--muted)] underline decoration-[var(--border)] underline-offset-4 hover:text-[var(--foreground)] cursor-pointer"
            style={{ minHeight: '44px', background: 'transparent', border: 'none' }}
          >
            {userPaused ? 'Reanudar' : 'Pausar'}
          </button>
        </div>
      )}
    </div>
  );
}
