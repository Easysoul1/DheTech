# DHETech Website — Design & Development Guide

> **Purpose.** This document is the single source of truth for how the DHETech
> Nigeria Limited website is designed, built, and extended. Anyone picking up
> this project — human or AI — should read it first and follow the patterns it
> describes. When in doubt, copy an existing section rather than inventing a
> new style.

---

## 1. Golden rules

1. **Reuse the system, don't invent.** Colors, type, spacing, radii, and motion
   all come from the tokens and shared components described below. If a new
   element doesn't fit an existing pattern, extend the pattern in
   `src/app/globals.css` or `src/components/ui/` — don't hard-code one-off values.
2. **Copy lives in one place.** All repeatable content (programmes, services,
   FAQs, divisions, testimonials, nav, footer) lives in `src/lib/content.ts`.
   Change content there first; touch a section component only for layout.
3. **No new dependencies without a reason.** The stack is intentionally small
   (Next.js, Tailwind, Motion, Tabler Icons, React Hook Form + Zod). No UI kits,
   no state libraries, no backend, no database, no auth.
4. **Verify before you finish.** Typecheck, lint, and production build must pass,
   and the page must be checked at desktop (1380px), tablet (768px), and phone
   (390px) with no horizontal overflow. See §14.
5. **Accessibility is part of the design**, not an afterthought (§11).
   Reduced-motion support is mandatory for every animation (§8.4).

---

## 2. Project snapshot

| Item | Value |
|---|---|
| Framework | Next.js 16.5.1 (App Router), React 19.3.1, TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@import "tailwindcss"` + `@theme` tokens in `globals.css`) |
| Animation | `motion` package, imported from `motion/react` |
| Icons | `@tabler/icons-react` (UI icons) + real SVG files in `public/icons/` |
| Forms | React Hook Form + Zod (`@hookform/resolvers`), mailto handoff (no backend) |
| Font | Geist Sans (body/headings) + Geist Mono, via `next/font/google` |
| Routes | `/` (Home), `/contact` — both statically prerendered |
| Dev port | 3000 (`npm run dev` / `npm run start -- --port 3000`) |

Commands:

```bash
npm run dev          # local development
npm run build        # production build (must pass before shipping)
npm run start        # serve the production build
npm run lint         # ESLint (must pass with --max-warnings=0 in CI)
npx tsc --noEmit     # typecheck (there is no tsc script)
```

> ⚠️ The `package.json` `"name"` is still `eductix` (legacy from the template
> this site was rebuilt from). Cosmetic only — renaming it is safe but optional.

### File map

```
src/
  app/
    layout.tsx          Root layout: fonts, metadata, JSON-LD, Header/Footer shell, skip link
    globals.css         ALL design tokens + base styles + type/motion helpers
    page.tsx            Home composition — section order lives here (§9)
    contact/page.tsx    /contact route (metadata + layout)
    favicon.ico / icon.png / apple-icon.png   Company-mark icons (§12)
    manifest.ts / robots.ts / sitemap.ts      PWA manifest + crawler files (§12)
  lib/
    content.ts          SINGLE SOURCE OF TRUTH for all site copy/data (§10)
    site.ts             SITE_URL / name / description / address / phone (§12)
  components/
    layout/             Header.tsx, Footer.tsx
    sections/           One component per Home section + accordion/carousel helpers
    contact/            ContactForm.tsx (RHF + Zod)
    ui/                 Button, Reveal, Parallax, AnimatedNumber
public/
  images/               Real photography/illustrations used on the site (§7)
  icons/                Real SVG icons (stars, check, chevrons, FAQ icons…)
  logos/                dhetech-logo-dark/light.png (site lockups), dhetech-mark.png,
                        dhetech_ink.png (supplied source). ⚠️ Legacy template logos
                        (eductix/logoipsum) in the same folder — DO NOT USE (§13)
  favicon.png           "D" mark, white on ink rounded square (512px)
  apple-touch-icon.png  Same favicon at 180px
```

---

## 3. Brand

- **Company:** Digital Hosting Engineering (DHETech Nigeria Limited)
- **Primary tagline:** `Building Skills. Engineering Solutions. Creating Opportunities`
  — used as the Hero H1 and footer strapline. The SEO title is the shortened
  `DHETech Nigeria Limited | Building Skills. Engineering Solutions.` so it
  fits Google's ~580px title width without truncating (full tagline stays in
  the H1, footer, and OG image).
- **Alternate tagline:** `DHETech Nigeria Limited — Building Skills, Engineering Solutions, and Empowering the Digital Future.`
  — used in the CTA heading and footer copyright line.
- **Logo:** the supplied "D" mark + DheTech lockup (`public/logos/dhetech_ink.png`),
  processed into transparent horizontal lockups recoloured flat to site tokens:
  `dhetech-logo-dark.png` (ink `#003B2D`, on light backgrounds — header) and
  `dhetech-logo-light.png` (white, on dark — footer), each 743×220, shown ~34px tall.
  `dhetech-mark.png` is the mark alone. Regenerate with `.shot/make-logo.py`
  (keys out the magenta background and the mark's white counters, recolours flat).
  Note the artwork spells the name "DheTech" — that is the supplied brand asset; use as-is.
- **Voice:** plain, confident, benefit-led. British/Nigerian English spelling:
  *programme* (never "program"), *organisation*, *customised*.
  Company abbreviations: **DHETech** (one word, capital D-H-E-T).
- **Audiences:** students & graduates (training, SIWES), business owners
  (digital services), organisations (corporate training, consultancy).

---

## 4. Color system

Tokens are defined once in `src/app/globals.css` under `@theme`. **Always use
the token classes** (`bg-soft`, `text-ink`, `border-line`…) — never raw hex in
components. The only sanctioned raw values are the ones already in `globals.css`.

| Token | Value | Tailwind class | Role |
|---|---|---|---|
| Ink (Theme 01) | `#003B2D` | `text-ink`, `bg-ink` | Headings, footer background, primary text |
| Ink deep | `#002A20` | `bg-ink-deep` | Deeper green surfaces/gradients |
| Green (primary) | `#0E883D` | `bg-green`, `text-green` | Buttons, icon chips, accents, focus ring, selection |
| Green dark | `#0A7333` | `bg-green-dark` | Green hover/gradient depth |
| Soft Blue | `#EAF0EF` | `bg-soft` | Alternating section background |
| Mist (Neutral 02) | `#F3FAF5` | `bg-mist` | Card surfaces on soft sections, hover states |
| Body text | `#4F635E` | `text-body` | Paragraphs, secondary copy (Neutral 03) |
| Dark | `#0A0915` | `text-dark` | Near-black feature headings (Features section) |
| Line | `rgba(0,59,45,.12)` | `border-line` | Default borders/dividers |
| Line strong | `rgba(0,59,45,.22)` | `border-line-strong` | Emphasised borders, outline button |
| White soft | `rgba(255,255,255,.7)` | `text-white-soft` | Muted text on dark |
| Background / Foreground | `#FFFFFF` / `#003B2D` | CSS vars | Page base |

**Usage rules**
- Page alternates **white → soft** sections so rhythm reads without borders.
- Cards on soft sections are **mist** (flat, borderless where the reference is
  flat — see Features) or white with a `line` border on white sections.
- The **green** is an accent, not a background wash: buttons, small icon
  circles, and the right-hand Features cards. Dark-green (`ink`) carries the
  big surfaces (footer, testimonial card, CTA image panel).
- Text selection is green bg / white text (defined globally — don't override).
- No gradients except the hero background glow and subtle image overlays that
  already exist. No drop shadows except the existing soft card-hover shadow
  (`shadow-[0_30px_60px_-40px_rgba(0,59,45,0.5)]` on programme cards).

---

## 5. Typography

- **Family:** Geist Sans everywhere (`--font-geist-sans`); Geist Mono only if
  code/mono is ever needed. Loaded in `layout.tsx` with `display: "swap"`.
- **Weights:** medium (500) for all headings, 500–600 for emphasis/buttons,
  400 for body. `font-synthesis-weight: none` is set globally — never rely on
  faux-bold. **Green buttons/labels are never bold-black**; keep the weight scale.
- **Display classes** (in `globals.css` — use these, don't hand-roll sizes):

  | Class | Size (clamped) | Line-height | Tracking | Used for |
  |---|---|---|---|---|
  | `.display-1` | `clamp(2.75rem, 5.2vw, 4.5rem)` | 1.06 | −0.035em | Hero H1 only |
  | `.display-2` | `clamp(2.125rem, 3.9vw, 3.5rem)` | 1.12 | −0.03em | Section H2s |
  | `.display-3` | `clamp(1.75rem, 2.8vw, 2.5rem)` | 1.2 | −0.025em | Large sub-headings |
  | `.lede` | 1.125rem | 1.6 | — | Intro paragraphs (`color-body`) |

- **Body scale:** 17–18px ledes, 16px card/body copy, 14–15px small labels.
  Headings are `font-medium` with tight tracking; add `.balance`
  (`text-wrap: balance`) to multi-line headings where the section already does.
- **Step sizes between breakpoints** when a long heading would wrap awkwardly
  on tablet: e.g. Features uses `md:text-[28px] lg:text-[40px]` headings and
  `md:text-[16px] lg:text-[20px]` card text so rows stay single-line and aligned.
  Follow this pattern instead of shrinking the desktop design.

---

## 6. Layout & spacing

- **Canvas:** 1380px max page width. **Content shell:** `max-width: 1280px`,
  centered. Side padding **30px** on the container: `px-5 sm:px-[30px]
  min-[1340px]:px-0` (or the `.shell` helper in `globals.css`, same encoding).
  ⚠️ Never zero the padding at `lg` (1024px): the container is still fluid
  until the viewport reaches 1280px+, so `lg:px-0` leaves content flush
  against the screen edges between 1024–1339px. Padding is released only at
  ≥1340px, where the centered container's own margins guarantee the ≥30px gutter.
- **Section padding pattern:** `py-14 sm:py-16 lg:py-[60px]` for standard
  sections (60px vertical rhythm on desktop). Hero/CTA/Testimonials have their
  own larger top padding as already defined in their components — copy the
  section you're modelling, don't normalize blindly.
- **Anchor offset:** `html { scroll-padding-top: 96px }` globally, so anchored
  sections clear the fixed header. Don't add per-section scroll margins.
- **Grids:** programmes `md:grid-cols-2 lg:grid-cols-3`, features 2 columns,
  divisions 3 columns, FAQ 2-3 columns. Cards in a row are equal height
  (`h-full` + `mt-auto` content pinning, as in `Programs.tsx`).
- **Radii:** tokens `--radius-card: 20px`, `--radius-panel: 28px`,
  `--radius-pill: 999px`. Smaller radii (8/10/12px) exist only where a specific
  section was pixel-matched (e.g. Features cards 12px, inputs). Use the token
  unless you're matching an existing section.
- **Borders:** 1px `line` by default. Flat surfaces (Features light cards) are
  intentionally borderless — flat means flat.
- **No horizontal overflow, ever:** `overflow-x: hidden` is on `body`; tickers
  use `overflow-hidden` wrappers with `w-max` tracks. Verify `scrollWidth ==
  innerWidth` at 390/768/1380 after layout changes.

---

## 7. Imagery & assets

- **Real assets only.** All imagery in `public/images/` (17 files) and icons in
  `public/icons/` (15 SVGs) are the project's actual assets. **Never** invent
  CDN URLs, hotlink stock photos, or add placeholder/grey-box images.
- To add an image: place it in `public/images/`, reference as `/images/name.ext`,
  and give it a descriptive `alt` (what's in the photo + context, e.g.
  *"A mentor guiding two learners at a classroom desk"*).
- Use `next/image` with explicit `width`/`height` for content imagery; small
  file-based SVG icons (stars, checks) may use `<Image unoptimized>`. For
  stroke icons prefer Tabler components (§8.1).
- `public/logos/` contains the real DHETech lockups (`dhetech-logo-dark.png`,
  `dhetech-logo-light.png`, `dhetech-mark.png`, source `dhetech_ink.png`) **and**
  legacy template logos (eductix, logoipsum…). Use only the `dhetech-*` files;
  the legacy ones are unused leftovers — never reference them.
- **Favicon/navicon:** file conventions own icons (see §12) — `src/app/favicon.ico`
  (16/32/48), `src/app/icon.png` (512 master), `src/app/apple-icon.png` (180
  full-bleed); `public/favicon.png` (512) + `public/apple-touch-icon.png` (180) +
  `public/icon-192.png`/`icon-512.png` stay in sync as direct URLs. All derive
  from the white "D" mark on ink. Regenerate everything with
  `python3 .shot/make-icons.py`; don't substitute the text monogram.
- The hero grid background is a **CSS recreation** (vertical lines + green glows
  in `Hero.tsx`) because the original artwork is transparent line art. If you
  touch the hero background, keep the glow colors on-token (`green`/`#0e883d`,
  mist tints) and don't add heavy shadows.
- OG/social image: `/images/og-image.jpg` (1200×630 branded logo image,
  defined in `layout.tsx` metadata; regenerate with `.shot/make-icons.py`).

---

## 8. Icons, motion & interaction

### 8.1 Icons
- **UI icons:** Tabler via `@tabler/icons-react`, `stroke={1.8}`, sized with
  Tailwind (`size-5` in buttons, `size-7` in 62px programme icon chips).
  Brand/social glyphs (Facebook, X, LinkedIn, YouTube) come from Tabler too.
- **File icons** in `public/icons/` (stars, check, chevrons, quote, FAQ glyphs)
  are used where the design needs a filled/decorative mark — reference by path,
  pair with `aria-hidden`.
- Programme icons are mapped in `Programs.tsx` (`programIcons` record keyed by
  the `icon` string in `content.ts`). Adding a programme = add a Tabler icon
  there, keep the 62px green circle + white glyph treatment.
- Programme cards lead with a 170px photo band (`program.image`/`program.alt`
  in `content.ts`, files in `public/images/program-<slug>.jpg`); the 62px icon
  circle overlaps the band (`-mt-[31px]`). Photos are pre-cropped to ~2.35:1
  so subjects survive the band at every width. **Gotcha:** Next's image
  optimizer caches by path — after replacing an image file in place, clear
  `.next/cache` or the old render keeps being served locally.
- Primary buttons carry an arrow-up-right that **rotates 45° on hover**
  (built into `Button` — don't re-implement).

### 8.2 Shared motion primitives (`src/components/ui/`)
| Component | What it does | Key props / defaults |
|---|---|---|
| `Reveal` | Fade + rise on scroll into view | `y=28`, `duration .65`, ease `[0.22,1,0.36,1]`, `viewport margin -60px`, `once: true`; `delay` for stagger (0.08 steps); `as="li"` for list items |
| `Button` | Pill CTA, variants `primary`/`light`/`outline` | internal→`next/link`, external→`<a target=_blank rel=noreferrer>`; arrow icon unless `icon={false}` |
| `AnimatedNumber` | Counts up when visible | respects reduced motion (renders final value) |
| `Parallax` | Scroll-linked subtle movement (Hero) | use sparingly, small distances only |

### 8.3 Motion rules
- Entrance: opacity 0→1 + `y 28→0`, 0.65s, ease `[0.22, 1, 0.36, 1]`. Nothing bouncier.
- Stagger siblings with `delay = (index % columns) * 0.08`.
- **Tickers:** `.marquee-track` (CSS, `marquee-x` keyframes, default 46s) —
  content is duplicated in markup for a seamless loop; pause on hover/focus-within
  is already defined. Don't change the −50% loop math.
- **Floating pills** in Hero/About use `.float-slow` / `.float-slower`
  (`float-y` ±9px, 6s/7.5s ease-in-out infinite).
- **Accordions** (Outcomes, FAQ): height animation via Motion, chevron rotates,
  `aria-expanded` on the button, only one pattern per section type — reuse
  `OutcomeAccordion` rather than writing a third accordion.
- **Carousel** (Vision/Mission): dots + prev/next affordances from
  `TestimonialCarousel`; keep the `aria-label` describing content, not people.
- **Header:** entrance animation on load; mobile menu animates open/closed,
  closes on link click, Escape key, and manages focus. The menu-close-on-navigate
  pattern is click handlers on links — **never** `useEffect` + `setState` on
  pathname (it fails the `react-hooks/set-state-in-effect` lint rule).
  ⚠️ The mobile panel **must render outside the `<header>` element** (as a
  fragment sibling): once scrolled, the header carries `backdrop-blur-md`, and
  `backdrop-filter` makes an ancestor the containing block for `fixed`
  descendants — a panel nested inside would collapse into the header's box
  after any scroll (only the first link would peek out).
- Hover states: color shifts + tiny translate (`hover:-translate-y-1`) on cards,
  arrow rotation on buttons. Transitions 300ms (color) / 500ms (cards).
- Smooth anchor scrolling is global (`scroll-behavior: smooth`).

### 8.4 Reduced motion (mandatory)
`globals.css` already kills CSS animations/transitions under
`prefers-reduced-motion: reduce`, and every Motion component must check
`useReducedMotion()` (Reveal and AnimatedNumber already do — follow them).
New animations that ignore this are defects.

---

## 9. Page structure (Home)

Section order is fixed in `src/app/page.tsx`. **Do not reorder casually** —
nav/footer anchors depend on it. Each section is its own component in
`src/components/sections/` (split helpers like the accordion/carousel live
beside their section).

| # | Component | Anchor id | Content today |
|---|---|---|---|
| 1 | `Hero` | `#top` | Tagline H1, intro, CTAs, floating cards, portrait |
| 2 | `BrandTicker` | `#brand-heading` | Division names marquee |
| 3 | `About` | `#about` | Intro copy, divisions pills, animated counters (9 fields · 10 services · 6 channels · 3 divisions) |
| 4 | `Programs` | `#program-section` | 9 training programme cards |
| 5 | `Portfolio` | `#course-section` | SIWES/IT opportunities ticker cards |
| 6 | `Outcomes` | `#outcomes-section` | Business model — 6 revenue channels accordion |
| 7 | `Features` | `#feature-section` | 10 digital services, 2 columns × 5 (light/green) |
| 8 | `Testimonials` | `#testimonials-section` | Vision/Mission/Goal carousel |
| 9 | `Pricing` | `#pricing-section` | 3 business divisions (featured middle card) + roadmap note |
| 10 | `Faq` | `#faq-section` | 4 FAQs |
| 11 | `CallToAction` | — | Alternate tagline, closing copy, CTA button |

- Every section: `<section id aria-labelledby="<id>-heading">` with the heading
  carrying that matching id. Keep this pairing — it's the a11y contract.
- Header nav: Home `/`, Programmes `/#program-section`, Divisions
  `/#pricing-section`, About Us `/#about`, CTA button → `/contact`.
- Footer: wordmark + tagline, Explore/Resources link columns (from
  `footerColumns`), social icons, Back-to-top, copyright + alternate tagline.
- `/contact`: heading, intro, contact-details rail, `ContactForm`, socials.
  Its metadata is exported from `src/app/contact/page.tsx`.

---

## 10. Content system (`src/lib/content.ts`)

**This file is the content source of truth.** It exports typed arrays:
`navLinks`, `programs` (9), `portfolio` (3), `outcomes` (6 revenue channels),
`featureColumns` (2 × 5 services), `testimonials` (Vision/Mission/Goal),
`pricingPlans` (3 divisions), `faqs` (4), `footerColumns`, `socialLinks`,
`aboutCounters`, `contactTopics`.

Rules:
- Edit copy **here**, not inside section components. Section files may contain
  their own heading/intro copy only where they already do.
- Keep the exported type names and field shapes stable — sections import them.
- When adding an item (e.g. a 10th programme), add the data here + any icon
  mapping in the section (`Programs.tsx` `programIcons`), then check the grid
  still balances at all breakpoints.
- Real, supplied copy only. Don't invent services, stats, names, or prices.
  The counts are the design: 9 fields, 10 services, 6 channels, 3 divisions.
- British spelling in all copy (programmes, organisation, customised).

### Forms (`ContactForm.tsx`)
- React Hook Form + Zod schema; fields: full name, email, phone, topic (select
  from `contactTopics`), program (select from the 9 `programs` titles in
  `content.ts`), message, consent checkbox. Errors render under fields.
  Field keys double as the submitted `name` attributes
  (`full_name`, `email`, `phone`, `topic`, `program`, `message`) — keep them.
- **Web3Forms** (no own backend): the `<form>` posts natively to
  `https://api.web3forms.com/submit` with hidden `access_key` + `subject`
  inputs. RHF validates first, then the handler calls the captured form's
  native `submit()` — don't change this to a fetch/`preventDefault` flow,
  don't rename fields away from the `name` attributes Web3Forms expects, and
  never read `event.currentTarget` inside the RHF callback: RHF awaits
  validation first, by which time React has cleared `currentTarget`, so
  `event.currentTarget.submit()` silently no-ops (valid forms would appear
  to "send" but nothing is posted). Capture `const form =
  event.currentTarget` synchronously in the JSX handler, then
  `handleSubmit(() => form.submit())(event)`.
  The real `access_key` is set in `ContactForm.tsx` (it is public by design —
  Web3Forms keys are meant to live in frontend HTML; rotate it anytime from
  the web3forms.com dashboard). There is no other secret/config to wire up.

---

## 11. Accessibility checklist

- Skip-to-content link is in `layout.tsx` — don't remove it.
- Global `:focus-visible` ring (2px green, 3px offset) — never `outline: none`
  without a replacement.
- Headings labelled via `aria-labelledby` (§9 pairing); one `h1` per page.
- Icon-only buttons/links get `aria-label` (socials, carousel controls, counters).
- Decorative images/icons: `alt=""` or `aria-hidden="true"`; meaningful images:
  descriptive alt (§7).
- Accordions: `aria-expanded`, button semantics, keyboard operable.
- Mobile menu: Escape closes, focus is managed, links close the menu.
- Color contrast: `body` text `#4F635E` on white/soft is the floor for body
  copy — don't go lighter for text (large/display text excepted).
- Reduced motion (§8.4) is an accessibility requirement, not a polish item.

---

## 12. SEO & metadata

- Defaults live in `src/app/layout.tsx` (`metadataBase` from `lib/site.ts`
  `SITE_URL`, title template `"%s | DHETech"`, description, keywords, authors,
  canonical `/`, robots directives, OpenGraph + Twitter cards with image
  `/images/og-image.jpg` 1200×630 incl. `og:url`/`locale en_NG`/`image:alt`;
  viewport `themeColor #003B2D`). Per-route pages (e.g. `/contact`) declare
  their own canonical + full OpenGraph/Twitter block.
- **Icons via file conventions** (`src/app/favicon.ico`, `icon.png`,
  `apple-icon.png`) — do not re-add `metadata.icons`; conventions emit the
  `<link>` tags and make `/favicon.ico` serve the company mark (the template's
  stale Next.js `favicon.ico` previously shadowed the correct PNG). Regenerate
  with `python3 .shot/make-icons.py`.
- `src/app/manifest.ts` (192/512 icons), `robots.ts`, and `sitemap.ts`
  (prerendered via `use cache`) serve `/manifest.webmanifest`, `/robots.txt`,
  `/sitemap.xml`. Site name/URL/description constants live in `src/lib/site.ts`.
  `layout.tsx` emits Organization/LocalBusiness + WebSite JSON-LD (logo
  `/favicon.png`, email, Ibadan `PostalAddress` + telephone from
  `lib/site.ts`; `sameAs` omitted until real social profile URLs replace
  the placeholders in `content.ts`). The same NAP renders in the footer
  `<address>` and the contact rail (“Call us” / “Visit us”).
- Per-route pages export their own `metadata` (see `contact/page.tsx`) and rely
  on the template — page titles are short (`Contact | DHETech` via template).
- Keep the shortened default title from §3 (full tagline lives in the H1).
  Update keywords when the offering changes; don't keyword-stuff.
- **Client components:** any file using hooks/Motion state/"use client" must
  have `"use client";` as its **first line** (the linter/Next require it and
  the Header depends on this ordering).

---

## 13. Do / Don't

**Do**
- Build new sections from `Reveal` + `Button` + token classes, copying the
  closest existing section's container/padding pattern.
- Put copy in `content.ts`; keep counts (9/10/6/3) accurate.
- Check 1380 / 768 / 390 widths and reduced-motion behaviour after changes.
- Keep headings single-line on desktop where the design is single-line
  (step sizes down at `md` instead — §5).

**Don't**
- Don't use the legacy template logos in `public/logos/` (eductix/logoipsum —
  only the `dhetech-*` files are ours) or the word "Eductix"
  anywhere in `src/`. Don't reintroduce template people/prices/copy.
- Don't hard-code hex colors, pixel fonts, or shadow styles outside
  `globals.css` token definitions.
- Don't add a UI kit, icon font, state library, CMS, or backend "just in case".
- Don't use `useEffect` to sync state from props/pathname (lint error) —
  use event handlers or derive during render.
- Don't animate layout properties (width/height/top) for entrances — use
  transform + opacity via Motion (accordions excepted, via its existing helper).
- Don't reorder Home sections or rename anchor ids without updating
  `navLinks`/`footerColumns` in `content.ts` (§9).
- Don't write "program" (American) — it's **Programmes**.

---

## 14. Workflow: making changes

**Changing copy**
1. Edit `src/lib/content.ts` (or the section's existing heading copy).
2. Check length-sensitive spots (Features rows, card titles) at 768px.
3. `npx tsc --noEmit` → `npm run lint` → `npm run build`.

**Adding a section**
1. Create `src/components/sections/<Name>.tsx`; copy the container pattern:
   `<section id="…" aria-labelledby="…-heading" className="bg-… py-14 sm:py-16 lg:py-[60px]">`
   with inner `mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-0`.
2. Wrap blocks in `<Reveal>`; use `<Button>` for CTAs; tokens only.
3. Insert into `src/app/page.tsx` order and add nav/footer links in
   `content.ts` if it needs an anchor.
4. Verify at 1380/768/390 + reduced motion.

**Adding an image/icon**
1. Drop the file in `public/images/` or `public/icons/` (real assets only).
2. Reference `/images/<file>` with descriptive alt, or map Tabler icons per §8.1.

**Verification checklist (every change)**
- [ ] `npx tsc --noEmit` clean
- [ ] `npx eslint src --max-warnings=0` clean (run as `npm run lint` too)
- [ ] `npm run build` succeeds; `/` and `/contact` static
- [ ] No horizontal overflow at 1380 / 768 / 390
- [ ] Headings/cards don't wrap awkwardly at tablet width
- [ ] Keyboard: focus rings visible, menus/accordions operable, Escape closes menu
- [ ] Reduced-motion: content visible, nothing animates wildly
- [ ] No leftover template brand text (`grep -i eductix src/` → no matches)

---

## 15. Known limitations & technical debt

| Item | Status / guidance |
|---|---|
| Hero grid background | CSS recreation (lines + glows); original transparent artwork isn't usable as-is |
| Contact form | Web3Forms access key is configured in `ContactForm.tsx` (test key — rotate it in the web3forms.com dashboard before relying on it long-term) |
| Domain | `metadataBase` assumes `https://www.dhetech.com.ng` — confirm when DNS is live |
| Social links | Point to platform homepages until real profile URLs are supplied (edit `socialLinks` in `content.ts`) |
| `public/logos/` (legacy files) | The eductix/logoipsum files are unused leftovers — safe to delete; the `dhetech-*` files in the same folder are live and must stay |
| `package.json` name | Still `eductix` — cosmetic |
| Counters in headless screenshots | May read `0` mid-animation in frozen-time captures; in a real browser they count up on scroll (reduced-motion shows final value immediately) |
| QA artifacts | `.ref/` (reference captures) and `.shot/` (verification screenshots) are deletable and not part of the app |
| Logo lockups | Generated from supplied `dhetech_ink.png` (magenta keyed out, counters knocked out, recoloured to tokens) by `.shot/make-logo.py` — re-run it if the source artwork changes |

---

*Last updated against the codebase at Next.js 16.5.1 / Tailwind v4 / motion 15.
If you change a token, a component in `ui/`, or the section order, update this
file in the same commit.*
