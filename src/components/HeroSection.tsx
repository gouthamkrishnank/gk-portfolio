import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Github, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const fullName = PORTFOLIO_PROFILE.fullName;
  const [typedName, setTypedName] = useState(prefersReducedMotion ? fullName : '');
  const [typingDone, setTypingDone] = useState(Boolean(prefersReducedMotion));

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, prefersReducedMotion ? 1 : 0.25]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.18]);

  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion) {
      setTypedName(fullName);
      setTypingDone(true);
      return;
    }

    setTypedName('');
    setTypingDone(false);
    let idx = 0;

    const timer = window.setInterval(() => {
      idx += 1;
      setTypedName(fullName.slice(0, idx));
      if (idx >= fullName.length) {
        window.clearInterval(timer);
        setTypingDone(true);
      }
    }, 52);

    return () => window.clearInterval(timer);
  }, [ready, fullName, prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-x-clip px-6 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-32 lg:pb-20"
    >
      {/* Subtle architectural orbital arc accent behind right side of hero */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scale: orbitScale }}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.25 }}
          className="pointer-events-none absolute top-1/2 -right-40 hidden h-[580px] w-[580px] -translate-y-1/2 items-center justify-center lg:flex"
        >
          <motion.svg
            viewBox="0 0 500 500"
            className="h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="250"
              cy="250"
              r="228"
              fill="none"
              stroke="rgba(129, 140, 248, 0.14)"
              strokeWidth="1"
              strokeDasharray="120 90 40 90"
            />
            <circle
              cx="250"
              cy="250"
              r="182"
              fill="none"
              stroke="rgba(96, 165, 250, 0.1)"
              strokeWidth="1"
              strokeDasharray="60 120"
            />
            <circle cx="250" cy="22" r="3.5" fill="#818cf8" fillOpacity="0.65" />
            <circle cx="250" cy="432" r="2.5" fill="#60a5fa" fillOpacity="0.55" />
          </motion.svg>
        </motion.div>
      )}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={
              ready
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 14, filter: 'blur(6px)' }
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 text-sm font-medium text-indigo-300/95"
          >
            {PORTFOLIO_PROFILE.institution} · {PORTFOLIO_PROFILE.location}
          </motion.p>

          {/* Starts boldly with Goutham's animated name */}
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
            animate={
              ready
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 28, filter: 'blur(10px)' }
            }
            transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.8rem]"
          >
            <span className="inline-flex min-h-[1.12em] items-center">
              <span className="text-accent-gradient">{typedName || '\u00A0'}</span>
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className={`ml-1.5 inline-block h-[0.86em] w-[3px] rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.85)] transition-opacity ${
                    typingDone ? 'animate-pulse opacity-80' : 'opacity-100'
                  }`}
                />
              )}
            </span>
          </motion.h1>

          {/* Animated underline accent bar */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={ready ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 h-[2px] w-28 origin-left rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
          />

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-2xl text-xl leading-relaxed text-zinc-100 sm:text-2xl"
          >
            {PORTFOLIO_PROFILE.heroSubtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PORTFOLIO_PROFILE.heroIntro}
          </motion.p>

          {/* Staggered CTAs with strong tactile motion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_32px_-8px_rgba(99,102,241,0.6)] transition-shadow hover:shadow-[0_16px_38px_-8px_rgba(99,102,241,0.82)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-indigo-400/55 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4 text-indigo-300" />
              <span>Connect</span>
            </motion.a>
            <motion.a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[48px] items-center gap-2 px-3 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-lg whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Full-width discipline strip below the hero */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-8 md:grid-cols-4"
        >
          {PORTFOLIO_PROFILE.heroDisciplines.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.66 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs text-zinc-500">{item.label}</p>
              <p className="mt-1.5 font-display text-base font-medium text-zinc-100">
                {item.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
