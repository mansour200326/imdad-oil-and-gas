'use client';

import { useI18n } from '@/lib/i18n';
import { cta, brand } from '@/content/site';
import { Reveal } from '@/components/Reveal';
import { MagneticButton } from '@/components/MagneticButton';
import { DropMark } from '@/components/DropMark';

export function QuoteCTA() {
  const { t } = useI18n();

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-gold/20 bg-gradient-to-b from-panel to-ink px-7 py-20 text-center sm:px-16">
          {/* ambient glow */}
          <div
            className="pointer-events-none absolute inset-x-0 -top-1/3 mx-auto h-[120%] w-[120%] opacity-50"
            style={{
              background:
                'radial-gradient(50% 40% at 50% 30%, rgba(200,144,47,0.22), transparent 70%)',
            }}
          />
          <div className="relative flex flex-col items-center">
            <DropMark size={34} className="mb-6" />
            <p className="eyebrow mb-4">{t(cta.eyebrow)}</p>
            <h2 className="font-display text-balance text-4xl leading-tight text-cream sm:text-6xl">
              {t(cta.title)}
            </h2>
            <p className="mt-5 max-w-xl text-cream/65">{t(cta.body)}</p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton href={`mailto:${brand.email}`} variant="gold">
                {t(cta.button)}
              </MagneticButton>
              <MagneticButton href={`tel:${brand.phoneHref}`} variant="ghost">
                {brand.phone}
              </MagneticButton>
            </div>

            <a
              href={`mailto:${brand.email}`}
              className="mt-7 text-sm tracking-wide text-gold/70 underline-offset-4 transition-colors hover:text-gold-light hover:underline"
            >
              {brand.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
