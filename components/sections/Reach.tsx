'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useI18n } from '@/lib/i18n';
import { reach } from '@/content/site';
import { SectionHeading } from '@/components/SectionHeading';

const HUB = { x: 50, y: 62 };

export function Reach() {
  const { t, isRTL } = useI18n();
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const routes = Array.from(svg.querySelectorAll<SVGPathElement>('[data-route]'));
    const dots = Array.from(svg.querySelectorAll<SVGCircleElement>('[data-node]'));
    const labels = Array.from(svg.querySelectorAll<SVGGElement>('[data-label]'));

    if (reduced) {
      routes.forEach((r) => (r.style.strokeDashoffset = '0'));
      gsap.set([...dots, ...labels], { opacity: 1 });
      return;
    }

    routes.forEach((r) => {
      const len = r.getTotalLength();
      r.style.strokeDasharray = `${len}`;
      r.style.strokeDashoffset = `${len}`;
    });
    gsap.set([...dots, ...labels], { opacity: 0 });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const tl = gsap.timeline();
        routes.forEach((r, i) => {
          tl.to(r, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, i * 0.18);
          tl.to(dots[i], { opacity: 1, duration: 0.3 }, i * 0.18 + 0.8);
          tl.to(labels[i], { opacity: 1, duration: 0.4 }, i * 0.18 + 0.9);
        });
      },
      { threshold: 0.3 },
    );
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  return (
    <section id="reach" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading eyebrow={reach.eyebrow} title={reach.title} intro={reach.intro} align="center" />

        <div className="mt-14 overflow-hidden rounded-2xl border border-gold/12 bg-panel/40">
          <svg
            ref={svgRef}
            viewBox="0 0 100 80"
            className="h-full w-full"
            role="img"
            aria-label={t(reach.intro)}
          >
            {/* faint lat/long grid */}
            <g stroke="#C8902F" strokeOpacity="0.06" strokeWidth="0.15">
              {[16, 32, 48, 64].map((y) => (
                <line key={y} x1="0" y1={y} x2="100" y2={y} />
              ))}
              {[20, 40, 60, 80].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="80" />
              ))}
            </g>

            {/* routes */}
            <defs>
              <radialGradient id="hub-glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#DDA94A" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#DDA94A" stopOpacity="0" />
              </radialGradient>
            </defs>

            {reach.nodes.map((node, i) => {
              const x = node.x * 0.96 + 1;
              const y = node.y * 0.7 + 6;
              const mx = (HUB.x + x) / 2;
              const my = Math.min(HUB.y, y) - 8 - i * 1.5; // arc upward
              return (
                <path
                  key={i}
                  data-route
                  d={`M${HUB.x} ${HUB.y} Q ${mx} ${my} ${x} ${y}`}
                  fill="none"
                  stroke="#C8902F"
                  strokeWidth="0.4"
                  strokeOpacity="0.65"
                  strokeLinecap="round"
                />
              );
            })}

            {/* destination nodes + labels */}
            {reach.nodes.map((node, i) => {
              const x = node.x * 0.96 + 1;
              const y = node.y * 0.7 + 6;
              return (
                <g key={`n${i}`}>
                  <circle data-node cx={x} cy={y} r="0.9" fill="#DDA94A" />
                  <g data-label>
                    <text
                      x={x}
                      y={y - 2}
                      fill="#F4F0E6"
                      fillOpacity="0.7"
                      fontSize="2.2"
                      textAnchor="middle"
                      style={{ fontFamily: 'var(--font-body), sans-serif' }}
                    >
                      {t(node.label)}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* the Dubai hub */}
            <circle cx={HUB.x} cy={HUB.y} r="6" fill="url(#hub-glow)" />
            <circle cx={HUB.x} cy={HUB.y} r="1.5" fill="#F4F0E6" />
            <circle cx={HUB.x} cy={HUB.y} r="1.5" fill="none" stroke="#DDA94A" strokeWidth="0.3">
              <animate attributeName="r" from="1.5" to="6" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.8" to="0" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <text
              x={HUB.x}
              y={HUB.y + 4.5}
              fill="#DDA94A"
              fontSize="2.6"
              textAnchor={isRTL ? 'middle' : 'middle'}
              style={{ fontFamily: 'var(--font-display), serif' }}
            >
              {t(reach.hub)}
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
