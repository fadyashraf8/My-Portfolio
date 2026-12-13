import React from 'react';
import { FileText, GitCommitHorizontal, ShieldCheck, Sparkles, Terminal, Layers3 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COPY } from '../data/portfolioData';

const PILLAR_ICONS = [FileText, GitCommitHorizontal, ShieldCheck];
const GROUP_ICONS = [Terminal, Sparkles, Layers3];

const ProcessSection = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].process;

  return (
    <section
      id="process"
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

      {/* Part A: 3-Step AI Engineering Workflow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {t.pillars.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[idx] || FileText;
          return (
            <div
              key={pillar.num}
              className="rounded-2xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/45 dark:bg-theme-surface-dark/45 p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark">
                  {pillar.num}
                </span>
                <div className="w-9 h-9 rounded-lg border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark inline-flex items-center justify-center text-theme-ink-light dark:text-theme-ink-dark">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-theme-ink-light dark:text-theme-ink-dark">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-theme-muted-light dark:text-theme-muted-dark mt-2">
                  {pillar.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Part B: Capabilities (No percentage bars, Daily vs AI-assisted) */}
      <div className="mt-10 pt-8 border-t border-theme-border-light/70 dark:border-theme-border-dark/70">
        <h3 className="font-display text-lg sm:text-xl font-bold text-theme-ink-light dark:text-theme-ink-dark mb-5">
          {t.skillsTitle}
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {t.groups.map((group, idx) => {
            const Icon = GROUP_ICONS[idx] || Terminal;
            const isAiGroup = idx === 1;
            return (
              <div
                key={group.title}
                className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                  isAiGroup
                    ? 'border-theme-accent-light/40 dark:border-theme-accent-dark/40 bg-theme-accent-light/[0.04] dark:bg-theme-accent-dark/[0.04]'
                    : 'border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/30 dark:bg-theme-surface-dark/30'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isAiGroup
                          ? 'text-theme-accent-light dark:text-theme-accent-dark'
                          : 'text-theme-ink-light dark:text-theme-ink-dark'
                      }`}
                    />
                    <h4 className="font-display text-base font-bold text-theme-ink-light dark:text-theme-ink-dark">
                      {group.title}
                    </h4>
                  </div>

                  {group.note && (
                    <p className="text-xs leading-relaxed text-theme-muted-light dark:text-theme-muted-dark mt-2">
                      {group.note}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark text-xs font-medium text-theme-ink-light dark:text-theme-ink-dark"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
