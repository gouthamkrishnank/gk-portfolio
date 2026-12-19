import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';

const SOCIAL_ICON: Record<SocialLink['iconKey'], typeof Mail> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
};

/**
 * Direct-links Contact section with NO incoming message form.
 */
export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Ignore silently if clipboard API is unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-indigo-300">05. Connect</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Find my work and profiles online.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            This website does not include an incoming message form. You can explore my code on GitHub, copy my email address, or connect via the links below.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 rounded-2xl border border-white/[0.09] bg-[#0c0c11] p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <p className="text-xs text-zinc-500">Email Address</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="truncate font-display text-base font-medium text-white sm:text-lg">
                  {PORTFOLIO_PROFILE.email}
                </span>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-3 text-xs font-medium text-zinc-200 transition-colors hover:border-indigo-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-xs text-zinc-500">Location</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-zinc-200">
                <MapPin className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.location}</span>
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-xs text-zinc-500">Focus</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {PORTFOLIO_PROFILE.availabilityNote}
              </p>
            </div>
          </motion.div>

          {/* Social Links Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/[0.09] bg-[#0c0c11] p-6 sm:p-8 lg:col-span-6"
          >
            <p className="text-xs text-zinc-500">Profiles &amp; Links</p>
            <div className="mt-4 divide-y divide-white/[0.07]">
              {SOCIAL_LINKS.map((link, idx) => {
                const Icon = SOCIAL_ICON[link.iconKey];
                const isExternal = link.href.startsWith('http');
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 4 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex min-h-[54px] items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                  >
                    <span className="flex items-center gap-3 text-zinc-100">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-indigo-300 transition-colors group-hover:border-indigo-400/45 group-hover:text-indigo-200">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-medium">{link.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 truncate text-xs text-zinc-400 transition-colors group-hover:text-zinc-200">
                      <span className="truncate">{link.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
