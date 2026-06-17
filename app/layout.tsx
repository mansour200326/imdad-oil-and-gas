import type { Metadata, Viewport } from 'next';
import './globals.css';
import { fontVariables } from '@/lib/fonts';
import { langInitScript } from '@/lib/langScript';
import { meta } from '@/content/site';
import { Providers } from '@/components/Providers';

export const metadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: meta.title,
  description: meta.description,
  applicationName: 'IMDAD',
  keywords: [
    'IMDAD',
    'إمداد',
    'petroleum derivatives',
    'gasoil',
    'gasoline',
    'fuel oil',
    'base oils',
    'lubricants',
    'bitumen',
    'Dubai',
    'UAE',
    'fuel supply',
  ],
  authors: [{ name: 'IMDAD' }],
  alternates: { canonical: meta.url },
  openGraph: {
    type: 'website',
    title: meta.title,
    description: meta.description,
    url: meta.url,
    siteName: 'IMDAD',
    locale: 'en_AE',
    alternateLocale: 'ar_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0E0E0C',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* set lang/dir before paint to avoid a flash of the wrong direction */}
        <script dangerouslySetInnerHTML={{ __html: langInitScript() }} />
      </head>
      <body className="grain">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
