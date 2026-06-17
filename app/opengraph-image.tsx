import { ImageResponse } from 'next/og';
import { meta } from '@/content/site';

export const alt = meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The gold drop as a self-contained SVG (gradients only, no text) — rendered
// crisply by the OG rasterizer.
const drop = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='270' viewBox='0 0 18 22'>
     <defs>
       <linearGradient id='g' x1='0' y1='0' x2='0' y2='1'>
         <stop offset='0%' stop-color='#F1D79A'/>
         <stop offset='45%' stop-color='#DDA94A'/>
         <stop offset='100%' stop-color='#9c6c1f'/>
       </linearGradient>
       <radialGradient id='h' cx='0.36' cy='0.32' r='0.5'>
         <stop offset='0%' stop-color='#fff7e6' stop-opacity='0.9'/>
         <stop offset='100%' stop-color='#fff7e6' stop-opacity='0'/>
       </radialGradient>
     </defs>
     <path d='M9 1 C9 1 1 10 1 15 a8 8 0 0 0 16 0 C17 10 9 1 9 1 Z' fill='url(#g)'/>
     <ellipse cx='6.6' cy='13' rx='3.2' ry='4.4' fill='url(#h)'/>
   </svg>`,
)}`;

async function loadFont(family: string, weight: number) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`,
    { headers: { 'User-Agent': 'Mozilla/4.0 (compatible; MSIE 6.0)' } },
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format/)?.[1];
  if (!url) throw new Error('font url not found');
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function OG() {
  let fonts;
  try {
    const [display, body] = await Promise.all([loadFont('Cormorant', 600), loadFont('Inter', 500)]);
    fonts = [
      { name: 'Display', data: display, weight: 600 as const, style: 'normal' as const },
      { name: 'Body', data: body, weight: 500 as const, style: 'normal' as const },
    ];
  } catch {
    fonts = undefined;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            'radial-gradient(120% 90% at 50% 30%, #1a180f 0%, #0E0E0C 60%)',
          color: '#F4F0E6',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(40% 30% at 50% 38%, rgba(200,144,47,0.28), transparent 70%)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={drop} width={150} height={184} alt="" style={{ marginBottom: 28 }} />
        <div
          style={{
            fontFamily: 'Display',
            fontSize: 132,
            letterSpacing: 8,
            lineHeight: 1,
            background: 'linear-gradient(180deg,#F4F0E6,#DDA94A 60%,#C8902F)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          IMDAD
        </div>
        <div
          style={{
            fontFamily: 'Body',
            fontSize: 26,
            letterSpacing: 10,
            textTransform: 'uppercase',
            color: '#C8902F',
            marginTop: 18,
          }}
        >
          Petroleum Derivatives · Dubai
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
