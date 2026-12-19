import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';

const SOCIAL_ICON: Record<SocialLink['iconKey'], typeof Mail> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
};

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#050507] px-6 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-white">
              {PORTFOLIO_PROFILE.fullName}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{PORTFOLIO_PROFILE.tagline}</p>
          </div>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((link) => {
              const Icon = SOCIAL_ICON[link.iconKey];
              const isExternal = link.href.startsWith('http');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.fullName}. Built with care for accessibility and performance.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
