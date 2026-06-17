'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { nav, brand, hero } from '@/content/site';
import { DropMark } from '@/components/DropMark';
import { LangToggle } from '@/components/LangToggle';
import { scrollToId } from '@/components/Providers';

export function Header() {
  const { t, isRTL } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // lock body scroll behind the mobile menu
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        scrolled
          ? 'border-b border-gold/15 bg-ink/80 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="container-x flex h-[68px] items-center justify-between">
        <button
          onClick={() => go('hero')}
          className="flex items-center gap-2.5"
          aria-label={`${brand.name} — ${t(hero.scroll)}`}
        >
          <DropMark size={20} />
          <span className="flex flex-col leading-none">
            <span className="latin-lock text-lg font-semibold tracking-wide text-cream">
              {brand.name}
            </span>
            <span className="font-body-ar text-[10px] tracking-wide text-gold/80" lang="ar">
              {brand.tagline.ar}
            </span>
          </span>
        </button>

        {/* desktop nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {nav.slice(1, 6).map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="text-sm text-cream/70 transition-colors duration-300 hover:text-gold-light"
            >
              {t(item.label)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LangToggle />
          <button
            onClick={() => go('contact')}
            className="hidden rounded-full bg-gold px-5 py-2 text-sm font-medium text-ink transition-colors duration-300 hover:bg-gold-light sm:inline-flex"
            data-cursor="hot"
          >
            {t(hero.ctaPrimary)}
          </button>

          {/* mobile menu button */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            data-cursor="hot"
          >
            <span
              className={`h-px w-6 bg-cream transition-all duration-300 ${open ? 'translate-y-[6px] rotate-45' : ''}`}
            />
            <span className={`h-px w-6 bg-cream transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span
              className={`h-px w-6 bg-cream transition-all duration-300 ${open ? '-translate-y-[6px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ink/97 backdrop-blur-lg transition-all duration-500 ease-luxe md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ paddingTop: 88 }}
      >
        <nav className="container-x flex flex-col gap-1" aria-label="Mobile">
          {nav.map((item, i) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="border-b border-gold/10 py-4 text-start font-display text-3xl text-cream/90"
              style={{
                textAlign: isRTL ? 'right' : 'left',
                transitionDelay: `${i * 40}ms`,
              }}
            >
              {t(item.label)}
            </button>
          ))}
          <a
            href={`mailto:${brand.email}`}
            className="mt-6 inline-flex w-fit rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink"
          >
            {t(hero.ctaPrimary)}
          </a>
        </nav>
      </div>
    </header>
  );
}
