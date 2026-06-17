# IMDAD — إمداد

A cinematic marketing site for **IMDAD**, a luxury-grade petroleum derivatives
supply company in Dubai. Dark, expensive, precise — built around a real-time
GLSL "molten gold" hero with a falling-drop ripple, a scroll-driven pipeline
narrative (crude → refined → delivered), and full bilingual EN ⇄ AR with true
RTL mirroring.

## Stack

- **Next.js 14** (App Router) + **TypeScript**, deploy target **Vercel**
- **React Three Fiber** + **drei** with a custom **GLSL** shader for the liquid-gold hero
- **GSAP** + **ScrollTrigger** for scroll choreography; **Lenis** smooth scroll
- **Tailwind CSS** for layout
- Type: **Cormorant** (Latin display) + **Geist** (Latin body) +
  **Reem Kufi** (Arabic display) + **IBM Plex Sans Arabic** (Arabic body),
  all self-hosted via `next/font`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## The signature hero

`components/hero/` renders a full-viewport plane running a custom fragment
shader (`shaders.ts`): layered simplex/FBM noise drives a viscous gold surface
with analytic normals, a moving specular, fresnel rim and subtle caustics. On
load a droplet falls, strikes the pool and fires a real expanding **ripple**
uniform; as it settles the **IMDAD / إمداد** wordmark resolves out of the
reflection. Mouse movement gently disturbs the surface.

- **Lazy & isolated** — the WebGL bundle is `next/dynamic`-split and only
  fetched on capable desktops; it pauses when scrolled out of view.
- **Mobile** — phones get a battery-friendly Canvas2D fallback (static gold
  pool + a single falling drop & ripple, then it freezes). No WebGL shipped.
- **Reduced motion** — `prefers-reduced-motion` drops to a fully static hero;
  no shader loop, no scroll animation.

## Sections

Hero → The Flow (pipeline) → Products → Capabilities (count-up stats) →
Regional reach (animated routes from Dubai) → About → Quote CTA → Footer.
A gold "flow line" SVG path is drawn down the page on scroll, connecting them.

## Editing content

**All copy and data live in one file: [`content/site.ts`](content/site.ts).**
Every string is bilingual (`{ en, ar }`). Swap these placeholders there:

- Stats — `1.2M MT/yr`, `24/7`, `15+ partners`, `ISO 9001` (`capabilities.stats`)
- Product list (`products.items`)
- Email `info@imdad.ae`, phone, location (`brand`)
- Regional reach destinations (`reach.nodes`)

## Project structure

```
app/            layout, page, globals.css, icon.svg, opengraph-image, robots, sitemap
components/     Header, Cursor, FlowLine, MagneticButton, Reveal, sections/, hero/
content/site.ts single source of truth for all bilingual copy + data
lib/            i18n (RTL + persistence), fonts, hooks, langScript
```

## Quality

Lazy-loaded 3D, semantic HTML, visible keyboard focus, alt text, SEO metadata,
a dynamic OG image of the gold drop, JSON-LD organisation schema, and a
`prefers-reduced-motion` path throughout.
