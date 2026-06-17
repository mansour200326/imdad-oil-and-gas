'use client';

import { useI18n } from '@/lib/i18n';

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, toggle } = useI18n();
  return (
    <button
      type="button"
      onClick={toggle}
      className={`group inline-flex items-center gap-1.5 text-xs font-medium tracking-widest ${className}`}
      aria-label={lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
      data-cursor="hot"
    >
      <span className={lang === 'en' ? 'text-gold-light' : 'text-cream/45'}>EN</span>
      <span className="text-gold/40">/</span>
      <span className={lang === 'ar' ? 'text-gold-light' : 'text-cream/45'} lang="ar">
        ع
      </span>
    </button>
  );
}
