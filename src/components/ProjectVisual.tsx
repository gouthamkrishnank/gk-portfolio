import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectVisualKey } from '../data/portfolio';

interface ProjectVisualProps {
  visualKey: ProjectVisualKey;
  className?: string;
}

/**
 * Clean, photo-free architectural inline SVG schematics with live subtle
 * motion choreography for each project card and detail modal.
 */
export function ProjectVisual({ visualKey, className = '' }: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08080e] ${className}`}
      aria-hidden="true"
    >
      {/* Subtle hairline grid */}
      <div className="subtle-grid absolute inset-0 opacity-65" />

      {/* Restrained corner glows */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-blue-500/16 blur-3xl" />

      {visualKey === 'medicine-reminder' && (
        <svg viewBox="0 0 480 280" className="relative z-10 h-full w-full p-6" fill="none">
          <defs>
            <linearGradient id="medGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          {/* Outer pulse ring */}
          {!prefersReducedMotion && (
            <motion.circle
              cx="152"
              cy="140"
              r="76"
              stroke="rgba(129,140,248,0.45)"
              strokeWidth="1.5"
              initial={{ scale: 0.92, opacity: 0.6 }}
              animate={{ scale: 1.18, opacity: 0 }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: '152px 140px' }}
            />
          )}
          <circle cx="152" cy="140" r="76" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <motion.circle
            cx="152"
            cy="140"
            r="76"
            stroke="url(#medGrad)"
            strokeWidth="2.5"
            strokeDasharray="340 480"
            strokeLinecap="round"
            style={{ transformOrigin: '152px 140px' }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="152" cy="140" r="54" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 6" />
          {/* Clock hands */}
          <line x1="152" y1="140" x2="152" y2="96" stroke="#e4e4e7" strokeWidth="2.5" strokeLinecap="round" />
          <motion.line
            x1="152"
            y1="140"
            x2="184"
            y2="156"
            stroke="#818cf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ transformOrigin: '152px 140px' }}
            animate={prefersReducedMotion ? undefined : { rotate: [0, 360] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="152" cy="140" r="4.5" fill="#818cf8" />

          {/* Trace link */}
          <path d="M228 140 H266" stroke="rgba(129,140,248,0.45)" strokeWidth="1.5" strokeDasharray="3 4" />
          <circle cx="228" cy="140" r="3" fill="#60a5fa" />

          {/* Dose schedule cards */}
          <g transform="translate(268, 66)">
            <rect width="160" height="36" rx="8" fill="#101018" stroke="rgba(129,140,248,0.42)" />
            <circle cx="20" cy="18" r="5" fill="#60a5fa" />
            <rect x="34" y="13" width="68" height="4" rx="2" fill="#e4e4e7" fillOpacity="0.85" />
            <rect x="34" y="21" width="44" height="3" rx="1.5" fill="#71717a" />
            <text x="144" y="22" textAnchor="end" fill="#93c5fd" fontSize="10" fontFamily="JetBrains Mono, monospace">
              08:00
            </text>
          </g>

          <g transform="translate(268, 122)">
            <rect width="160" height="36" rx="8" fill="#101018" stroke="rgba(255,255,255,0.12)" />
            <circle cx="20" cy="18" r="5" fill="#818cf8" />
            <rect x="34" y="13" width="76" height="4" rx="2" fill="#e4e4e7" fillOpacity="0.7" />
            <rect x="34" y="21" width="40" height="3" rx="1.5" fill="#71717a" />
            <text x="144" y="22" textAnchor="end" fill="#a5b4fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
              14:00
            </text>
          </g>

          <g transform="translate(268, 178)">
            <rect width="160" height="36" rx="8" fill="#101018" stroke="rgba(255,255,255,0.12)" />
            <circle cx="20" cy="18" r="5" fill="#a78bfa" />
            <rect x="34" y="13" width="60" height="4" rx="2" fill="#e4e4e7" fillOpacity="0.7" />
            <rect x="34" y="21" width="48" height="3" rx="1.5" fill="#71717a" />
            <text x="144" y="22" textAnchor="end" fill="#c4b5fd" fontSize="10" fontFamily="JetBrains Mono, monospace">
              21:00
            </text>
          </g>
        </svg>
      )}

      {visualKey === 'motor-maintenance' && (
        <svg viewBox="0 0 480 280" className="relative z-10 h-full w-full p-6" fill="none">
          <defs>
            <linearGradient id="motorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="55%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          {/* Electric motor stator & rotating rotor schematic */}
          <g transform="translate(118, 140)">
            <circle r="66" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
            <motion.g
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <circle r="52" stroke="rgba(129,140,248,0.45)" strokeWidth="1.5" strokeDasharray="10 6" />
              <circle r="32" stroke="url(#motorGrad)" strokeWidth="2.5" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-64"
                  x2="0"
                  y2="-46"
                  stroke="#6366f1"
                  strokeWidth="3"
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                  strokeOpacity="0.72"
                />
              ))}
            </motion.g>
            <circle r="10" fill="#0f0f17" stroke="#818cf8" strokeWidth="2" />
          </g>

          {/* Waveform & anomaly spectrum frame */}
          <g transform="translate(216, 56)">
            <rect width="224" height="168" rx="12" fill="#0c0c14" stroke="rgba(255,255,255,0.1)" />
            <line x1="18" y1="54" x2="206" y2="54" stroke="rgba(255,255,255,0.06)" />
            <line x1="18" y1="90" x2="206" y2="90" stroke="rgba(255,255,255,0.06)" />
            <line x1="18" y1="126" x2="206" y2="126" stroke="rgba(255,255,255,0.06)" />

            <path
              d="M18 90 C38 62, 58 62, 78 90 S118 118, 138 90 S178 62, 206 90"
              stroke="rgba(96,165,250,0.4)"
              strokeWidth="1.5"
            />
            <motion.path
              d="M18 90 L32 82 L44 96 L56 76 L70 98 L84 74 L98 102 L112 46 L124 128 L136 60 L150 96 L164 80 L178 94 L192 84 L206 90"
              stroke="url(#motorGrad)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Spectrum bars with subtle breathing on anomaly peak */}
            {[28, 46, 64, 82, 100, 118, 136, 154, 172, 190].map((bx, i) => {
              const barH = [10, 16, 12, 20, 14, 34, 24, 18, 12, 9][i];
              return (
                <motion.rect
                  key={bx}
                  x={bx}
                  y={154 - barH}
                  width="8"
                  height={barH}
                  rx="2"
                  fill={i === 5 ? '#a78bfa' : 'rgba(99,102,241,0.45)'}
                  animate={
                    prefersReducedMotion || i !== 5
                      ? undefined
                      : { opacity: [0.7, 1, 0.7] }
                  }
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              );
            })}
          </g>
        </svg>
      )}

      {visualKey === 'portfolio-website' && (
        <svg viewBox="0 0 480 280" className="relative z-10 h-full w-full p-6" fill="none">
          <defs>
            <linearGradient id="webGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <rect x="64" y="38" width="352" height="204" rx="14" fill="#0d0d15" stroke="rgba(255,255,255,0.14)" />
          <line x1="64" y1="70" x2="416" y2="70" stroke="rgba(255,255,255,0.08)" />
          <circle cx="84" cy="54" r="3.5" fill="rgba(255,255,255,0.2)" />
          <circle cx="96" cy="54" r="3.5" fill="rgba(255,255,255,0.2)" />
          <circle cx="108" cy="54" r="3.5" fill="rgba(255,255,255,0.2)" />
          <rect x="292" y="51" width="24" height="5" rx="2.5" fill="#71717a" />
          <rect x="326" y="51" width="24" height="5" rx="2.5" fill="#71717a" />
          <rect x="360" y="48" width="38" height="12" rx="4" fill="#6366f1" fillOpacity="0.85" />

          <rect x="96" y="96" width="96" height="6" rx="3" fill="#818cf8" fillOpacity="0.65" />
          <motion.rect
            x="96"
            y="114"
            width="236"
            height="18"
            rx="5"
            fill="url(#webGrad)"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '96px 123px' }}
          />
          <rect x="96" y="142" width="188" height="7" rx="3.5" fill="#d4d4d8" fillOpacity="0.4" />
          <rect x="96" y="156" width="152" height="7" rx="3.5" fill="#a1a1aa" fillOpacity="0.3" />

          <rect x="96" y="178" width="76" height="22" rx="6" fill="url(#webGrad)" />
          <rect x="182" y="178" width="72" height="22" rx="6" fill="transparent" stroke="rgba(255,255,255,0.22)" />

          <line x1="96" y1="218" x2="384" y2="218" stroke="rgba(255,255,255,0.08)" />
        </svg>
      )}
    </div>
  );
}
