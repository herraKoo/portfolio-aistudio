import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, TranslationData, translations } from '../data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationData;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('language') as Language | null;
        if (saved === 'fi' || saved === 'en') {
          return saved;
        }
      } catch (e) {
        console.error(e);
      }
    }
    return 'fi';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('language', language);
    } catch (e) {
      console.error(e);
    }

    if (language === 'fi') {
      document.title = 'Kimmo Näveri - Portfolio & CV';
    } else {
      document.title = 'Kimmo Näveri - Portfolio & Resume';
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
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
