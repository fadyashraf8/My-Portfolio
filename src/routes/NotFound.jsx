import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../component/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { COPY } from '../data/portfolioData';

const NotFound = () => {
  const { lang } = useLanguage();
  const t = COPY[lang].notFound;

  return (
    <div className="min-h-screen flex flex-col bg-theme-bg-light text-theme-ink-light dark:bg-theme-bg-dark dark:text-theme-ink-dark arch-grid">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 flex flex-col items-start justify-center py-20">
        <span className="font-mono text-sm font-semibold text-theme-accent-light dark:text-theme-accent-dark">
          {t.code}
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3">
          {t.title}
        </h1>
        <p className="text-theme-muted-light dark:text-theme-muted-dark mt-3 max-w-md">
          {t.desc}
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-lg bg-theme-ink-light text-theme-bg-light dark:bg-theme-ink-dark dark:text-theme-bg-dark text-sm font-semibold hover:bg-theme-accent-light dark:hover:bg-theme-accent-dark dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.backHome}</span>
        </Link>
      </main>
    </div>
  );
};

export default NotFound;
