# Program Card Images — Design (short)

**Intent:** Every programme card in `#program-section` gets a real photo that
shows the activity it teaches, performed by Black African learners — so a
visitor understands each programme in one glance. Approved by the user on
2026-12-10 ("make sure it's very perfect").

**Approaches considered**

- **A. Photo strip on top of each card (chosen).** Full-width photo band across
  the top of the card; existing icon circle overlaps the band's bottom edge;
  title + description below. Matches the Portfolio section's image treatment,
  keeps text on flat card background (always readable), section grows ~170px/row.
- B. Full-card background photo with dark overlay. Rejected: breaks the site's
  flat minimal card language previously used everywhere; readability depends
  on each photo.
- C. Small thumbnail beside the icon. Rejected: too small to show the activity.

**Design**

- Card becomes `overflow-hidden rounded-card`; top band `h-[170px]`, photo
  `object-cover`, subtle `group-hover:scale-[1.03]` over 700ms (same as
  Portfolio images).
- Icon circle (62px, green) overlaps the band via `-mt-[31px]`; title and
  description pinned to the card bottom (`mt-auto`) so grid rows align.
- `Program` type gains `image` and `alt`; all 9 entries populated in
  `src/lib/content.ts` (single source of truth, unchanged pattern).
- Photos: real stock via the local tteg API (`TTEG_API_URL=http://127.0.0.1:8080`),
  saved as `public/images/program-<slug>.jpg`; Free Image Library (Openverse)
  is fallback only. Every subject is a Black person doing the programme's
  actual activity; alt text describes the chosen photo exactly.
- No design-token, copy, or section-order changes. Card hover lift/border
  behaviour preserved.

**Verification:** every candidate viewed full-size before use; production
build, `tsc --noEmit`, `eslint --max-warnings=0`; screenshots of the section
at 1380 / 768 / 390px.
