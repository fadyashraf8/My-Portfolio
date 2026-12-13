import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, Eye, Github, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COPY } from '../data/portfolioData';
import { MOTION_DURATION, MOTION_EASE, SPRING_PILL, usePrefersReducedMotion } from '../lib/motion';
import ArchitectureDiagram from './ArchitectureDiagram';

const CaseStudyDrawer = ({ project, onClose }) => {
  const { lang, isRTL } = useLanguage();
  const t = COPY[lang].work.drawer;
  const prefersReducedMotion = usePrefersReducedMotion();
  const [viewMode, setViewMode] = useState('ui');

  useEffect(() => {
    setViewMode('ui');
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const content = project ? project[lang] : null;

  return (
    <AnimatePresence>
      {project && content && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : MOTION_DURATION.snap }}
            onClick={onClose}
            className="fixed inset-0 bg-theme-ink-light/40 dark:bg-black/70 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 1 } : { x: isRTL ? '-100%' : '100%' }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: isRTL ? '-100%' : '100%' }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: MOTION_DURATION.settle, ease: MOTION_EASE.settle }
            }
            className="relative z-10 w-full max-w-2xl h-full overflow-y-auto bg-theme-bg-light dark:bg-theme-bg-dark border-s border-theme-border-light dark:border-theme-border-dark shadow-2xl flex flex-col"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 px-5 sm:px-8 py-4 bg-theme-bg-light/95 dark:bg-theme-bg-dark/95 backdrop-blur-md border-b border-theme-border-light dark:border-theme-border-dark flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-theme-accent-light dark:text-theme-accent-dark">
                  {project.index} · {content.category}
                </span>
                <h2
                  id="case-study-drawer-title"
                  className="font-display text-xl sm:text-2xl font-bold text-theme-ink-light dark:text-theme-ink-dark"
                >
                  {content.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeAria}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-theme-border-light dark:border-theme-border-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 space-y-6">
              {/* UI | Architecture Segmented Toggle */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div
                  role="tablist"
                  aria-label="Project inspection view"
                  className="inline-flex p-1 rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/70 dark:bg-theme-surface-dark/70"
                >
                  {[
                    { id: 'ui', label: t.uiTab, Icon: Eye },
                    { id: 'arch', label: t.archTab, Icon: Cpu },
                  ].map(({ id, label, Icon }) => {
                    const active = viewMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setViewMode(id)}
                        className={`relative z-10 min-h-[40px] px-3.5 py-1.5 rounded-lg inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ${
                          active
                            ? 'text-theme-ink-light dark:text-theme-ink-dark'
                            : 'text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="drawerStageTab"
                            transition={prefersReducedMotion ? { duration: 0 } : SPRING_PILL}
                            className="absolute inset-0 -z-10 rounded-lg bg-theme-bg-light dark:bg-theme-bg-dark border border-theme-border-light dark:border-theme-border-dark shadow-sm"
                          />
                        )}
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Quick External Links */}
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 rounded-lg bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-theme-accent-light dark:hover:bg-theme-accent-dark dark:hover:text-white transition-colors"
                    >
                      <span>{t.liveBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 rounded-lg border border-theme-border-light dark:border-theme-border-dark text-xs font-semibold inline-flex items-center gap-1.5 hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{t.codeBtn}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Visual Stage */}
              <AnimatePresence mode="wait">
                {viewMode === 'ui' ? (
                  <motion.div
                    key="ui-stage"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: MOTION_DURATION.snap, ease: MOTION_EASE.snap }
                    }
                  >
                    {project.imageLayout === 'dual-mobile' ? (
                      <div className="w-full aspect-[16/10] rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/60 dark:bg-theme-surface-dark/60 p-4 flex items-center justify-center gap-4 sm:gap-6 overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${content.title} home screen`}
                          width="729"
                          height="1440"
                          className="h-full w-auto rounded-xl border border-theme-border-light dark:border-theme-border-dark shadow-md object-contain"
                        />
                        <img
                          src={project.secondaryImage}
                          alt={`${content.title} booking flow screen`}
                          width="648"
                          height="1440"
                          className="h-full w-auto rounded-xl border border-theme-border-light dark:border-theme-border-dark shadow-md object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-full aspect-[16/10] rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/50 dark:bg-theme-surface-dark/50 p-3 sm:p-4 flex items-center justify-center overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${content.title} preview`}
                          width="1200"
                          height="750"
                          className="w-full h-full rounded-lg border border-theme-border-light dark:border-theme-border-dark shadow-sm object-contain"
                        />
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="arch-stage"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: MOTION_DURATION.snap, ease: MOTION_EASE.snap }
                    }
                  >
                    <ArchitectureDiagram project={project} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Role & Period */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/40 dark:bg-theme-surface-dark/40">
                <div>
                  <span className="font-mono text-[11px] text-theme-muted-light dark:text-theme-muted-dark block">
                    {t.roleLabel}
                  </span>
                  <p className="text-sm font-semibold mt-1 text-theme-ink-light dark:text-theme-ink-dark">
                    {content.role}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] text-theme-muted-light dark:text-theme-muted-dark block">
                    {t.periodLabel}
                  </span>
                  <p className="text-sm font-semibold mt-1 text-theme-ink-light dark:text-theme-ink-dark">
                    {content.period}
                  </p>
                </div>
              </div>

              {/* Problem */}
              <div>
                <h3 className="font-mono text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark mb-2">
                  {t.problemLabel}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-theme-ink-light dark:text-theme-ink-dark">
                  {content.problem}
                </p>
              </div>

              {/* Built & Hard Part */}
              <div>
                <h3 className="font-mono text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark mb-2.5">
                  {t.builtLabel}
                </h3>
                <ul className="space-y-2.5">
                  {content.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-theme-muted-light dark:text-theme-muted-dark"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-theme-accent-light dark:bg-theme-accent-dark mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outcome & Next Improvement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-theme-shipped-light/40 dark:border-theme-shipped-dark/40 bg-theme-shipped-light/10 dark:bg-theme-shipped-dark/10">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-theme-shipped-light dark:text-theme-shipped-dark mb-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.resultLabel}</span>
                  </div>
                  <p className="text-sm text-theme-ink-light dark:text-theme-ink-dark">
                    {content.result}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/40 dark:bg-theme-surface-dark/40">
                  <span className="font-mono text-xs font-semibold text-theme-muted-light dark:text-theme-muted-dark block mb-1.5">
                    {t.improveLabel}
                  </span>
                  <p className="text-sm text-theme-muted-light dark:text-theme-muted-dark">
                    {content.improve}
                  </p>
                </div>
              </div>

              {/* Full Stack Chips */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-theme-border-light dark:border-theme-border-dark">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/50 dark:bg-theme-surface-dark/50 text-xs font-mono text-theme-ink-light dark:text-theme-ink-dark"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyDrawer;
