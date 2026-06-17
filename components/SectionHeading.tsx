'use client';

import { useI18n } from '@/lib/i18n';
import type { Bi } from '@/content/site';
import { Reveal } from '@/components/Reveal';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'start',
  light = false,
}: {
  eyebrow: Bi;
  title: Bi;
  intro?: Bi;
  align?: 'start' | 'center';
  light?: boolean;
}) {
  const { t } = useI18n();
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-start';
  return (
    <Reveal className={`flex max-w-2xl flex-col ${alignCls} ${align === 'center' ? 'mx-auto' : ''}`}>
      <p className="eyebrow mb-4">{t(eyebrow)}</p>
      <h2
        className={`font-display text-balance text-4xl leading-[1.05] sm:text-5xl md:text-6xl ${
          light ? 'text-cream' : 'text-cream'
        }`}
      >
        {t(title)}
      </h2>
      {intro && <p className="mt-5 max-w-xl text-cream/60">{t(intro)}</p>}
    </Reveal>
  );
}
