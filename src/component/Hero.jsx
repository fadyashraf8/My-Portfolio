import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, FileText, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COPY, LINKS } from '../data/portfolioData';
import ShippedSpecTicket from './ShippedSpecTicket';

const Hero = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].hero;
  const [copied, setCopied] = useState(false);

  const handleScrollToWork = (e) => {
    e.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(LINKS.email);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <section
      id="hero"
      className="py-10 sm:py-14 lg:py-20 border-b border-theme-border-light dark:border-theme-border-dark"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left / Start: Immediate Identity, Role & Two Direct CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Role + Location */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="font-mono text-xs font-semibold text-theme-accent-light dark:text-theme-accent-dark">
              {t.eyebrow}
            </span>
            <span className="hidden sm:inline text-theme-border-light dark:text-theme-border-dark" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-theme-muted-light dark:text-theme-muted-dark">
              <span className="w-2 h-2 rounded-full bg-theme-shipped-light dark:bg-theme-shipped-dark shrink-0" />
              {t.availability}
            </span>
          </div>

          {/* Core Headline (No tech/framework names) */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight text-theme-ink-light dark:text-theme-ink-dark mt-4">
            {t.headline}
          </h1>

          {/* Positioning Sentence (No tech/framework names) */}
          <p className="text-base sm:text-lg leading-relaxed text-theme-muted-light dark:text-theme-muted-dark mt-4 max-w-xl">
            {t.subline}
          </p>

          {/* 2 Direct CTAs: Hiring (Work + CV) & Freelance (WhatsApp + Copy Email) */}
          <div className="mt-7 flex flex-wrap items-center gap-3 w-full">
            <a
              href="#work"
              onClick={handleScrollToWork}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark text-sm font-semibold inline-flex items-center gap-2 hover:bg-theme-accent-light dark:hover:bg-theme-accent-dark dark:hover:text-white transition-colors"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-lg border border-theme-accent-light/50 dark:border-theme-accent-dark/50 bg-theme-accent-light/10 dark:bg-theme-accent-dark/10 text-theme-accent-light dark:text-theme-accent-dark text-sm font-semibold inline-flex items-center gap-2 hover:bg-theme-accent-light hover:text-white dark:hover:bg-theme-accent-dark dark:hover:text-theme-bg-dark transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.ctaWhatsapp}</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </a>
          </div>

          {/* Quick Secondary Links: CV & Email Copy */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <a
              href={LINKS.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-theme-ink-light dark:text-theme-ink-dark hover:text-theme-accent-light dark:hover:text-theme-accent-dark transition-colors"
            >
              <FileText className="w-4 h-4 text-theme-accent-light dark:text-theme-accent-dark" />
              <span>{t.ctaCv}</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </a>

            <span className="hidden sm:inline text-theme-border-light dark:text-theme-border-dark" aria-hidden="true">
              ·
            </span>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-theme-shipped-light dark:text-theme-shipped-dark" />
                  <span className="text-theme-shipped-light dark:text-theme-shipped-dark font-semibold">
                    {t.copiedEmail}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{LINKS.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right / End: Signature Interactive Ticket */}
        <div className="lg:col-span-5 w-full">
          <ShippedSpecTicket />
        </div>
      </div>
    </section>
  );
};

export default Hero;
