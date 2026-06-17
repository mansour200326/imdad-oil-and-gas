'use client';

import { useI18n } from '@/lib/i18n';
import { flow } from '@/content/site';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { DropMark } from '@/components/DropMark';

export function Flow() {
  const { t } = useI18n();

  return (
    <section id="flow" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={flow.eyebrow} title={flow.title} intro={flow.intro} />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-gold/12 bg-gold/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {flow.stages.map((stage, i) => (
            <Reveal
              key={stage.n}
              delay={i * 120}
              className="group relative flex min-h-[230px] flex-col justify-between bg-panel/60 p-7 transition-colors duration-500 hover:bg-panel"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl text-gold/30 transition-colors duration-500 group-hover:text-gold/70">
                  {stage.n}
                </span>
                <DropMark size={16} className="opacity-40 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-cream">{t(stage.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/55">{t(stage.body)}</p>
              </div>
              {/* connecting arrow between stages */}
              {i < flow.stages.length - 1 && (
                <span className="pointer-events-none absolute end-0 top-1/2 hidden h-px w-6 -translate-y-1/2 translate-x-1/2 bg-gold/30 lg:block" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
