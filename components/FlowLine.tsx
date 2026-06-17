'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * The gold "pipeline" that travels down the page connecting sections. An SVG
 * path drawn progressively via strokeDashoffset tied to page scroll. A glowing
 * node rides the wavefront. Stretches to the full height of its (relative)
 * parent; non-scaling stroke keeps the line crisp.
 */
export function FlowLine() {
  const pathRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const head = headRef.current;
    if (!path) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDashoffset = '0';
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress;
        path.style.strokeDashoffset = `${len * (1 - p)}`;
        if (head) {
          const pt = path.getPointAtLength(len * p);
          head.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
          head.style.opacity = p > 0.002 && p < 0.999 ? '1' : '0';
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      preserveAspectRatio="none"
      viewBox="0 0 100 1000"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="flow-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8902F" stopOpacity="0" />
          <stop offset="8%" stopColor="#C8902F" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#DDA94A" stopOpacity="0.9" />
          <stop offset="92%" stopColor="#C8902F" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#C8902F" stopOpacity="0" />
        </linearGradient>
        <filter id="flow-glow" x="-200%" y="-50%" width="500%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* faint full track */}
      <path
        d="M50 0 C 62 120, 38 240, 50 360 C 62 480, 38 600, 50 720 C 60 840, 44 940, 50 1000"
        stroke="#C8902F"
        strokeOpacity="0.08"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      {/* drawn pipeline */}
      <path
        ref={pathRef}
        d="M50 0 C 62 120, 38 240, 50 360 C 62 480, 38 600, 50 720 C 60 840, 44 940, 50 1000"
        stroke="url(#flow-grad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        filter="url(#flow-glow)"
      />
      {/* travelling node */}
      <g ref={headRef} style={{ opacity: 0 }} filter="url(#flow-glow)">
        <circle r="3" fill="#F4F0E6" vectorEffect="non-scaling-stroke" />
        <circle r="6" fill="none" stroke="#DDA94A" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}
