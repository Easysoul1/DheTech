# Program Card Images Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a subject-matched photo strip to the top of all 9 programme cards in `#program-section`, keeping the existing icon/title/description design below it.

**Architecture:** `Program` in `src/lib/content.ts` gains `image` + `alt` fields (the site's single content source). `Programs.tsx` renders a full-width 170px photo band at the card top (mirroring the Portfolio image treatment), with the existing 62px icon circle overlapping the band's bottom edge. Photos are real stock of Black African people performing each programme's actual activity, sourced through the local tteg API with Free Image Library (Openverse) as fallback.

**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, `next/image`, tteg CLI against local API.

**Spec:** `docs/superpowers/specs/2026-12-10-program-card-images-design.md`

## Global Constraints

- Every photo shows Black person/people doing the programme's actual activity (no generic office/laptop filler, no white subjects).
- Alt text describes the chosen photo exactly (subject, activity, framing) — never the programme name alone.
- Save photos as `.jpg`, 1080px wide, under `public/images/program-<slug>.jpg`.
- Slugs: `software`, `ai`, `cybersecurity`, `data`, `cloud`, `networks`, `web-mobile`, `uiux`, `games`.
- Preserve: site radii tokens, card hover lift/border, `Reveal` delays pattern, section copy, 3-column grid at `lg`, 2 at `md`, 1 below.
- Use the design's exact card geometry: band `h-[170px]`, icon `-mt-[31px]`, image hover `group-hover:scale-[1.03]` 700ms.
- Verification commands must pass: `npm run build`, `npx tsc --noEmit`, `npx eslint src --max-warnings=0`.

## Review Focus

- **Wrong-activity photo** (e.g. generic laptop smile for Cybersecurity) — a programme card whose photo doesn't show its discipline's activity fails the user's "match with what we're doing" requirement.
- **Cropped-out subject at 390px** — object-cover on a tall/narrow source can cut the person out on mobile; every band must keep the subject visible at all three widths.
- **Alt text drifting from the photo** after a late swap — the alt from the rejected candidate must never survive into `content.ts`.
- **Grid row misalignment** — cards in a row must keep equal heights with titles/descriptions bottom-aligned after the band is added.
- **Broken image on a slug typo** — every `image` path in `content.ts` must resolve to a saved file (build passes either way; only visual check catches it).

---

### Task 1: Source and verify 9 programme photos

**Files:**
- Create: `public/images/program-software.jpg`, `program-ai.jpg`, `program-cybersecurity.jpg`, `program-data.jpg`, `program-cloud.jpg`, `program-networks.jpg`, `program-web-mobile.jpg`, `program-uiux.jpg`, `program-games.jpg`

**Interfaces:**
- Consumes: tteg CLI with `TTEG_API_URL=http://127.0.0.1:8080` (`tteg search "<q>" -n 8 --orientation landscape` from the tteg-work cache dir); results JSON has `results[].id/title/image_url/thumb_url`.
- Produces: 9 verified `.jpg` files; the exact visual facts Task 2's `alt` strings must describe.

- [ ] **Step 1: Run the 9 searches** (local API, landscape, n=8; space calls ~2s apart)

Queries: software = "black software developer coding on laptop"; ai = "black data scientist artificial intelligence multiple monitors"; cybersecurity = "black cybersecurity analyst security monitors operations"; data = "black woman data analyst charts dashboard"; cloud = "black engineer server room cloud infrastructure"; networks = "african network engineer server racks"; web-mobile = "black developer mobile app smartphone laptop building"; uiux = "black designer ux wireframe sketching workspace"; games = "black game developer graphics workstation monitors".

- [ ] **Step 2: Build a contact sheet per search** (thumbs at w=700, 420px tiles with id+title labels) and **view each sheet**. Reject: white/non-Black subjects, wrong activity, B&W, text/logos dominating, faces turned away.

- [ ] **Step 3: Download the full-size pick per programme** via `image_url`; **view each full-size**. Confirm subject/activity/framing and that a 170px-tall full-width band crop (aspect ~2.4:1 at desktop card width) keeps the person and activity in frame; if the subject sits high/low, note the crop for Task 3 (band uses `object-center` default — pick photos whose subject survives a centre band crop).

- [ ] **Step 4:** If any slot has no acceptable tteg result, fall back to Free Image Library MCP `find_images` (licences `cc0`/`pdm`/`by` only; direct Openverse already evaluated as weak for people-in-activity shots, so broaden queries: "african developer laptop code", "server room engineer", etc.).

- [ ] **Step 5:** Save finals to `public/images/program-<slug>.jpg`; print sizes; sanity-check all 9 exist.

### Task 2: Add image + alt to programme content

**Files:**
- Modify: `src/lib/content.ts` — `Program` type (lines ~11-15) and `programs` array (lines ~17-61)

**Interfaces:**
- Consumes: Task 1's files and verified photo descriptions.
- Produces: `Program.image: string` (e.g. `"/images/program-software.jpg"`) and `Program.alt: string` on all 9 entries.

- [ ] **Step 1:** Extend the type: add `image: string; alt: string;` to `Program`.

- [ ] **Step 2:** Add `image`/`alt` to each of the 9 programmes. Alt describes the actual chosen photo (who + doing what + where/framing), written from the full-size view in Task 1 Step 3 — not from the search title.

- [ ] **Step 3:** `grep -n "program-" src/lib/content.ts` — 9 matches, slugs exactly as in Global Constraints.

### Task 3: Render the photo band in Programs.tsx

**Files:**
- Modify: `src/components/sections/Programs.tsx` — imports (add `Image`), card `<article>` (line 56) and its children (lines 57-68)

**Interfaces:**
- Consumes: `program.image`, `program.alt` from Task 2.
- Produces: card markup — band div, overlapping icon, bottom-pinned text block.

- [ ] **Step 1:** Add `import Image from "next/image";`.

- [ ] **Step 2:** Restructure the article:
  - article class: `group flex h-full flex-col overflow-hidden rounded-card border border-line bg-[#e6efea] transition-all duration-500 hover:-translate-y-1 hover:border-green/40 hover:bg-mist hover:shadow-[0_30px_60px_-40px_rgba(0,59,45,0.5)]` (drop `min-h-[240px] lg:min-h-[280px]` and padding `p-7 sm:p-8`).
  - First child: `<div className="relative h-[170px] shrink-0 overflow-hidden bg-soft">` containing `<Image src={program.image} alt={program.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />`.
  - Content div: `<div className="flex flex-1 flex-col px-7 pb-7 sm:px-8 sm:pb-8">`.
  - Icon span: add `-mt-[31px] relative z-10` to its existing classes (62px circle, half overlapping the band).
  - Text block: replace `mt-auto pt-10` with `mt-auto pt-8`.

- [ ] **Step 3:** Read the resulting file end-to-end once for structure sanity (band → content → icon → text).

### Task 4: Verify — build, checks, screenshots

**Files:**
- No code files; QA screenshots to `.shot/program-images-1380.png`, `-768.png`, `-390.png`.

- [ ] **Step 1:** `npm run build` → success; then `npx tsc --noEmit` → clean; `npx eslint src --max-warnings=0` → clean.

- [ ] **Step 2:** Start prod server (`npm run start`, port 3000; kill any existing listener first), CDP-capture `#program-section` at 1380, 768, 390 widths (existing `cdp-shots.mjs` pattern in the tteg-work cache; scroll to element, wait ~1.6s for reveals).

- [ ] **Step 3:** View all three screenshots: every band shows a Black subject doing the right activity; no subject cropped out at 390; rows aligned; icon overlaps band cleanly; no layout overflow. Fix and re-shoot if any fail.

- [ ] **Step 4:** Stop the server (`lsof -ti:3000 | xargs kill`).
