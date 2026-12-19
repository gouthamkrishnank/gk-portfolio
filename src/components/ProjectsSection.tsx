import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

type ProjectFilter = 'All' | ProjectItem['category'];

const FILTER_OPTIONS: ProjectFilter[] = ['All', 'Embedded & IoT', 'EV & AI', 'Web'];

function ProjectMedia({
  project,
  className = '',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <ProjectVisual visualKey={project.visualKey} className={className} />;
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!activeProject) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-indigo-300">03. Projects</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Selected engineering &amp; software builds.
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0 ${
                    active
                      ? 'border border-indigo-400/50 bg-indigo-600/20 text-white'
                      : 'border border-white/10 bg-[#0c0c11] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3-column balanced project grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.56,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0c0c11] transition-colors duration-300 hover:border-indigo-400/50"
              >
                {/* Generated AI Project Thumbnail with SVG fallback */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open details for ${project.title}`}
                  className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-[#08080e] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400"
                >
                  <ProjectMedia
                    project={project}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-75"
                  />
                  <span className="absolute right-3 bottom-3 rounded-lg border border-white/15 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    Inspect
                  </span>
                </button>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span>{project.category}</span>
                      <span className="text-zinc-600" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="mt-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                    >
                      <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-indigo-200">
                        {project.title}
                      </h3>
                    </button>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>

                    <p className="mt-5 text-xs leading-relaxed text-zinc-500">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Working GitHub & Live Demo actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={project.liveDemoUrl}
                      onClick={(e) => {
                        if (project.liveDemoUrl === '#contact') {
                          e.preventDefault();
                          setActiveProject(project);
                        }
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0"
                    >
                      <span>{project.liveDemoUrl === '#home' ? 'Live Demo' : 'View Details'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0c12] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-zinc-200 backdrop-blur-sm transition-colors hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#08080e]">
                <ProjectMedia project={activeProject} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span>{activeProject.category}</span>
                  <span className="text-zinc-600" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeProject.year}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {activeProject.description}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="text-xs font-medium text-zinc-400">Key Engineering Highlights</h4>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                    {activeProject.highlights.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-xs text-zinc-500">
                  Stack: {activeProject.technologies.join(' · ')}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.1] whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setActiveProject(null)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                  >
                    <span>Discuss This Build</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
