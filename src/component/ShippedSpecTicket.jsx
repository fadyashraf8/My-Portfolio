import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, FileCode2, GitPullRequest, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COPY } from '../data/portfolioData';
import { MOTION_DURATION, MOTION_EASE, SPRING_PILL, usePrefersReducedMotion } from '../lib/motion';

const STEP_ICONS = [FileCode2, GitPullRequest, CheckCircle2];

const ShippedSpecTicket = () => {
  const { lang, isRTL } = useLanguage();
  const t = COPY[lang];
  const tickets = t.tickets;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [ticketIdx, setTicketIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const pointerStartX = useRef(null);

  const activeTicket = tickets[ticketIdx] || tickets[0];
  const currentStep = activeTicket.steps[stepIdx] || activeTicket.steps[0];
  const isShipped = stepIdx === 2;

  const handleTicketSwitch = (idx) => {
    setTicketIdx(idx);
    setStepIdx(0);
  };

  const stepBy = (delta) => {
    setStepIdx((prev) => Math.max(0, Math.min(2, prev + delta)));
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) < 36) return;

    const swipedForward = isRTL ? dx > 0 : dx < 0;
    stepBy(swipedForward ? 1 : -1);
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(isRTL ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(isRTL ? 1 : -1);
    }
  };

  return (
    <div
      className="rounded-2xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/70 dark:bg-theme-surface-dark/80 backdrop-blur-sm p-4 sm:p-5 shadow-sm"
      aria-label={lang === 'ar' ? 'تذكرة البناء التفاعلية' : 'Interactive build specification ticket'}
    >
      {/* Ticket Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-theme-border-light dark:border-theme-border-dark">
        <div className="flex items-center gap-1.5" role="group" aria-label={lang === 'ar' ? 'اختيار المشروع' : 'Select ticket'}>
          {tickets.map((ticket, idx) => {
            const selected = idx === ticketIdx;
            return (
              <button
                key={ticket.id}
                type="button"
                onClick={() => handleTicketSwitch(idx)}
                className={`min-h-[36px] px-2.5 py-1 rounded-md font-mono text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark'
                    : 'text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark'
                }`}
              >
                {ticket.id}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-theme-muted-light dark:text-theme-muted-dark">
          <span
            className={`w-2 h-2 rounded-full ${
              isShipped
                ? 'bg-theme-shipped-light dark:bg-theme-shipped-dark'
                : 'bg-theme-accent-light dark:bg-theme-accent-dark'
            }`}
          />
          {activeTicket.tag}
        </span>
      </div>

      {/* Project Name + Step Indicator */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold text-theme-ink-light dark:text-theme-ink-dark">
          {activeTicket.project}
        </h2>
        {isShipped ? (
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="min-h-[36px] inline-flex items-center gap-1 px-2 text-xs font-medium text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark transition-colors"
            aria-label={lang === 'ar' ? 'إعادة التذكرة للبداية' : 'Reset ticket'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'إعادة' : 'Reset'}</span>
          </button>
        ) : (
          <span className="font-mono text-[11px] text-theme-muted-light dark:text-theme-muted-dark">
            {lang === 'ar' ? 'اضغط أو اسحب' : 'Tap or swipe'}
          </span>
        )}
      </div>

      {/* 3-Step Tactile Segmented Track */}
      <div
        role="tablist"
        aria-label={lang === 'ar' ? 'مراحل التنفيذ' : 'Delivery stages'}
        onKeyDown={handleKeyDown}
        className="mt-3 grid grid-cols-3 gap-1 p-1 rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light/80 dark:bg-theme-bg-dark/70"
      >
        {activeTicket.steps.map((step, idx) => {
          const active = idx === stepIdx;
          const Icon = STEP_ICONS[idx];
          const shippedActive = active && idx === 2;

          return (
            <button
              key={step.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStepIdx(idx)}
              className={`relative min-h-[44px] px-1.5 sm:px-2 py-2 rounded-lg flex items-center justify-center gap-1 text-[11px] sm:text-xs font-semibold transition-colors z-10 ${
                active
                  ? shippedActive
                    ? 'text-white'
                    : 'text-theme-ink-light dark:text-theme-ink-dark'
                  : 'text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="specStepPill"
                  transition={prefersReducedMotion ? { duration: 0 } : SPRING_PILL}
                  className={`absolute inset-0 -z-10 rounded-lg border ${
                    shippedActive
                      ? 'bg-theme-shipped-light dark:bg-theme-shipped-dark border-transparent'
                      : 'bg-theme-surface-light dark:bg-theme-surface-dark border-theme-border-light dark:border-theme-border-dark shadow-sm'
                  }`}
                />
              )}
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Stage Viewport (swipeable with touch-action: pan-y) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        style={{ touchAction: 'pan-y' }}
        className="mt-3 min-h-[146px] rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark p-4 flex flex-col justify-between select-none sm:select-text"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTicket.id}-${currentStep.key}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: MOTION_DURATION.snap, ease: MOTION_EASE.snap }
            }
            className="flex-1 flex flex-col justify-between gap-3"
          >
            {stepIdx === 0 && (
              <>
                <p className="text-sm leading-relaxed text-theme-ink-light dark:text-theme-ink-dark">
                  {currentStep.summary}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-theme-border-light/70 dark:border-theme-border-dark/70">
                  <span className="font-mono text-[11px] text-theme-muted-light dark:text-theme-muted-dark">
                    {lang === 'ar' ? 'الخطوة ١ من ٣' : 'STEP 1 / 3'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStepIdx(1)}
                    className="min-h-[36px] px-3 rounded-md text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark hover:bg-theme-surface-light dark:hover:bg-theme-surface-dark transition-colors"
                  >
                    {lang === 'ar' ? 'تشغيل المراجعة ←' : 'Run review ->'}
                  </button>
                </div>
              </>
            )}

            {stepIdx === 1 && (
              <>
                <ul className="space-y-2">
                  {currentStep.checks.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: isRTL ? 6 : -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: MOTION_DURATION.snap, delay: idx * 0.08, ease: MOTION_EASE.snap }
                      }
                      className="flex items-start gap-2 text-xs sm:text-sm text-theme-ink-light dark:text-theme-ink-dark"
                    >
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-theme-accent-light dark:text-theme-accent-dark" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-2 border-t border-theme-border-light/70 dark:border-theme-border-dark/70">
                  <span className="font-mono text-[11px] text-theme-muted-light dark:text-theme-muted-dark">
                    {lang === 'ar' ? 'الخطوة ٢ من ٣' : 'STEP 2 / 3'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStepIdx(2)}
                    className="min-h-[36px] px-3 rounded-md text-xs font-semibold text-theme-shipped-light dark:text-theme-shipped-dark hover:bg-theme-surface-light dark:hover:bg-theme-surface-dark transition-colors"
                  >
                    {lang === 'ar' ? 'نشر للإنتاج ←' : 'Ship to prod ->'}
                  </button>
                </div>
              </>
            )}

            {stepIdx === 2 && (
              <>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-theme-shipped-light/15 text-theme-shipped-light dark:bg-theme-shipped-dark/15 dark:text-theme-shipped-dark">
                    <span className="w-1.5 h-1.5 rounded-full bg-theme-shipped-light dark:bg-theme-shipped-dark" />
                    {currentStep.status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-theme-muted-light dark:text-theme-muted-dark">
                  {lang === 'ar'
                    ? 'تم اجتياز المراجعة والاختبار والنشر الفعلي بنجاح.'
                    : 'Spec verified, edge cases tested, and live in production.'}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-theme-border-light/70 dark:border-theme-border-dark/70">
                  <span className="font-mono text-[11px] text-theme-muted-light dark:text-theme-muted-dark">
                    {lang === 'ar' ? 'مكتمل ٣/٣' : 'SHIPPED 3 / 3'}
                  </span>
                  <a
                    href={currentStep.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[36px] inline-flex items-center gap-1 px-3 rounded-md text-xs font-semibold bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark hover:bg-theme-accent-light dark:hover:bg-theme-accent-dark dark:hover:text-white transition-colors"
                  >
                    <span>{currentStep.linkLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ShippedSpecTicket;
