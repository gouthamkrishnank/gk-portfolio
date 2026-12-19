import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Braces,
  CircuitBoard,
  Coffee,
  Cpu,
  GitBranch,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolio';

const ICON_MAP: Record<SkillItem['iconKey'], typeof Terminal> = {
  terminal: Terminal,
  cpu: Cpu,
  coffee: Coffee,
  braces: Braces,
  layers: Layers,
  circuit: CircuitBoard,
  activity: Activity,
  git: GitBranch,
  wrench: Wrench,
};

type FilterOption = 'All' | SkillCategory;

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filterTabs: FilterOption[] = ['All', ...SKILL_CATEGORIES];
  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-indigo-300">02. Technical Skills</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Focused engineering tools &amp; foundations.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Filter across programming, hardware, and simulation skills.
          </p>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {filterTabs.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <motion.button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedCategory(tab)}
                className={`relative min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0 ${
                  active
                    ? 'border border-indigo-400/55 bg-indigo-600/20 text-white shadow-[0_0_24px_-8px_rgba(99,102,241,0.65)]'
                    : 'border border-white/10 bg-[#0c0c11] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                }`}
              >
                {tab}
              </motion.button>
            );
          })}
        </div>

        {/* Skills Card Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const Icon = ICON_MAP[skill.iconKey];
              return (
                <motion.article
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  whileHover={{ y: -5, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.045, 0.3),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0c0c11] p-6 transition-colors duration-200 hover:border-indigo-400/45 hover:bg-[#11111b]"
                >
                  {/* Subtle hover top accent glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-indigo-300 transition-all duration-200 group-hover:scale-105 group-hover:border-indigo-400/40 group-hover:text-indigo-200">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-zinc-400">
                        {skill.level}%
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-medium text-white">
                      {skill.name}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">{skill.category}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{skill.detail}</p>
                  </div>

                  {/* Compositor-only spring-feel scaleX animated progress bar */}
                  <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.95,
                        delay: 0.1 + Math.min(idx * 0.04, 0.28),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]"
                    />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Core Personal Strengths Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PORTFOLIO_PROFILE.coreStrengths.map((strength, idx) => (
            <motion.div
              key={strength.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="font-display text-base font-medium text-white">{strength.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{strength.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
