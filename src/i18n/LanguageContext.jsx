import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import translations from './translations';

const STORAGE_KEY = 'sbp_lang';
const DEFAULT_LANG = 'uz';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (key) => translations[lang]?.[key] ?? translations['en']?.[key] ?? key,
    [lang]
  );

  const changeLang = (newLang) => {
    if (translations[newLang]) setLang(newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
