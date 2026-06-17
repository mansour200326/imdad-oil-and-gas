'use client';

import { useI18n } from '@/lib/i18n';
import { about } from '@/content/site';
import { Reveal } from '@/components/Reveal';
import { DropMark } from '@/components/DropMark';

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="container-x grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="flex flex-col">
          <p className="eyebrow mb-4">{t(about.eyebrow)}</p>
          <h2 className="font-display text-balance text-4xl leading-[1.06] text-cream sm:text-5xl md:text-[3.4rem]">
            {t(about.title)}
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/65">{t(about.body)}</p>
        </Reveal>

        <Reveal delay={150} className="flex flex-col divide-y divide-gold/12 border-t border-gold/12">
          {about.points.map((point) => (
            <div key={point.title.en} className="group flex gap-5 py-6">
              <DropMark size={18} className="mt-1 shrink-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
              <div>
                <h3 className="font-display text-2xl text-cream">{t(point.title)}</h3>
                <p className="mt-1 text-sm text-cream/55">{t(point.body)}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
