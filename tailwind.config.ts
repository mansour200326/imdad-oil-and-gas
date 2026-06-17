import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0E0E0C',
        panel: '#16150F',
        gold: '#C8902F',
        'gold-light': '#DDA94A',
        cream: '#F4F0E6',
      },
      fontFamily: {
        // bound to next/font CSS variables in app/layout.tsx
        display: ['var(--font-display)', 'var(--font-display-ar)', 'serif'],
        'display-ar': ['var(--font-display-ar)', 'serif'],
        body: ['var(--font-body)', 'var(--font-body-ar)', 'system-ui', 'sans-serif'],
        'body-ar': ['var(--font-body-ar)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      letterSpacing: {
        ultra: '0.42em',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
