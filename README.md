# Elsewhere Egypt

Elsewhere Egypt is a travel website for small-group journeys shaped by local hosts, culture, food, and nature. Visitors can explore journeys and packages, learn how trip planning works, and send an enquiry with a preferred date.

## What's included

- Immersive hero with a preloaded Egypt photograph and animated canopy fallback
- "Ways to explore", "Journeys", "How it works", "Packages", and FAQ sections
- Horizontal, scroll-driven Journeys gallery
- Booking/enquiry dialog with journey selection and preferred dates
- Floating "Go to the top" button with scroll-progress ring
- Responsive layout, reduced-motion support, and light/dark scheme support
- SEO metadata, Open Graph image, sitemap, and robots.txt

## Tech stack

- Next.js 15 with the App Router (static export)
- React 19 and TypeScript
- Tailwind CSS 4 and custom CSS
- GSAP and ScrollTrigger, plus Framer Motion
- Radix UI Dialog and Lucide icons
- Cloudflare Pages via Wrangler

## Project structure

- `app/` — layout, page entry, global styles, metadata, sitemap, and robots
- `src/components/` — sections, layout, booking dialog, and UI components
- `src/data/` — landing copy, journeys/projects, pricing, FAQ, and services
- `src/styles/` — landing, booking, and shared styles
- `src/assets/` — hero image (`hero.avif`) and SVG icon set
- `public/images/` — optimized journey images in 480/720/960/1600 WebP sizes, plus `og-egypt.webp`
- `public/fonts/` — self-hosted fonts
- `site-config.ts` — site URL, contact email, and WhatsApp number

Most landing copy and content live in `src/data/`. Edit `src/data/landing.ts` for section copy and `src/data/projects.ts` for journeys. Contact details and the canonical site URL live in `site-config.ts`.

## Images and assets

Images are static files rather than runtime-optimized by Next.js (`images.unoptimized` is enabled for static export). Each journey has responsive WebP variants used through `srcSet`, and the hero is a high-resolution AVIF preloaded in `app/layout.tsx`. Keep new journey images in `public/images/` with matching size variants, or point the journey data at your own image URLs.

## Deployment

`next.config.ts` uses `output: "export"`, so `pnpm build` writes a static site to `out/`. The site is configured for Cloudflare Pages in `wrangler.jsonc`:

This runs `wrangler pages deploy out`. Update `SITE_URL` in `site-config.ts` if you change domains.
