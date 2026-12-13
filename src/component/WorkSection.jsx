import React from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES, COPY, SIBLING_LIVE_SITES } from '../data/portfolioData';

const WorkSection = ({ onSelectProject }) => {
  const { lang } = useLanguage();
  const t = COPY[lang].work;

  return (
    <section
      id="work"
      className="scroll-mt-16 py-14 sm:py-20 border-b border-theme-border-light dark:border-theme-border-dark"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-theme-ink-light dark:text-theme-ink-dark mt-2">
            {t.heading}
          </h2>
        </div>
        <p className="text-sm sm:text-base text-theme-muted-light dark:text-theme-muted-dark max-w-md">
          {t.subtitle}
        </p>
      </div>

      {/* 4 Flagship Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CASE_STUDIES.map((project) => {
          const item = project[lang];
          return (
            <article
              key={project.slug}
              className="group rounded-2xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/40 dark:bg-theme-surface-dark/40 overflow-hidden flex flex-col justify-between hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
            >
              <div>
                {/* Visual Thumbnail Stage */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project.slug)}
                  aria-label={`${t.inspectBtn}: ${item.title}`}
                  className="w-full block text-start focus-visible:outline-none"
                >
                  {project.imageLayout === 'dual-mobile' ? (
                    <div className="w-full aspect-[16/10] bg-theme-surface-light dark:bg-theme-surface-dark border-b border-theme-border-light dark:border-theme-border-dark p-4 flex items-center justify-center gap-4 overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${item.title} home screen`}
                        loading="lazy"
                        width="729"
                        height="1440"
                        className="h-full w-auto rounded-lg border border-theme-border-light dark:border-theme-border-dark shadow-sm object-contain group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <img
                        src={project.secondaryImage}
                        alt={`${item.title} booking step screen`}
                        loading="lazy"
                        width="648"
                        height="1440"
                        className="h-full w-auto rounded-lg border border-theme-border-light dark:border-theme-border-dark shadow-sm object-contain group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="w-full aspect-[16/10] bg-theme-surface-light dark:bg-theme-surface-dark border-b border-theme-border-light dark:border-theme-border-dark p-3 sm:p-4 flex items-center justify-center overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${item.title} screenshot`}
                        loading="lazy"
                        width="1200"
                        height="750"
                        className="w-full h-full rounded-lg border border-theme-border-light dark:border-theme-border-dark shadow-sm object-contain group-hover:scale-[1.015] transition-transform duration-300"
                      />
                    </div>
                  )}
                </button>

                {/* Card Copy */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-theme-muted-light dark:text-theme-muted-dark">
                    <span className="text-theme-accent-light dark:text-theme-accent-dark font-semibold">
                      {project.index}
                    </span>
                    <span className="truncate">{item.category}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-theme-ink-light dark:text-theme-ink-dark mt-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-theme-muted-light dark:text-theme-muted-dark mt-2 leading-relaxed">
                    {item.outcomeLine}
                  </p>

                  {/* Top 4 stack chips */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light/70 dark:bg-theme-bg-dark/70 text-[11px] font-mono text-theme-muted-light dark:text-theme-muted-dark"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-theme-border-light/60 dark:border-theme-border-dark/60 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.slug)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-theme-ink-light dark:text-theme-ink-dark hover:text-theme-accent-light dark:hover:text-theme-accent-dark transition-colors"
                >
                  <Layers className="w-4 h-4 text-theme-accent-light dark:text-theme-accent-dark" />
                  <span>{t.inspectBtn}</span>
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3 inline-flex items-center gap-1 text-xs font-semibold text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark transition-colors"
                  >
                    <span>{t.drawer.liveBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Sibling Production Sites Strip */}
      <div className="mt-8 p-4 sm:p-5 rounded-2xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/30 dark:bg-theme-surface-dark/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="font-mono text-xs font-semibold text-theme-muted-light dark:text-theme-muted-dark">
          {t.alsoShippedTitle}
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          {SIBLING_LIVE_SITES.map((site) => (
            <a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-3.5 rounded-lg border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark text-xs font-mono font-semibold text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark hover:text-theme-accent-light dark:hover:text-theme-accent-dark inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{site.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
