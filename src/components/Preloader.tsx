import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
}

const TOTAL_DURATION_MS = 3000;

const SPARK_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'arrive' | 'fuse' | 'release'>('arrive');

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / TOTAL_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));

      if (ratio >= 0.34 && ratio < 0.84) {
        setPhase('fuse');
      } else if (ratio >= 0.84) {
        setPhase('release');
      }

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion, onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="dual-gk-cinema-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label="G K monogram intro animation"
        >
          {/* Split-shutter left & right dark curtains that slide open on exit */}
          <motion.div
            aria-hidden="true"
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#040406]"
          >
            <div className="subtle-grid h-full w-full opacity-45" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#040406]"
          >
            <div className="subtle-grid h-full w-full opacity-45" />
          </motion.div>

          {/* Left Royal Blue & Right Electric Violet colliding energy blooms */}
          <motion.div
            aria-hidden="true"
            initial={{ x: '-45vw', opacity: 0, scale: 0.8 }}
            animate={{
              x: phase === 'arrive' ? '-12vw' : 0,
              opacity: phase === 'release' ? 0.95 : 0.75,
              scale: phase === 'release' ? 1.5 : 1.05,
            }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-blue-600/28 blur-[125px]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ x: '45vw', opacity: 0, scale: 0.8 }}
            animate={{
              x: phase === 'arrive' ? '12vw' : 0,
              opacity: phase === 'release' ? 0.95 : 0.75,
              scale: phase === 'release' ? 1.5 : 1.05,
            }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-violet-600/28 blur-[125px]"
          />

          {/* Vertical energy fusion flash seam right as G and K lock together */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={
              phase === 'fuse'
                ? { scaleY: [0, 1, 0.2], opacity: [0, 0.95, 0] }
                : { scaleY: 0, opacity: 0 }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-indigo-200 to-transparent shadow-[0_0_28px_rgba(165,180,252,0.95)]"
          />

          {/* Radial spark streaks firing outwards upon G+K fusion */}
          <div className="pointer-events-none absolute flex items-center justify-center" aria-hidden="true">
            {SPARK_ANGLES.map((angle) => (
              <motion.span
                key={angle}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={
                  phase === 'fuse'
                    ? { opacity: [0, 1, 0], scaleX: [0, 1, 0.2], x: [0, 0, 0] }
                    : { opacity: 0, scaleX: 0 }
                }
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  transform: `rotate(${angle}deg) translateX(130px)`,
                }}
                className="absolute h-[1.5px] w-14 origin-left rounded-full bg-gradient-to-r from-indigo-300 via-white to-transparent"
              />
            ))}
          </div>

          {/* Dual shockwave rings expanding on fusion & exit */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.55, opacity: 0 }}
            animate={
              phase === 'fuse'
                ? { scale: [0.6, 1.95], opacity: [0.85, 0] }
                : phase === 'release'
                  ? { scale: [0.9, 2.7], opacity: [0.7, 0] }
                  : { scale: 0.55, opacity: 0 }
            }
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-52 w-52 rounded-full border border-indigo-400/75 sm:h-64 sm:w-64"
          />

          {/* Main Centered Dual-Letter G & K Stage */}
          <motion.div
            exit={{ scale: 1.28, opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative flex h-60 w-80 items-center justify-center sm:h-72 sm:w-[460px]">
              {/* Rotating precision octagonal / circular orbital frame */}
              <motion.svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[310px] sm:w-[310px]"
                initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
                animate={{
                  opacity: phase === 'arrive' ? 0.25 : 0.95,
                  scale: phase === 'release' ? 1.1 : 1,
                  rotate: 360,
                }}
                transition={{
                  opacity: { duration: 0.6 },
                  scale: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  rotate: { duration: 22, repeat: Infinity, ease: 'linear' },
                }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="dualOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="50%" stopColor="#6366f1" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#c084fc" />
                  </linearGradient>
                </defs>
                <circle
                  cx="180"
                  cy="180"
                  r="164"
                  fill="none"
                  stroke="url(#dualOrbitGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="110 70 28 70"
                />
                <circle cx="180" cy="16" r="4" fill="#93c5fd" />
                <circle cx="180" cy="344" r="4" fill="#c4b5fd" />
              </motion.svg>

              {/* Diagonal shimmer flare sweeping across both letters */}
              <motion.div
                aria-hidden="true"
                initial={{ x: '-160%', opacity: 0 }}
                animate={
                  phase === 'fuse' || phase === 'release'
                    ? { x: '180%', opacity: [0, 0.85, 0] }
                    : { x: '-160%', opacity: 0 }
                }
                transition={{ duration: 1.05, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-y-8 w-24 -skew-x-20 bg-gradient-to-r from-transparent via-white/30 to-transparent blur-md"
              />

              {/* Sculpted Independent Letter G (Left) & Letter K (Right) */}
              <div className="relative flex items-center justify-center gap-3 sm:gap-5">
                {/* Colossal Architectural G */}
                <motion.div
                  initial={{ x: '-38vw', rotate: -14, scale: 0.72, opacity: 0, filter: 'blur(12px)' }}
                  animate={{
                    x: 0,
                    rotate: 0,
                    scale: phase === 'fuse' ? [1, 1.06, 1] : 1,
                    opacity: 1,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    duration: 0.92,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex items-center justify-center"
                >
                  <svg
                    viewBox="0 0 130 140"
                    className="h-28 w-28 drop-shadow-[0_0_28px_rgba(96,165,250,0.55)] sm:h-40 sm:w-40"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="letterGGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#eff6ff" />
                        <stop offset="45%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                    </defs>
                    {/* Faint structural ghost outline */}
                    <path
                      d="M104 38 C94 21, 74 15, 54 20 C26 27, 13 51, 16 74 C19 102, 41 122, 70 119 C96 116, 111 98, 111 72 L66 72"
                      stroke="rgba(96,165,250,0.22)"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Crisp animated foreground G stroke */}
                    <motion.path
                      d="M104 38 C94 21, 74 15, 54 20 C26 27, 13 51, 16 74 C19 102, 41 122, 70 119 C96 116, 111 98, 111 72 L66 72"
                      stroke="url(#letterGGrad)"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {/* Inner precision highlight rail */}
                    <motion.path
                      d="M104 38 C94 21, 74 15, 54 20 C26 27, 13 51, 16 74 C19 102, 41 122, 70 119 C96 116, 111 98, 111 72 L66 72"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeOpacity="0.7"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.15, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                </motion.div>

                {/* Thin electric divider dot between G and K */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    phase === 'arrive'
                      ? { scale: 0, opacity: 0 }
                      : { scale: [0, 1.35, 1], opacity: 1 }
                  }
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-blue-400 to-violet-400 shadow-[0_0_18px_rgba(165,180,252,0.95)]"
                />

                {/* Colossal Architectural K */}
                <motion.div
                  initial={{ x: '38vw', rotate: 14, scale: 0.72, opacity: 0, filter: 'blur(12px)' }}
                  animate={{
                    x: 0,
                    rotate: 0,
                    scale: phase === 'fuse' ? [1, 1.06, 1] : 1,
                    opacity: 1,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    duration: 0.92,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex items-center justify-center"
                >
                  <svg
                    viewBox="0 0 120 140"
                    className="h-28 w-28 drop-shadow-[0_0_28px_rgba(167,139,250,0.55)] sm:h-40 sm:w-40"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="letterKGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f5f3ff" />
                        <stop offset="45%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                    </defs>
                    {/* Faint structural ghost K */}
                    <path
                      d="M26 20 L26 120 M96 22 L30 74 M48 60 L98 118"
                      stroke="rgba(167,139,250,0.22)"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Vertical spine */}
                    <motion.path
                      d="M26 20 L26 120"
                      stroke="url(#letterKGrad)"
                      strokeWidth="14"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {/* Upper diagonal wing */}
                    <motion.path
                      d="M96 22 L30 74"
                      stroke="url(#letterKGrad)"
                      strokeWidth="14"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.58, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {/* Lower diagonal kick */}
                    <motion.path
                      d="M48 60 L98 118"
                      stroke="url(#letterKGrad)"
                      strokeWidth="14"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.58, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {/* Crisp white inner highlight */}
                    <motion.path
                      d="M26 20 L26 120 M96 22 L30 74 M48 60 L98 118"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeOpacity="0.7"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.0, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                </motion.div>
              </div>
            </div>

            {/* Dramatic name unmask below G · K */}
            <motion.p
              initial={{ opacity: 0, y: 16, letterSpacing: '0.38em' }}
              animate={
                phase === 'arrive'
                  ? { opacity: 0, y: 16, letterSpacing: '0.38em' }
                  : { opacity: 1, y: 0, letterSpacing: '0.18em' }
              }
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-sm font-medium text-zinc-100 uppercase sm:text-base"
            >
              {PORTFOLIO_PROFILE.fullName}
            </motion.p>

            {/* Razor-thin laser progress indicator */}
            <div className="mt-6 flex w-52 items-center gap-3 sm:w-64">
              <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500 shadow-[0_0_12px_rgba(129,140,248,0.85)]"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
              <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={handleSkip}
            className="relative z-20 mt-10 rounded-lg px-4 py-2 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:absolute sm:bottom-8 sm:mt-0"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
