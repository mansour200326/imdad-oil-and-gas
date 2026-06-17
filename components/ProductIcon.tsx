/** Line icons for each product, keyed to content/site.ts product keys. */
const paths: Record<string, string> = {
  gasoil: 'M3 22V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v18M3 11h10M16 22V8l3 1.5M19 6V4a1 1 0 0 0-1-1h-2',
  gasoline: 'M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13Z',
  fueloil: 'M12 3c1 3-1 4-1 6a3 3 0 0 0 6 0c0-1 0-2-.5-3 2 2 3.5 4.5 3.5 7a8 8 0 0 1-16 0c0-4 4-7 5-10 .5 1.5 2 2 3 3Z',
  baseoils: 'M9 2h6M10 2v5l-4 9a3 3 0 0 0 3 5h6a3 3 0 0 0 3-5l-4-9V2M7 15h10',
  lubricants:
    'M5 12V7a2 2 0 0 1 2-2h6l3 3h1a2 2 0 0 1 2 2v2M3 12h16v5a2 2 0 0 1-2 2H8M3 12v3a2 2 0 0 0 2 2h1M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  bitumen: 'M3 19h18M5 19l2-7h10l2 7M8 12l1-4h6l1 4M10 8l.5-3h3l.5 3',
};

export function ProductIcon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] ?? paths.gasoil} />
    </svg>
  );
}
