import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COPY, LINKS } from '../data/portfolioData';

const ContactSection = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].contact;
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 py-14 sm:py-20">
      {/* Section Header */}
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark">
          {t.eyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-theme-ink-light dark:text-theme-ink-dark mt-2">
          {t.heading}
        </h2>
      </div>

      {/* Dual-Audience Direct Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Freelance / Clients Card */}
        <div className="rounded-2xl border border-theme-accent-light/40 dark:border-theme-accent-dark/40 bg-theme-accent-light/[0.04] dark:bg-theme-accent-dark/[0.04] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-theme-ink-light dark:text-theme-ink-dark">
              {t.freelanceTitle}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-theme-muted-light dark:text-theme-muted-dark mt-2">
              {t.freelanceDesc}
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-5 rounded-xl bg-theme-accent-light dark:bg-theme-accent-dark text-white dark:text-theme-bg-dark font-semibold text-sm inline-flex items-center justify-between hover:opacity-95 transition-opacity"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappBtn}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </a>

            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark">
              <a
                href="tel:+201279673566"
                dir="ltr"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-medium text-theme-ink-light dark:text-theme-ink-dark hover:text-theme-accent-light dark:hover:text-theme-accent-dark transition-colors"
              >
                <Phone className="w-4 h-4 text-theme-accent-light dark:text-theme-accent-dark shrink-0" />
                <span>{LINKS.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(LINKS.phoneDisplay, 'phone')}
                className="min-h-[36px] px-2.5 rounded-md border border-theme-border-light dark:border-theme-border-dark text-xs font-medium inline-flex items-center gap-1 text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark transition-colors"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-theme-shipped-light dark:text-theme-shipped-dark" />
                    <span className="text-theme-shipped-light dark:text-theme-shipped-dark">{t.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Hiring Teams Card */}
        <div className="rounded-2xl border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/45 dark:bg-theme-surface-dark/45 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-theme-ink-light dark:text-theme-ink-dark">
              {t.hiringTitle}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-theme-muted-light dark:text-theme-muted-dark mt-2">
              {t.hiringDesc}
            </p>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={LINKS.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 rounded-xl bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark font-semibold text-sm inline-flex items-center justify-between hover:bg-theme-accent-light dark:hover:bg-theme-accent-dark dark:hover:text-white transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span>{t.cvBtn}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>

              <a
                href={`mailto:${LINKS.email}`}
                className="min-h-[48px] px-4 rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark font-semibold text-sm text-theme-ink-light dark:text-theme-ink-dark inline-flex items-center justify-between hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="w-4 h-4 text-theme-accent-light dark:text-theme-accent-dark" />
                  <span>{t.emailBtn}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 rounded-xl border border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-mono text-theme-muted-light dark:text-theme-muted-dark truncate" dir="ltr">
                  {LINKS.email}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(LINKS.email, 'email')}
                  className="min-h-[36px] px-2 rounded-md border border-theme-border-light dark:border-theme-border-dark text-xs font-medium inline-flex items-center gap-1 text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark transition-colors shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-theme-shipped-light dark:text-theme-shipped-dark" />
                      <span className="text-theme-shipped-light dark:text-theme-shipped-dark">{t.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-theme-border-light dark:border-theme-border-dark text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark hover:text-theme-accent-light dark:hover:text-theme-accent-dark transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-theme-border-light dark:border-theme-border-dark text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark hover:text-theme-accent-light dark:hover:text-theme-accent-dark transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
