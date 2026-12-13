import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

const META_BY_LANG = {
  en: {
    title: 'Fady Ashraf — Software Engineer',
    description:
      'Software Engineer turning specs into production web systems and digital products. Selected case studies, workflow, and direct contact.',
  },
  ar: {
    title: 'فادي أشرف — مهندس برمجيات',
    description:
      'مهندس برمجيات يحوّل المواصفات إلى أنظمة ويب ومنتجات رقمية جاهزة للإنتاج. دراسة حالات مختارة، أسلوب العمل، والتواصل المباشر.',
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = localStorage.getItem('portfolio-lang');
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  });

  useEffect(() => {
    const root = document.documentElement;
    const isArabic = lang === 'ar';
    root.lang = lang;
    root.dir = isArabic ? 'rtl' : 'ltr';
    localStorage.setItem('portfolio-lang', lang);

    const meta = META_BY_LANG[lang];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, isRTL: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
