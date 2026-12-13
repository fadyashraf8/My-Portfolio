import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronDown, ExternalLink, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COPY, EXPERIENCE_DATA } from '../data/portfolioData';
import { MOTION_DURATION, MOTION_EASE, usePrefersReducedMotion } from '../lib/motion';

const ExperienceSection = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].experience;
  const prefersReducedMotion = usePrefersReducedMotion();
  const [expandedId, setExpandedId] = useState(EXPERIENCE_DATA[0].id);

  return (
    <section
      id="experience"
      className="scroll-mt-16 py-14 sm:py-20 border-b border-theme-border-light dark:border-theme-border-dark"
    >
      {/* Section Header */}
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark">
          {t.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-theme-ink-light dark:text-theme-ink-dark mt-2">
          {t.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Expandable Career Timeline */}
        <div className="lg:col-span-8 space-y-3">
          {EXPERIENCE_DATA.map((exp) => {
            const isOpen = expandedId === exp.id;
            const panelId = `exp-panel-${exp.id}`;

            return (
              <div
                key={exp.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-theme-accent-light/60 dark:border-theme-accent-dark/60 bg-theme-surface-light/60 dark:bg-theme-surface-dark/60'
                    : 'border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/25 dark:bg-theme-surface-dark/25 hover:border-theme-muted-light/50 dark:hover:border-theme-muted-dark/50'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setExpandedId(isOpen ? null : exp.id)}
                  className="w-full min-h-[64px] p-5 sm:p-6 text-start flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-theme-muted-light dark:text-theme-muted-dark shrink-0 sm:w-40">
                      <Calendar className="w-3.5 h-3.5 text-theme-accent-light dark:text-theme-accent-dark shrink-0" />
                      <span>{exp.period[lang]}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-theme-ink-light dark:text-theme-ink-dark">
                        {exp.role[lang]}
                      </h3>
                      <p className="text-sm font-medium text-theme-muted-light dark:text-theme-muted-dark">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="text-xs text-theme-muted-light dark:text-theme-muted-dark">
                      {exp.location[lang]}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: MOTION_DURATION.snap, ease: MOTION_EASE.snap }
                      }
                      className="w-8 h-8 rounded-lg border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark inline-flex items-center justify-center shrink-0"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: MOTION_DURATION.settle, ease: MOTION_EASE.settle }
                      }
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-theme-border-light/70 dark:border-theme-border-dark/70 space-y-4">
                        <ul className="space-y-2">
                          {exp.points[lang].map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-theme-muted-light dark:text-theme-muted-dark"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-theme-accent-light dark:bg-theme-accent-dark mt-2 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.links.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {exp.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[36px] px-2.5 rounded-md border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark inline-flex items-center gap-1 text-xs font-mono font-semibold text-theme-accent-light dark:text-theme-accent-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
                              >
                                <span>{link.label}</span>
                                <ExternalLink className="w-3 h-3 rtl:-scale-x-100" />
                              </a>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {exp.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-md border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light/70 dark:bg-theme-bg-dark/70 text-[11px] font-mono text-theme-ink-light dark:text-theme-ink-dark"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Education Card */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/40 dark:bg-theme-surface-dark/40 flex flex-col gap-3">
          <div className="w-10 h-10 rounded-lg border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark inline-flex items-center justify-center text-theme-accent-light dark:text-theme-accent-dark shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono text-xs font-semibold text-theme-muted-light dark:text-theme-muted-dark block">
              {t.educationLabel}
            </span>
            <p className="font-display text-base sm:text-lg font-bold text-theme-ink-light dark:text-theme-ink-dark mt-1 leading-snug">
              {t.education}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
