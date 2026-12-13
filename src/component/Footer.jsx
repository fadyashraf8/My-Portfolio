import React, { useEffect, useState } from 'react';
import { ArrowUp, Clock, Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { COPY } from '../data/portfolioData';

const Footer = () => {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const t = COPY[lang];
  const [cairoTime, setCairoTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const formatter = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
        timeZone: 'Africa/Cairo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setCairoTime(formatter.format(new Date()));
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, [lang]);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light/90 dark:bg-theme-bg-dark/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Cairo Live Time */}
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/40 dark:bg-theme-surface-dark/40 text-xs font-mono text-theme-muted-light dark:text-theme-muted-dark">
          <Clock className="w-3.5 h-3.5 text-theme-accent-light dark:text-theme-accent-dark shrink-0" />
          <span>
            {t.contact.cairoLabel}: {cairoTime || '--:--'}
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs sm:text-sm text-theme-muted-light dark:text-theme-muted-dark text-center">
          &copy; {new Date().getFullYear()} {t.contact.copyright}
        </p>

        {/* Repeat Quick Controls + Back to Top */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.controls.langAria}
            className="min-w-[44px] min-h-[44px] px-3 rounded-lg border border-theme-border-light dark:border-theme-border-dark text-xs font-semibold text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
          >
            {t.controls.langButton}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.controls.themeAria}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-theme-border-light dark:border-theme-border-dark text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-theme-accent-dark" />
            ) : (
              <Moon className="w-4 h-4 text-theme-accent-light" />
            )}
          </button>

          <button
            type="button"
            onClick={handleScrollTop}
            aria-label={t.contact.toTop}
            className="min-h-[44px] px-4 rounded-lg border border-theme-border-light dark:border-theme-border-dark text-xs font-semibold inline-flex items-center gap-1.5 text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
          >
            <span>{t.contact.toTop}</span>
            <ArrowUp className="w-3.5 h-3.5 text-theme-accent-light dark:text-theme-accent-dark" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
