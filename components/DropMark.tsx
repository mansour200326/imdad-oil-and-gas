/** The IMDAD gold droplet — the soul of the brand. Pure SVG, theming via props. */
export function DropMark({
  size = 22,
  className = '',
  title,
  gradient = true,
}: {
  size?: number;
  className?: string;
  title?: string;
  gradient?: boolean;
}) {
  const h = (size * 22) / 18;
  const id = gradient ? `drop-grad-${Math.round(size * 100)}` : undefined;
  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 18 22"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {gradient && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DDA94A" />
            <stop offset="55%" stopColor="#C8902F" />
            <stop offset="100%" stopColor="#9c6c1f" />
          </linearGradient>
          <radialGradient id={`${id}-hi`} cx="0.36" cy="0.32" r="0.5">
            <stop offset="0%" stopColor="#fff4dc" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff4dc" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}
      {title && <title>{title}</title>}
      <path
        d="M9 1 C9 1 1 10 1 15 a8 8 0 0 0 16 0 C17 10 9 1 9 1 Z"
        fill={gradient ? `url(#${id})` : '#C8902F'}
      />
      {gradient && (
        <ellipse cx="6.6" cy="13" rx="3.2" ry="4.2" fill={`url(#${id}-hi)`} />
      )}
    </svg>
  );
}
