import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Wrench } from 'lucide-react';
import { TIMELINE_ITEMS, type TimelineItem } from '../data/portfolio';

const TYPE_ICON: Record<TimelineItem['type'], typeof GraduationCap> = {
  Education: GraduationCap,
  Experience: Briefcase,
  Internship: Wrench,
  Certification: Award,
};

export function TimelineSection() {
  const prefersReducedMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-indigo-300">04. Experience &amp; Education</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Academic path, hands-on practice, and milestones.
          </h2>
        </motion.div>

        <div ref={listRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Static rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-white/10 sm:left-[15px]"
          />
          {/* Scroll-linked animated accent rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReducedMotion ? 1 : lineScale }}
            className="absolute top-2 bottom-2 left-[11px] w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-blue-500 via-indigo-500 to-violet-500 sm:left-[15px]"
          />

          <div className="space-y-10">
            {TIMELINE_ITEMS.map((item, idx) => {
              const Icon = TYPE_ICON[item.type];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-400/50 bg-[#050507] text-indigo-300 sm:-left-12 sm:h-8 sm:w-8"
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>

                  <div className="rounded-2xl border border-white/[0.09] bg-[#0c0c11] p-6 transition-colors duration-200 hover:border-indigo-400/35 sm:p-7">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="text-indigo-300">{item.type}</span>
                        <span className="text-zinc-600" aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-zinc-400">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">{item.organization}</p>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-sm text-zinc-300">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400/80"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
