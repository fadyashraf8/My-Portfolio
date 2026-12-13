import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { COPY, LINKS } from '../data/portfolioData';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const t = COPY[lang];
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTarget: sectionId } });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-theme-bg-light/90 dark:bg-theme-bg-dark/90 backdrop-blur-md border-b border-theme-border-light dark:border-theme-border-dark'
          : 'bg-theme-bg-light/70 dark:bg-theme-bg-dark/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display font-extrabold text-xl tracking-tight text-theme-ink-light dark:text-theme-ink-dark hover:text-theme-accent-light dark:hover:text-theme-accent-dark transition-colors min-h-[44px] inline-flex items-center"
        >
          {t.brand.replace('.', '')}
          <span className="text-theme-accent-light dark:text-theme-accent-dark">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-lg text-sm font-medium text-theme-muted-light dark:text-theme-muted-dark hover:text-theme-ink-light dark:hover:text-theme-ink-dark hover:bg-theme-surface-light/60 dark:hover:bg-theme-surface-dark/60 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.controls.langAria}
            className="min-w-[44px] min-h-[44px] px-3 rounded-lg border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/40 dark:bg-theme-surface-dark/40 text-xs font-semibold text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
          >
            {t.controls.langButton}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.controls.themeAria}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-theme-border-light dark:border-theme-border-dark bg-theme-surface-light/40 dark:bg-theme-surface-dark/40 text-theme-ink-light dark:text-theme-ink-dark hover:border-theme-accent-light dark:hover:border-theme-accent-dark transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-theme-accent-dark" />
            ) : (
              <Moon className="w-4 h-4 text-theme-accent-light" />
            )}
          </button>

          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark text-sm font-semibold hover:bg-theme-accent-light dark:hover:bg-theme-accent-dark dark:hover:text-white transition-colors"
          >
            <span>{t.controls.whatsappCta}</span>
            <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.controls.menuCloseAria : t.controls.menuOpenAria}
            aria-expanded={mobileMenuOpen}
            className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-theme-border-light dark:border-theme-border-dark text-theme-ink-light dark:text-theme-ink-dark"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: MOTION_DURATION.snap, ease: MOTION_EASE.snap }}
            className="md:hidden border-b border-theme-border-light dark:border-theme-border-dark bg-theme-bg-light dark:bg-theme-bg-dark px-5 pb-5 pt-2"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {t.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="min-h-[44px] px-3 rounded-lg flex items-center text-base font-medium text-theme-ink-light dark:text-theme-ink-dark hover:bg-theme-surface-light dark:hover:bg-theme-surface-dark"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 min-h-[44px] px-4 rounded-lg inline-flex items-center justify-between bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark text-sm font-semibold"
              >
                <span>{t.controls.whatsappCta}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
