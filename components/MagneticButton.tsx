'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'gold' | 'ghost' | 'dark';
  strength?: number;
  ariaLabel?: string;
};

const base =
  'relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ease-luxe select-none';

const variants: Record<NonNullable<Props['variant']>, string> = {
  gold: 'bg-gold text-ink hover:bg-gold-light',
  ghost: 'border border-gold/40 text-cream hover:border-gold hover:text-gold-light',
  dark: 'bg-ink text-cream hover:bg-panel border border-gold/20',
};

/**
 * Magnetic button: gently pulls toward the pointer, then springs back.
 * Falls back to a plain button/link under reduced-motion or coarse pointers.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  variant = 'gold',
  strength = 0.35,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const span = inner.current;
    if (!el || !span) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let raf = 0;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) * strength;
      ty = (e.clientY - (r.top + r.height / 2)) * strength;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el.style.transform = `translate(${cx * 0.4}px, ${cy * 0.4}px)`;
      span.style.transform = `translate(${cx * 0.25}px, ${cy * 0.25}px)`;
      raf = requestAnimationFrame(loop);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  const cls = `${base} ${variants[variant]} ${className}`;
  const content = <span ref={inner} className="inline-flex items-center gap-2">{children}</span>;

  if (href) {
    return (
      <a ref={ref} href={href} className={cls} aria-label={ariaLabel} data-cursor="hot">
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" onClick={onClick} className={cls} aria-label={ariaLabel} data-cursor="hot">
      {content}
    </button>
  );
}
