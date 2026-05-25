# Custom Denture Clinic — Concept Redesign

A modern, accessible, animated marketing website for **Custom Denture Clinic**, a family-owned dental prosthetist practice on Queensland's Sunshine Coast (Buderim & Caloundra).

> **This is an unofficial concept redesign by Jai Kumar.** Not affiliated with or endorsed by Custom Denture Clinic. The official site is [customdentureclinic.com](https://customdentureclinic.com).

Built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion**.

---

## Quick start

```bash
npm install
node scripts/download-images.mjs   # one-time: pulls all images into /public/images
npm run dev                        # http://localhost:3000
```

> **Important — images.** All photos are served locally from `/public/images`
> for fast loading (no hotlinking). That folder ships empty, so run
> `node scripts/download-images.mjs` once after `npm install`. It downloads
> every image from the clinic's site into the correct folders. Until you run it,
> images show a branded "Run download-images.mjs" placeholder instead of breaking.
> Re-running is safe — it skips files already present.

Other scripts:

```bash
npm run build    # production build (prerenders all routes)
npm run start    # serve the production build
npm run lint     # ESLint (next/core-web-vitals)
```

Requires Node 18.18+ (developed on Node 22).

---

## Deploying to Vercel

This project is Vercel-ready with **zero config changes**:

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Import it in Vercel — the framework is auto-detected as Next.js.
3. Deploy. No environment variables are required.

**Before going live**, update `site.url` in `lib/data.ts` from the demo placeholder to the real production domain. This drives canonical URLs, Open Graph URLs, the sitemap and JSON-LD `@id`s.

---

## Project structure

```
app/
  layout.tsx              Root layout: fonts, metadata, JSON-LD, header/footer, banner, mobile CTA
  page.tsx                Home
  globals.css             Tailwind layers + design tokens + reduced-motion
  fonts/                  Self-hosted Fraunces + Source Sans 3 (woff2)
  about/                  About / team / story / locations
  services/
    page.tsx              Services hub
    [slug]/page.tsx       Template powering all 9 service pages
  locations/
    page.tsx              Locations hub
    [slug]/page.tsx       Buderim & Caloundra location pages
  pricing/                Payment & insurance
  faq/                    Combined FAQ
  reviews/                Testimonials (PLACEHOLDER)
  gallery/                Before/after (PLACEHOLDER)
  contact/                Contact form (mailto) + maps
  blog/                   Blog index (links to live posts pending migration)
  privacy/                Privacy (PLACEHOLDER)
  sitemap.ts              /sitemap.xml
  robots.ts               /robots.txt
  not-found.tsx           404

components/
  SiteHeader / SiteFooter / DisclaimerBanner / MobileStickyCTA / ContactForm
  sections/               Home + page sections (Hero, TrustMarquee, etc.)
  ui/                      Primitives: Button, Layout, Heading, Accordion,
                           BookingButton, Reveal, TestimonialCard, PageHero

lib/
  data.ts                 SINGLE SOURCE OF TRUTH — all business content
  schema.tsx              JSON-LD builders (LocalBusiness, Service, FAQ, Breadcrumb)
  cn.ts                   className helper
```

---

## Content is data-driven

**All copy lives in `lib/data.ts`** — components contain no hardcoded business text. To update the site, edit the data file:

- `site` — name, tagline, email, booking URL, socials
- `locations` — addresses, phones, hours, Google Maps embeds, geo
- `team` — prosthetist bios + AHPRA registration numbers
- `services` — all 9 services (description, process, benefits, FAQs, video embeds)
- `generalFaqs`, `paymentMethods`, `whyChooseUs`, `processSteps`, `blogPosts`
- `placeholderTestimonials` — **replace with real Google reviews before launch**

---

## Placeholders to replace before launch

Everything below is **clearly marked** in the UI and must be supplied by the client. Nothing was fabricated.

| Placeholder | Where | Action |
|---|---|---|
| Patient testimonials | `lib/data.ts` → `placeholderTestimonials`; `/reviews`, home | Add real Google reviews (consider a live Reviews widget + Review schema) |
| Before/after photos | `/gallery` | Supply consented patient photography |
| ZipPay plan amounts | `/pricing` | Confirm exact instalment terms/fees |
| Blog posts | `/blog` | Migrate live posts to `/blog/[slug]` with Article schema |
| Privacy / Terms text | `/privacy` | Migrate official legal copy |

---

## Design system

- **Colour:** deep ocean teal `#0F4C5C` (primary), warm sand `#FAF5EC` (background — never pure white), soft coral `#E8A87C` (accent/CTAs), charcoal `#1F2937` (text). Tokens in `tailwind.config.ts`.
- **Type:** Fraunces (display serif) + Source Sans 3 (body), **17px base**, generous line-height. Self-hosted via `next/font/local` (no FOIT, no external font fetch).
- **Motion:** subtle scroll-reveal fade+rise, hover lifts on cards, infinite trust marquee, animated accordion. All wrapped to respect `prefers-reduced-motion`.

---

## Accessibility

Built for a 55+ audience: 17px+ body text, visible focus rings everywhere, skip-to-content link, labelled form fields, `aria-expanded`/`aria-controls` on the accordion, 44px+ touch targets, meaningful `alt` text, and `user-scalable` left enabled. Colour pairings target WCAG AA (4.5:1) or better.

---

## SEO

- Per-page `metadata` (title, description, canonical, Open Graph).
- `sitemap.xml` and `robots.txt` generated at build.
- JSON-LD: **LocalBusiness/Dentist** (root layout), **Service** + **FAQ** (each service page), **FAQPage** (home + FAQ), **Breadcrumb** (inner pages).
- The original site's `noindex` on Immediate Dentures is **fixed** — it's now a fully indexable page.

---

## Notes on the build environment

- **Fonts** are self-hosted (`app/fonts/`) rather than fetched from Google Fonts at build time. This satisfies the `next/font` / no-FOIT requirement and works identically offline and on Vercel.
- **Images** during development reference the live `customdentureclinic.com` CDN (allowed via `next.config.ts` `remotePatterns`). Per the brief, for a public production demo you should download key images into `/public/images/` or swap to clean placeholders rather than hotlinking.

---

© Custom Denture Clinic. Concept redesign by Jai Kumar — not affiliated with the official clinic.
