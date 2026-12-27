# BY AREESHA — AI UGC Creator Portfolio

A cinematic, dark-luxury single-page portfolio for a personal AI UGC creator brand
that produces AI-generated UGC advertisements and creative content for brands.

The page follows a fixed editorial template: a full-bleed creator hero, a five-card
portfolio row, a split services section (phone visual + 3×2 tile grid), a two-column
"Why Work With Me" / "Client Love" row, a near-full-width champagne-silk CTA banner
and a single-row footer. Surfaces are obsidian and espresso, accents are champagne
gold, headlines use Cormorant Garamond and body/UI uses Manrope. Copy, links and
images all come from `src/config`.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first theme in `src/app/globals.css`) |
| Motion | Framer Motion 12 (`MotionConfig reducedMotion="user"` + per-component checks) |
| Icons | Lucide React |
| Images | `next/image` (local assets only, lazy-loaded below the fold) |
| Fonts | `next/font/local` - Cormorant Garamond (headings + wordmark) + Manrope (body), self-hosted from `src/fonts` |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint (next/core-web-vitals + TypeScript rules)
npm run typecheck  # tsc --noEmit
```

Node 20.9+ is recommended.

> `next.config.ts` sets `devIndicators: false` so the floating Next.js dev badge does
> not sit on top of the portfolio heading during design reviews. Image qualities are
> limited to `[75, 85, 90]`; use one of those values on any `<Image quality>`.
>
> To verify a production build without stopping a running dev server, set
> `NEXT_DIST_DIR=.next-build` for both `npm run build` and `npm run start` (they share
> `.next` otherwise), then delete `.next-build` when finished.

## Customising the site

Everything editable lives in two files:

- **`src/config/site.ts`** — brand name, SEO metadata + domain, email, social links,
  navigation, hero copy & highlights, section headings, services, "Why Work With Me"
  benefits, testimonials, final CTA, footer, and every image path (`siteImages`).
- **`src/config/portfolio.ts`** — the five portfolio samples (category, concept title,
  description, thumbnail key, optional video URL).

### Brand, contact and socials

Search `src/config/site.ts` for placeholders — they are intentionally neutral:

- `brand.name` — `BY AREESHA` (final identity; tagline and descriptor live beside it).
- `seo.url` — `https://byareesha.example` → replace with the production domain.
- `contact.email` — `hello@byareesha.example` → replace with the real inbox.
  Every contact CTA builds a pre-filled `mailto:` from this value.
- `social.youtube.href`, `social.instagram.href`, `social.linkedin.href`,
  `social.tiktok.href` — placeholder links to the platform home pages. Replace with
  the real profile URLs. No real accounts are implied.

### Images (automatic)

`src/lib/assets.ts` checks `public/images` at build time and passes an availability
map to the components. A file that exists renders through `next/image`; a missing
file renders original SVG/CSS placeholder artwork (or is simply omitted for the
optional backgrounds) — no broken images and no layout changes. Rebuild or redeploy
after adding files, and keep the recommended dimensions listed in
`public/images/README.md`.

Current usage:

```
hero-background.webp       Full-bleed hero visual (creator photo, 16:9). Shown behind the
                           copy at >=960px and as a 16:10 panel under the copy on smaller screens.
sample-skincare.webp       Portfolio cards (square-ish crop)
sample-fragrance.webp
sample-wellness.webp
sample-food.webp
sample-fashion.webp
services-phone.webp        Services section phone visual (left column)
cta-background.webp        Champagne-silk CTA banner background
testimonial-avatar-1.webp  Client Love avatars
testimonial-avatar-2.webp
testimonial-avatar-3.webp
```

`hero-creator.webp` and `creator-avatar.webp` remain in `siteImages` for optional or
legacy use (`creator-avatar.webp` is only referenced by the unrendered
`CreativeApproach` component). They are not required by the current layout.

### Adding portfolio videos

Add a direct video URL (MP4 / WebM) to an item in `src/config/portfolio.ts`:

```ts
{
  id: "skincare",
  // ...
  videoUrl: "https://your-cdn.example/skincare-ugc.mp4",
  videoAspect: "portrait", // or "landscape" — defaults to portrait 9:16
}
```

The card then becomes a button that opens the accessible video modal
(`VideoModal.tsx`: Escape to close, backdrop click, focus trap, focus restore,
scroll lock, reduced-motion aware). Cards without a `videoUrl` stay non-interactive
concept previews — the play glyph beside the category label is decorative, so no
fake playback affordance is shown. Update `isConcept` to `false` once a sample
represents real client work.

The hero play button plays `hero.videoUrl` inline instead: the hero still cross-fades
into a muted, `playsInline` `<video>` in the same container (desktop backdrop or mobile
panel), with pause/resume and mute/unmute controls. On desktop the video plays unmasked
edge to edge and every dark layer (left blend, top/bottom fades, grain, panel gradient)
is faded out while it plays; the same layers come back over a paused frame, and the copy
and desktop nav switch to ink text-shadows so they stay legible without darkening the
footage. When the clip ends it fades back to the still and resets for replay. While
`hero.videoUrl` is empty — or if the file fails to load — the button scrolls to the
portfolio instead. The current file is `public/images/hero-video.mp4` (H.264/AAC,
1920×1080, ~15 s).

### Hero highlights

The three highlights are `hero.stats` in `src/config/site.ts`. The first value is
derived from `portfolioItems.length`, so it always matches the number of samples
actually published.

## Site structure

| Section | Component | Anchor |
| --- | --- | --- |
| Sticky navigation + mobile drawer | `Navbar.tsx` | — |
| Full-bleed hero (badge, 3-line headline, CTAs, 3 highlights) | `Hero.tsx` | `#home` |
| Portfolio (5 concept cards + video modal) | `Portfolio.tsx`, `PortfolioCard.tsx` | `#portfolio` |
| Services (phone visual + 5 tiles + pill CTA in a 3×2 grid) | `Services.tsx` | `#services` |
| Why Work With Me (left column) | `WhyWorkWithMe.tsx` | `#about` |
| Client Love / testimonials (right column of the same row) | `Testimonials.tsx` | `#testimonials` |
| Final CTA banner (champagne silk) | `FinalCTA.tsx` | `#contact` |
| One-row footer (brand, nav, social icons) | `Footer.tsx` | — |

`CreativeApproach.tsx` is preserved in the repo but is not rendered — it is not part
of this template. The long portfolio disclaimer and footer copyright note are kept
in the DOM as `sr-only` text so the visual layout matches the template without
losing that information for assistive tech and search engines.

## Responsive behaviour

| Width | Layout |
| --- | --- |
| `< 640px` (phones) | Stacked hero with copy first and a 16:10 visual panel; 2-up portfolio with the fifth card centered; 2-column service grid with the CTA pill spanning the sixth cell; single-column testimonials; centered footer stack; slide-in navigation drawer |
| `640–959px` (tablets) | 3-up centered portfolio row; 3-column service grid; 3-up testimonials; stacked single-column sections |
| `>= 960px` (small laptops and up) | Full desktop template: full-bleed hero backdrop with inline nav, 5-up portfolio row, split services with phone left, two-column Why/Testimonials row with hairline divider, wide CTA banner with left copy and right button, single-row footer |

The desktop layout starts at `960px` rather than Tailwind's default `1024px` so small
laptops and landscape tablets do not fall into the tall stacked layout. This is
controlled by `--breakpoint-lg: 60rem` in `src/app/globals.css`; if you change it,
also update the `matchMedia("(min-width: 960px)")` query in `Navbar.tsx` that closes
the drawer when the viewport grows into the desktop layout.

## Project structure

```
public/
  images/                   # real image assets + README.md drop-in guide
src/
  app/
    layout.tsx              # fonts, metadata, viewport, motion provider
    page.tsx                # server component: asset detection + section order + JSON-LD
    globals.css             # Tailwind v4 theme tokens, base styles, utilities, keyframes
    icon.svg                # favicon (gold four-point star)
    opengraph-image.tsx     # generated 1200×630 social share card (next/og)
  components/
    Navbar.tsx  Hero.tsx  Portfolio.tsx  PortfolioCard.tsx  Services.tsx
    WhyWorkWithMe.tsx  Testimonials.tsx  FinalCTA.tsx  Footer.tsx
    VideoModal.tsx  MotionProvider.tsx  CreativeApproach.tsx (legacy, not rendered)
    ui/                     # BrandMark, SectionLabel, LuxLink, TikTokIcon
    placeholders/           # original SVG/CSS placeholder artwork
  config/
    site.ts  portfolio.ts
  lib/
    assets.ts  cn.ts  motion.ts  useLockBodyScroll.ts
```

## Design system

| Token | Value | Usage |
| --- | --- | --- |
| `ink` | `#0C0B0A` | Primary background |
| `ink-2` | `#100E0C` | Drawer / secondary background |
| `card` | `#181512` | Card surfaces |
| `card-deep` | `#13110F` | Deep card surfaces |
| `cream` | `#F2ECE4` | Primary text |
| `sand` | `#B9ADA1` | Secondary text |
| `gold` | `#C9A477` | Champagne accents |
| `gold-light` | `#E6C39A` | Highlights, icons, labels |
| `line` | `rgba(230,195,154,0.16)` | Hairlines and borders |

Other tokens: `--breakpoint-lg: 60rem`, easing `--ease-lux` / `--ease-soft`, and the
`.shell` utility (1440px canvas; 20px gutters on phones, 32px on tablets,
`clamp(3rem, 5.5vw, 5rem)` from 960px up). Gold is reserved for buttons, icons,
small labels, hairline details and the italic headline highlight
(`.text-gold-gradient`). The section eyebrow (`SectionLabel`) uses short solid gold
dashes on both sides.

## Motion & accessibility

- Hero: staggered masked headline reveal with fade-up copy/CTAs and highlights;
  desktop backdrop blends into the ink surface with a gradient and CSS mask.
- Scroll: `whileInView` fade-ups with `once: true`, staggered portfolio cards,
  service tiles and testimonial cards; CTA reveal with slow silk drift.
- Hover: image zoom on portfolio cards, gold border transitions, icon and arrow
  nudges, short centered nav underline.
- Scroll-spy: highlights the section under a probe line; About/Testimonials share a
  row so ties are split at the row midpoint, and a nav click locks the clicked item
  while the page travels to it and while its block is in view.
- `prefers-reduced-motion`: `MotionConfig reducedMotion="user"` plus
  `useReducedMotion()` shorten reveals to short fades, stop looping animations, and
  CSS reduces all transitions and removes smooth scrolling.
- Accessibility: skip link, semantic landmarks and heading order, labelled sections
  and nav landmarks, `aria-current="location"` on the active nav link,
  keyboard-accessible mobile drawer (Escape, focus trap, focus restore, scroll lock,
  closes when the viewport reaches the desktop layout), 44px+ tap targets,
  descriptive alt text and visible focus rings.
- SEO: title, description, keywords, canonical, Open Graph, Twitter card, generated
  OG image, favicon, JSON-LD `ProfessionalService`.

## Deployment on Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import it in Vercel — the Next.js preset is detected automatically
   (build `next build`, install `npm install`).
3. Update `seo.url` in `src/config/site.ts` to the assigned production domain (or
   your custom domain), and replace the placeholder email/social links.
4. Redeploy so canonical/OG URLs resolve correctly.

No environment variables, external image hosts or extra services are needed.
