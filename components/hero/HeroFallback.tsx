'use client';

import { useEffect, useRef } from 'react';

/**
 * Lightweight, battery-friendly hero for phones & reduced-motion: a static
 * CSS gold pool plus (when motion is allowed) a single Canvas2D falling drop
 * and one expanding ripple, then it freezes. No WebGL, no render loop running
 * forever.
 */
export function HeroFallback({ animate = true }: { animate?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!animate) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const start = performance.now();
    const impactT = 900; // ms until the drop hits
    const poolY = () => h * 0.82;
    const cx = () => w * 0.5;

    const draw = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);

      if (t < impactT) {
        // falling drop
        const p = t / impactT;
        const y = -20 + (poolY() + 20) * (p * p);
        const grad = ctx.createLinearGradient(cx() - 6, y - 14, cx() + 6, y + 8);
        grad.addColorStop(0, '#DDA94A');
        grad.addColorStop(1, '#9c6c1f');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx(), y - 16);
        ctx.bezierCurveTo(cx() + 8, y - 4, cx() + 7, y + 8, cx(), y + 8);
        ctx.bezierCurveTo(cx() - 7, y + 8, cx() - 8, y - 4, cx(), y - 16);
        ctx.fill();
        raf = requestAnimationFrame(draw);
      } else {
        // one expanding ripple, fading out
        const rt = (t - impactT) / 1400;
        if (rt <= 1) {
          const r = rt * Math.max(w, h) * 0.5;
          ctx.strokeStyle = `rgba(221,169,74,${(1 - rt) * 0.5})`;
          ctx.lineWidth = 2 * (1 - rt) + 0.5;
          ctx.beginPath();
          ctx.ellipse(cx(), poolY(), r, r * 0.34, 0, 0, Math.PI * 2);
          ctx.stroke();
          if (rt > 0.25) {
            const r2 = (rt - 0.25) * Math.max(w, h) * 0.5;
            ctx.strokeStyle = `rgba(200,144,47,${(1 - rt) * 0.3})`;
            ctx.beginPath();
            ctx.ellipse(cx(), poolY(), r2, r2 * 0.34, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          raf = requestAnimationFrame(draw);
        }
        // else: freeze (stop the loop entirely)
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [animate]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* static gold pool, CSS only */}
      <div className="pool-still absolute inset-0" />
      {/* drop + ripple overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <style jsx>{`
        .pool-still {
          background:
            radial-gradient(120% 80% at 50% 86%, rgba(221, 169, 74, 0.5), transparent 60%),
            radial-gradient(70% 50% at 38% 78%, rgba(200, 144, 47, 0.55), transparent 55%),
            radial-gradient(60% 45% at 64% 90%, rgba(156, 108, 31, 0.5), transparent 60%),
            radial-gradient(140% 120% at 50% 120%, #1c1a12, #0e0e0c 70%);
        }
        .pool-still::after {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(40% 16% at 46% 80%, rgba(255, 244, 220, 0.35), transparent 70%),
            radial-gradient(28% 12% at 60% 86%, rgba(255, 244, 220, 0.22), transparent 70%);
          mix-blend-mode: screen;
        }
      `}</style>
    </div>
  );
}
