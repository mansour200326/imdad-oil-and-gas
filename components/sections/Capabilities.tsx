'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { capabilities } from '@/content/site';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

type Stat = (typeof capabilities.stats)[number];

function formatValue(v: number, stat: Stat) {
  const grouping = (stat as { grouping?: boolean }).grouping !== false;
  return v.toLocaleString('en-US', {
    minimumFractionDigits: stat.decimals,
    maximumFractionDigits: stat.decimals,
    useGrouping: grouping,
  });
}

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => formatValue(0, stat));
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(formatValue(stat.value, stat));
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done.current) return;
        done.current = true;
        const duration = 1600;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(formatValue(stat.value * eased, stat));
          if (p < 1) requestAnimationFrame(tick);
          else setDisplay(formatValue(stat.value, stat));
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stat]);

  return (
    <span ref={ref} className="tabular-nums">
      {stat.prefix}
      {display}
      {stat.suffix}
    </span>
  );
}

export function Capabilities() {
  const { t } = useI18n();

  return (
    <section id="capabilities" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} align="center" />

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/12 bg-gold/[0.06] lg:grid-cols-4">
          {capabilities.stats.map((stat, i) => (
            <Reveal
              key={i}
              delay={i * 110}
              className="flex flex-col items-center gap-3 bg-ink/60 px-5 py-12 text-center"
            >
              <span className="gold-text font-display text-5xl leading-none sm:text-6xl">
                <CountUp stat={stat} />
              </span>
              <span className="max-w-[14ch] text-sm text-cream/55">{t(stat.unit)}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
