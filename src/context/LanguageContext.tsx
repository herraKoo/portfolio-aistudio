import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, TranslationData, translations } from '../data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationData;
}

const LANGUAGE_STORAGE_KEY = 'portfolio_language_override';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function detectDeviceLanguage(): Language {
  if (typeof navigator !== 'undefined') {
    try {
      const primary =
        (Array.isArray(navigator.languages) && navigator.languages.length > 0
          ? navigator.languages[0]
          : navigator.language) || '';
      if (primary.trim().toLowerCase().startsWith('fi')) {
        return 'fi';
      }
    } catch (e) {
      console.error(e);
    }
  }
  return 'en';
}

function getInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'fi' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      console.error(e);
    }
  }
  return detectDeviceLanguage();
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    if (language === 'fi') {
      document.title = 'Kimmo Näveri - Portfolio & CV';
    } else {
      document.title = 'Kimmo Näveri - Portfolio & Resume';
    }
  }, [language]);

  // Follow browser language changes if the user hasn't manually chosen a language
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleLanguageChange = () => {
      try {
        const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (stored !== 'fi' && stored !== 'en') {
          setLanguageState(detectDeviceLanguage());
        }
      } catch (e) {
        console.error(e);
      }
    };

    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, []);

  const setLanguage = (lang: Language) => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch (e) {
      console.error(e);
    }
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
