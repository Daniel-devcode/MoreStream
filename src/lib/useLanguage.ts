import { useState, useEffect, useCallback } from 'react';

export type LanguageType = 'Português' | 'English' | 'Español';

// Custom event to synchronize language changes across all hook instances instantly
const LANG_CHANGE_EVENT = 'morestream-lang-change';

export function getStoredLanguage(): LanguageType {
  try {
    const stored = localStorage.getItem('user_language');
    if (stored === 'English' || stored === 'Español' || stored === 'Português') {
      return stored as LanguageType;
    }
  } catch {
    // Ignore localStorage access issues
  }
  return 'Português';
}

export function useLanguage() {
  const [language, setLanguage] = useState<LanguageType>(getStoredLanguage);

  useEffect(() => {
    const handleLanguageChange = (e: Event) => {
      const customEvent = e as CustomEvent<LanguageType>;
      if (customEvent.detail) {
        setLanguage(customEvent.detail);
      }
    };

    window.addEventListener(LANG_CHANGE_EVENT, handleLanguageChange);
    return () => {
      window.removeEventListener(LANG_CHANGE_EVENT, handleLanguageChange);
    };
  }, []);

  const changeLanguage = useCallback((newLang: LanguageType) => {
    try {
      localStorage.setItem('user_language', newLang);
    } catch {
      // Ignore localStorage access issues
    }
    
    // Set state locally
    setLanguage(newLang);

    // Dispatch global event so all instances update immediately
    const event = new CustomEvent<LanguageType>(LANG_CHANGE_EVENT, { detail: newLang });
    window.dispatchEvent(event);
  }, []);

  return { language, changeLanguage };
}
