'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Bi } from '@/content/site';
import { LANG_STORAGE_KEY as STORAGE_KEY } from '@/lib/langScript';

export type Lang = 'en' | 'ar';

type I18nValue = {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  toggle: () => void;
  setLang: (l: Lang) => void;
  /** pick the active-language string from a bilingual value */
  t: (b: Bi) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  // hydrate from what the inline script already applied to <html>
  useEffect(() => {
    const current = (document.documentElement.getAttribute('data-lang') as Lang) || 'en';
    setLangState(current === 'ar' ? 'ar' : 'en');
  }, []);

  const apply = useCallback((l: Lang) => {
    const dir = l === 'ar' ? 'rtl' : 'ltr';
    const el = document.documentElement;
    el.lang = l;
    el.dir = dir;
    el.setAttribute('data-lang', l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = useCallback(
    (l: Lang) => {
      setLangState(l);
      apply(l);
    },
    [apply],
  );

  const toggle = useCallback(() => {
    setLangState((prev) => {
      const next = prev === 'en' ? 'ar' : 'en';
      apply(next);
      return next;
    });
  }, [apply]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      isRTL: lang === 'ar',
      toggle,
      setLang,
      t: (b: Bi) => (lang === 'ar' ? b.ar : b.en),
    }),
    [lang, toggle, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within <I18nProvider>');
  return ctx;
}
