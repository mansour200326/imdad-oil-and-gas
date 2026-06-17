'use client';

import { useCallback, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useI18n } from '@/lib/i18n';
import { brand, hero } from '@/content/site';
import { HeroVisual } from '@/components/hero/HeroVisual';
import { MagneticButton } from '@/components/MagneticButton';
import { scrollToId } from '@/components/Providers';
import { useReducedMotion } from '@/lib/hooks';

export function Hero() {
  const { t, isRTL } = useI18n();
  const reduced = useReducedMotion();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  // wordmark "resolves out of the reflection" when the drop lands
  const onImpact = useCallback(() => {
    setRevealed(true);
    if (reduced) return;
    const el = wordmarkRef.current;
    if (el) {
      gsap.fromTo(
        el.querySelectorAll('[data-rise]'),
        { yPercent: 60, opacity: 0, filter: 'blur(14px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.5,
          ease: 'power3.out',
          stagger: 0.12,
        },
      );
    }
    if (copyRef.current) {
      gsap.fromTo(
        copyRef.current.querySelectorAll('[data-stagger]'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.45 },
      );
    }
  }, [reduced]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden"
    >
      {/* the molten-gold pool */}
      <HeroVisual onImpact={onImpact} />

      {/* ink veil for legibility over the pool */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/65 via-transparent to-ink" />
      <div className="pointer-events-none absolute inset-0 bg-ink/20" />

      <div className="container-x relative z-10 flex flex-col items-center pt-24 text-center">
        {/* eyebrow */}
        <p
          className="eyebrow mb-7"
          style={{ opacity: revealed || reduced ? 1 : 0, transition: 'opacity 1.2s ease' }}
        >
          {t(hero.eyebrow)}
        </p>

        {/* the wordmark — resolves out of the reflection */}
        <div ref={wordmarkRef} className="relative select-none" aria-label={`${brand.name} — ${brand.nameAr}`}>
          <h1 className="sr-only">
            {brand.name} — {brand.nameAr} — {t(hero.headline)} {t(hero.headline2)}
          </h1>
          <div
            data-rise
            className="latin-lock bg-gradient-to-b from-cream via-gold-light to-gold bg-clip-text text-transparent"
            style={{
              fontSize: 'clamp(4.5rem, 18vw, 13rem)',
              lineHeight: 0.9,
              letterSpacing: '0.04em',
              opacity: reduced ? 1 : 0,
            }}
            aria-hidden="true"
          >
            {brand.name}
          </div>
          <div
            data-rise
            className="font-display-ar -mt-2 bg-gradient-to-b from-gold-light to-gold bg-clip-text text-transparent"
            lang="ar"
            dir="rtl"
            style={{ fontSize: 'clamp(2rem, 8vw, 5.5rem)', opacity: reduced ? 1 : 0 }}
            aria-hidden="true"
          >
            {brand.nameAr}
          </div>
        </div>

        {/* tagline + sub + CTAs */}
        <div ref={copyRef} className="mt-8 flex max-w-2xl flex-col items-center">
          <p
            data-stagger
            className="eyebrow mb-6 !tracking-[0.3em] text-cream/60"
            style={{ opacity: reduced ? 1 : 0 }}
            lang={isRTL ? 'ar' : 'en'}
          >
            {isRTL ? brand.tagline.ar : `${brand.name} — ${brand.tagline.en}`}
          </p>
          <p
            data-stagger
            className="mb-9 text-balance text-base leading-relaxed text-cream/75 sm:text-lg"
            style={{ opacity: reduced ? 1 : 0 }}
          >
            {t(hero.sub)}
          </p>
          <div data-stagger className="flex flex-wrap items-center justify-center gap-4" style={{ opacity: reduced ? 1 : 0 }}>
            <MagneticButton onClick={() => scrollToId('contact')} variant="gold">
              {t(hero.ctaPrimary)}
            </MagneticButton>
            <MagneticButton onClick={() => scrollToId('flow')} variant="ghost">
              {t(hero.ctaSecondary)}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => scrollToId('flow')}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-cream/45 transition-colors hover:text-gold-light"
        aria-label={t(hero.ctaSecondary)}
      >
        {t(hero.scroll)}
        <span className="block h-9 w-px overflow-hidden bg-gold/20">
          <span className="block h-3 w-px animate-[scrollcue_1.8s_ease-in-out_infinite] bg-gold-light" />
        </span>
      </button>

      <style jsx global>{`
        @keyframes scrollcue {
          0% { transform: translateY(-12px); }
          50% { transform: translateY(24px); }
          100% { transform: translateY(-12px); }
        }
      `}</style>
    </section>
  );
}
