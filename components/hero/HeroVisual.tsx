'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useIsMobile, useReducedMotion, useMounted } from '@/lib/hooks';
import { HeroFallback } from './HeroFallback';
import type { PoolController } from './GoldPool';

// WebGL bundle is split out and only fetched when actually used.
const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

/** UV-space point where the drop strikes (y is up; pool sits low). */
const IMPACT_UV = { x: 0.5, y: 0.34 };

export function HeroVisual({ onImpact }: { onImpact?: () => void }) {
  const mounted = useMounted();
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  const controllerRef = useRef<PoolController | null>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const impactFired = useRef(false);

  const useWebGL = mounted && !isMobile && !reduced;

  // pause the WebGL loop when the hero scrolls out of view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fireImpact = () => {
    if (impactFired.current) return;
    impactFired.current = true;
    onImpact?.();
  };

  // WebGL path: drop falls (DOM), strikes, sends a real shader ripple.
  useEffect(() => {
    if (!useWebGL) return;
    const drop = dropRef.current;
    if (!drop) return;

    // wait a beat for the controller to register
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.35 });
      controllerRef.current?.fadeIn(1.8);
      tl.fromTo(
        drop,
        { y: '-12vh', opacity: 0, scaleY: 1.4 },
        { opacity: 1, duration: 0.15 },
        0,
      )
        .to(drop, { y: '0vh', duration: 0.62, ease: 'power2.in', scaleY: 1.7 }, 0)
        .to(drop, { scaleY: 0.4, scaleX: 1.6, opacity: 0, duration: 0.18, ease: 'power1.out' }, 0.62)
        .add(() => {
          controllerRef.current?.ripple(IMPACT_UV.x, IMPACT_UV.y);
          fireImpact();
        }, 0.66);
    });
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useWebGL]);

  // Fallback / reduced-motion: time the wordmark reveal to the canvas drop.
  useEffect(() => {
    if (useWebGL || !mounted) return;
    if (reduced) {
      fireImpact();
      return;
    }
    const id = window.setTimeout(fireImpact, 1500); // matches HeroFallback impact+ripple
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useWebGL, mounted, reduced]);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0">
      {useWebGL ? (
        <>
          <HeroScene controllerRef={controllerRef} paused={!visible} />
          {/* falling droplet (DOM, sits above the canvas) */}
          <div
            className="absolute left-1/2 top-[34%] -ml-[7px] h-[34px] w-[14px]"
            ref={dropRef}
            style={{ opacity: 0 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 18 22" className="h-full w-full drop-shadow-[0_0_12px_rgba(221,169,74,0.6)]">
              <path d="M9 1 C9 1 1 10 1 15 a8 8 0 0 0 16 0 C17 10 9 1 9 1 Z" fill="#DDA94A" />
            </svg>
          </div>
        </>
      ) : (
        <HeroFallback animate={mounted && !reduced} />
      )}
    </div>
  );
}
