import { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../constants/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('language') || 'en';
    }
    return 'en';
  });

  const [toast, setToast] = useState(null);

  const setLanguage = (lang) => {
    setLanguageState(lang);
  };

  const showToast = (message) => {
    setToast({ message });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.lang = language;
    localStorage.setItem('language', language);
  }, [language]);

  const t = (path) => {
    const keys = path.split('.');
    let result = TRANSLATIONS[language];
    for (const key of keys) {
      if (result && result[key] !== undefined) {
        result = result[key];
      } else {
        // Fallback to English
        let enFallback = TRANSLATIONS['en'];
        for (const fallbackKey of keys) {
          if (enFallback && enFallback[fallbackKey] !== undefined) {
            enFallback = enFallback[fallbackKey];
          } else {
            return path;
          }
        }
        return enFallback;
      }
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl: language === 'ar', toast, showToast }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
