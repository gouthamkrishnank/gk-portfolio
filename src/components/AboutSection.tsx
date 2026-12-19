import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Download } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { downloadPortfolioCv } from '../utils/generateCvPdf';

export function AboutSection() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadPortfolioCv();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3200);
  };

  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-sm font-medium text-indigo-300">01. About Me</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Bridging hardware intuition with intelligent software.
          </h2>
        </motion.div>

        {/* Clean photo-free two-column editorial layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 text-base leading-[1.78] text-zinc-300 lg:col-span-7"
          >
            {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap shrink-0"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>CV Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </>
                )}
              </button>
              <span className="text-xs text-zinc-500" aria-live="polite">
                {downloaded
                  ? 'Saved Goutham_Krishnan_K_CV.pdf to your device.'
                  : 'Generates a clean PDF directly from this portfolio.'}
              </span>
            </div>
          </motion.div>

          {/* Structured profile highlights without photos */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/[0.09] bg-[#0c0c11] p-6 sm:p-8">
              <p className="text-xs font-medium text-zinc-400">Profile Summary</p>
              <div className="mt-5 divide-y divide-white/[0.07]">
                {PORTFOLIO_PROFILE.aboutHighlights.map((fact) => (
                  <div key={fact.label} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-xs text-zinc-500">{fact.label}</p>
                    <p className="mt-1 font-display text-base font-medium text-zinc-100">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
