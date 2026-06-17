import { Cormorant, Reem_Kufi, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';

/** Latin display — wide, high-contrast editorial serif (the "film title" face). */
export const display = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

/** Latin body — Geist, a clean grotesque (exposes --font-geist-sans). */
export const body = GeistSans;

/** Arabic display — geometric Kufi for headlines & the إمداد lockup. */
export const displayAr = Reem_Kufi({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display-ar',
  display: 'swap',
});

/** Arabic body — humanist, highly legible. */
export const bodyAr = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body-ar',
  display: 'swap',
});

export const fontVariables = [
  display.variable,
  body.variable,
  displayAr.variable,
  bodyAr.variable,
].join(' ');
