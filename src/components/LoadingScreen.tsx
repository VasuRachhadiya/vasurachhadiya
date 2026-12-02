import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  theme: 'dark' | 'light';
  onComplete: () => void;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ theme, onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [minDurationDone, setMinDurationDone] = useState(false);
  const [pageReady, setPageReady] = useState(() =>
    typeof document !== 'undefined' ? document.readyState === 'complete' : true
  );

  useEffect(() => {
    const minMs = prefersReducedMotion ? 250 : 1250;
    const minTimer = window.setTimeout(() => setMinDurationDone(true), minMs);
    return () => window.clearTimeout(minTimer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (pageReady) return;

    const handleLoad = () => setPageReady(true);
    window.addEventListener('load', handleLoad, { once: true });

    // Safety fallback so slow external assets never stall the reveal
    const maxTimer = window.setTimeout(() => setPageReady(true), 2200);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.clearTimeout(maxTimer);
    };
  }, [pageReady]);

  useEffect(() => {
    if (minDurationDone && pageReady) {
      onComplete();
    }
  }, [minDurationDone, pageReady, onComplete]);

  const isLight = theme === 'light';

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading Vasu Rachhadiya portfolio"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 1.03,
        transition: { duration: 0.45, ease: EASE_OUT_EXPO }
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center select-none overflow-hidden ${
        isLight ? 'bg-[#f8fafc] text-slate-900' : 'bg-[#030712] text-slate-100'
      }`}
    >
      {/* Subtle ambient glow behind emblem */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isLight ? 0.45 : 0.7, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute w-56 h-56 rounded-full bg-gradient-to-tr from-sky-500/15 via-indigo-500/15 to-purple-500/15 blur-3xl"
      />

      {/* Orbital Prism Assembly */}
      <div className="relative flex items-center justify-center w-28 h-28">
        {/* Single clean ripple wave when prism facets lock */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: [0.55, 1.45], opacity: [0, 0.55, 0] }}
            transition={{
              delay: 0.44,
              duration: 0.85,
              ease: EASE_OUT_EXPO
            }}
            className="pointer-events-none absolute w-20 h-20 rounded-full border border-sky-400/50"
          />
        )}

        {/* Rotating minimal orbital constellation ring + 3 nodes */}
        <motion.svg
          viewBox="0 0 96 96"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 7, repeat: Infinity, ease: 'linear' }
          }
        >
          <motion.circle
            cx="48"
            cy="48"
            r="39"
            stroke={isLight ? 'rgba(99, 102, 241, 0.22)' : 'rgba(129, 140, 248, 0.22)'}
            strokeWidth="1"
            strokeDasharray="3 6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          {/* Three orbital constellation nodes */}
          <motion.circle
            cx="48"
            cy="9"
            r="2.4"
            fill="#38BDF8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, duration: 0.35, ease: EASE_OUT_EXPO }}
          />
          <motion.circle
            cx="81.8"
            cy="67.5"
            r="2.2"
            fill="#818CF8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.35, ease: EASE_OUT_EXPO }}
          />
          <motion.circle
            cx="14.2"
            cy="67.5"
            r="2.2"
            fill="#C084FC"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.35, ease: EASE_OUT_EXPO }}
          />
        </motion.svg>

        {/* Assembling Isometric Prism + Central Nexus Spark */}
        <motion.svg
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="relative w-16 h-16 drop-shadow-[0_0_16px_rgba(56,189,248,0.22)]"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -2.5, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { delay: 0.55, duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <defs>
            <linearGradient id="loader_facet_top" x1="19" y1="16" x2="45" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="loader_facet_right" x1="33" y1="25" x2="47" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <linearGradient id="loader_facet_left" x1="17" y1="25" x2="31" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#7E22CE" />
            </linearGradient>
          </defs>

          {/* Top Prism Facet (Cyan) */}
          <motion.path
            d="M32 16L45.5 23.8L32 31.6L18.5 23.8Z"
            fill="url(#loader_facet_top)"
            initial={prefersReducedMotion ? { opacity: 1 } : { y: -9, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          />

          {/* Right Prism Facet (Indigo) */}
          <motion.path
            d="M33 33.2L46.5 25.4V41L33 48.8Z"
            fill="url(#loader_facet_right)"
            initial={prefersReducedMotion ? { opacity: 1 } : { x: 8, y: 5, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
          />

          {/* Left Prism Facet (Violet) */}
          <motion.path
            d="M31 33.2L17.5 25.4V41L31 48.8Z"
            fill="url(#loader_facet_left)"
            initial={prefersReducedMotion ? { opacity: 1 } : { x: -8, y: 5, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
          />

          {/* Central Nexus Star Spark */}
          <motion.path
            d="M32 28.5C32 30.5 33.5 32 35.5 32C33.5 32 32 33.5 32 35.5C32 33.5 30.5 32 28.5 32C30.5 32 32 30.5 32 28.5Z"
            fill="#FFFFFF"
            style={{ transformOrigin: '32px 32px' }}
            initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { scale: 1, opacity: 1 }
                : { scale: [0, 1.25, 1], opacity: 1 }
            }
            transition={{ delay: 0.42, duration: 0.4, ease: EASE_OUT_EXPO }}
          />
        </motion.svg>
      </div>

      {/* Minimal Identity & Hairline Progress */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.45, ease: EASE_OUT_EXPO }}
        className="mt-5 flex flex-col items-center gap-3"
      >
        <span
          className={`text-xs font-mono font-medium tracking-[0.26em] uppercase ${
            isLight ? 'text-slate-700' : 'text-slate-300'
          }`}
        >
          Vasu Rachhadiya
        </span>

        <div
          className={`w-28 h-[2px] rounded-full overflow-hidden ${
            isLight ? 'bg-slate-200' : 'bg-slate-800/90'
          }`}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 1.15,
              ease: [0.4, 0, 0.2, 1]
            }}
            style={{ transformOrigin: 'left' }}
            className="h-full w-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
