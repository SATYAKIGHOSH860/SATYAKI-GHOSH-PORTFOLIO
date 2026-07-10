# Satyaki — AI/ML Portfolio

Single-page, **content-driven** portfolio built with Next.js (App Router),
TypeScript, and Tailwind CSS. Every section reads from the [`/content`](content/)
directory at build time — update the site by editing content files only, never
component code. See **[CONTENT_GUIDE.md](CONTENT_GUIDE.md)**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run lint       # eslint (next/core-web-vitals)
```

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework is auto-detected (Next.js) — click **Deploy**. You get a free
   `*.vercel.app` URL immediately; add a custom domain later if you like.
4. (Recommended) In Vercel → Project → Settings → Environment Variables, set
   `NEXT_PUBLIC_SITE_URL` to your live URL (e.g. `https://satyaki.vercel.app`)
   so metadata, sitemap, and robots use the real domain. Redeploy after setting.

From then on, **any commit to `/content` auto-redeploys the live site** — edit
from GitHub's web editor (works on a phone) and the change is live in under a
minute. No rebuilding, no code changes.

## Project structure

```
app/
  layout.tsx        # fonts (next/font: Inter + JetBrains Mono), metadata, skip link
  page.tsx          # section composition only — zero hardcoded content
  globals.css       # Tailwind + smooth scroll + focus/selection styles
  icon.svg          # favicon (teal accent square)
  sitemap.ts, robots.ts
components/         # reusable UI — renders content shapes, never content
  nav-bar.tsx       # sticky nav, scroll-spy, hamburger <768px ("use client")
  hero-dark.tsx     # dark hero + terminal accent
  section.tsx, section-heading.tsx
  project-card.tsx  # 16:9 screenshot slot with clean placeholder fallback
  certificate-card.tsx, timeline-item.tsx
  content-cards.tsx # AboutCard + StatusCard
  pills.tsx         # SkillPill + Tag
  contact-footer.tsx, button-link.tsx, brand-mark.tsx, icon.tsx
content/            # ← THE single source of truth (see CONTENT_GUIDE.md)
lib/
  content.ts        # fs + gray-matter loaders (build-time)
  types.ts          # content shapes
public/
  resume.pdf        # served at /resume.pdf (Resume buttons link here)
  projects/         # project screenshots go here
```

## Design system

Tokens (colors, type scale, radii, shadows) live in `tailwind.config.ts` and
follow the Satyaki design system: one teal accent (`#14B8A6`, one filled CTA
per screen), Inter with hierarchy by size/weight, flat 1px-hairline cards
(shadow on hover only), dark `#0D0F12` hero/contact bookends, teal `[ ]`
bracket eyebrows, 4/8/12px radii. Don't add accent colors.
