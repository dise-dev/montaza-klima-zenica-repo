# Frontend Implementation Plan — Montaža Klima Zenica

This document turns the frontend improvement brainstorm into a trackable plan.  
**Scope:** UI/UX, content, markup, client-side behavior, and static assets only — no new backend features unless noted as “wire later.”

**How to use:** Check boxes as you complete items. Phases are ordered by impact and dependency; you can parallelize within a phase where noted.

---

## Progress overview

| Phase | Focus | Status |
|-------|--------|--------|
| [Phase 0](#phase-0--foundation--quick-wins) | Foundation & quick wins | 🟡 In progress |
| [Phase 1](#phase-1--navigation-information-architecture--anchors) | Nav, IA, anchors | ✅ Done |
| [Phase 2](#phase-2--design-system--typography) | Design tokens & fonts | 🟡 In progress |
| [Phase 3](#phase-3--contact-flow--conversion) | Contact flow & conversion | 🟡 In progress |
| [Phase 4](#phase-4--product-catalog) | Product catalog | 🟡 In progress |
| [Phase 5](#phase-5--trust-content--local-seo-markup) | Trust, content, SEO markup | 🟡 In progress |
| [Phase 6](#phase-6--gallery--media) | Gallery & media | ⬜ Not started |
| [Phase 7](#phase-7--reviews-section) | Reviews section | ⬜ Not started |
| [Phase 8](#phase-8--accessibility--polish) | Accessibility & polish | ⬜ Not started |
| [Phase 9](#phase-9--performance--cleanup) | Performance & cleanup | ⬜ Not started |

Update the Status column: ⬜ Not started → 🟡 In progress → ✅ Done

---

## Phase 0 — Foundation & quick wins

Low effort, high clarity. Do first.

### 0.1 HTML document & meta (`index.html`)

- [x] Set `lang="bs"` on `<html>`
- [x] Update `<title>` to Bosnian business title (remove “React SPA”)
- [x] Add `<meta name="description">` (1–2 sentences, Bosnian, keywords: montaža, Zenica, klima)
- [ ] Replace favicon (`/vite.svg` → brand favicon in `public/`)
- [ ] Replace `og:image` and `twitter:image` with branded image in `public/` (1200×630)
- [x] Add `og:title`, `og:description`, `og:locale` (`bs_BA`) as appropriate

### 0.2 Copy & locale consistency

- [ ] Audit all user-facing strings for Bosnian (remove or translate English leftovers)
- [x] Fix “Podrucje rada” → “Područje rada” (and similar diacritics)
- [x] Replace “Troubleshooting/Kvarovi” with fully Bosnian label in contact service options
- [ ] Align CTA wording site-wide (decide: “Rezervišite termin” vs “Zatražite ponudu” — document choice in this file)

### 0.3 Product card honesty (quick)

- [x] Remove hardcoded 5-star row from `ProductCard` **or** replace with neutral “Popularno” / remove until real ratings exist
- [x] Stop showing “WiFi upravljanje” when not in product data (see Phase 4 for structured fields)

### 0.4 Brand filter cleanup

- [ ] Hide brand chips with zero products (MITSUBISHI, VIVAX, etc.) **or** show disabled state with “Uskoro”
- [ ] Optional: show count per brand on chips, e.g. `GREE (2)`

**Phase 0 exit criteria:** Page metadata correct, copy consistent, no misleading stars/WiFi on cards, empty brands handled.

---

## Phase 1 — Navigation, information architecture & anchors

### 1.1 Section order vs navbar

Current mismatch: nav lists Galerija before Recenzije; page order is Recenzije then Galerija.

- [x] Decide canonical order (recommended: match nav — Galerija then Recenzije)
- [x] Reorder sections in `App.tsx` to match
- [x] Verify all `href="#..."` targets still work after reorder

### 1.2 Missing nav targets

- [x] Add `id="podrucje"` (or similar) to `ServiceLocations`
- [x] Add `id="zasto-mi"` to `CTASection`
- [x] Add nav links: “Područje rada”, “Zašto mi?” (labels per copy audit)
- [ ] Optional: add “Usluge” once Phase 5 services block exists

### 1.3 Scroll offset for fixed navbar

- [x] Add `scroll-margin-top` on section roots **or** `scroll-padding-top` on `html` (height ≈ navbar, ~80px)
- [ ] Test anchor jumps from Hero, navbar, and mobile menu on sm/md/lg breakpoints

### 1.4 Mobile menu behavior

- [x] Close menu on anchor click (already partially done — verify all new links)
- [ ] Optional: highlight active section in nav on scroll (IntersectionObserver)

**Phase 1 exit criteria:** Nav order matches page; every nav item lands correctly without content hidden under navbar.

---

## Phase 2 — Design system & typography

### 2.1 Tailwind theme tokens

- [x] Extend `tailwind.config.js` with brand colors, e.g. `brand.navy`, `brand.teal`, `brand.teal-light`
- [x] Add shared gradients or utility classes (replace repeated inline `linear-gradient(...)`)
- [ ] Standardize radii (`rounded-xl`, `rounded-2xl`) and shadow tokens if needed

### 2.2 Refactor hardcoded colors

- [x] Replace `#10375c`, `#028090`, `#00a896`, etc. in components with theme classes
- [x] Keep gradient hero/CTA/footer visually equivalent (screenshot before/after)

### 2.3 Typography

- [ ] Choose heading + body fonts (e.g. Google Fonts via `index.html` or `@import` in `index.css`)
- [ ] Apply font families in Tailwind `fontFamily` extend
- [ ] Tune existing uppercase eyebrow labels (tracking, size) for consistency

### 2.4 Logo & favicon alignment

- [ ] Ensure `Logo.tsx` matches favicon/OG branding
- [ ] Optional: export PNG/SVG logo assets to `public/` for footer and meta

**Phase 2 exit criteria:** No scattered hex in components (except rare exceptions documented); fonts loaded; visual parity with pre-refactor.

---

## Phase 3 — Contact flow & conversion

### 3.1 Contact as overlay (not full page swap)

- [x] Change `App.tsx` so `ContactPage` renders as modal/drawer over homepage (not replacing entire tree)
- [x] Preserve scroll position when opening/closing contact
- [x] `body` scroll lock while modal open (optional but recommended)

### 3.2 Product context in inquiry

- [ ] Extend reserve handler to pass full product: `id`, `brand`, `model`, `price` (not brand only)
- [ ] Show chip/summary in form: “Odabrano: BRAND Model — X KM”
- [ ] Include product details in inquiry `message` placeholder or append to submitted message (UI prefill; backend field optional later)

### 3.3 Auth panel simplification (UI only)

- [ ] Default view: inquiry form primary
- [ ] Move login/register behind collapsible “Imate nalog?” **or** remove auth panel from v1 UI (product decision — check one)
- [ ] If removed: delete unused auth state/UI; keep `supabase` import only where still needed (reviews)

### 3.4 CTA copy alignment

- [ ] Update product card button per Phase 0 wording decision (e.g. “Zatražite ponudu za ovaj model”)
- [ ] Ensure Hero / Navbar / CTA section use consistent verb (“termin” vs “ponuda”)

### 3.5 Modal accessibility (ties to Phase 8)

- [x] `role="dialog"`, `aria-modal="true"`, labelled title
- [ ] Focus trap, Escape to close, return focus to trigger
- [x] Fix close button positioning (`relative` on modal panel)

### 3.6 Code organization

- [ ] `React.lazy` + `Suspense` for `ContactPage` if bundle size matters
- [ ] Extract shared form field components if duplication grows

**Phase 3 exit criteria:** User can open contact from any CTA without losing page context; selected product visible in form; modal usable with keyboard.

---

## Phase 4 — Product catalog

### 4.1 Structured product data

- [x] Extend `Product` type in `src/data/products.ts` with explicit fields, e.g.:
  - `heatingMinC`, `kw`, `areaSqm`, `wifi: boolean`, optional `noiseDb`, `features: string[]`
- [x] Migrate existing `spec` strings into structured fields
- [x] Derive display strings in UI from structure (no `spec.split(',')` in `ProductCard`)

### 4.2 Product imagery

- [ ] Add `imageUrl` (or `imageUrls`) per product or per brand fallback
- [ ] Place assets in `public/products/` (WebP preferred)
- [ ] Card layout: image top, lazy load, alt text in Bosnian
- [ ] Loading skeleton / placeholder while image loads

### 4.3 Filters & sorting

- [ ] Sort: cijena ascending / descending
- [ ] Optional filters: max price, kW, m² range, energy class
- [ ] Mobile: horizontal scroll brand bar with fade edge or wrap improvement
- [ ] Sticky sub-header for filters when scrolling catalog (optional)

### 4.4 Empty & “coming soon” states

- [ ] Per Phase 0: hidden or disabled empty brands
- [ ] Improve empty state CTA: link/button to open contact modal

### 4.5 Comparison / room helper (optional, larger)

- [ ] “Koji kW za moju prostoriju?” simple wizard (m² input → highlight matching products)
- [ ] Or side-by-side compare checkbox max 2–3 products (stretch goal)

**Phase 4 exit criteria:** Cards show real structure, honest specs, images; filters useful on mobile and desktop.

---

## Phase 5 — Trust, content & local SEO (markup)

### 5.1 New “Usluge” section

- [ ] Create section component: icon grid (prodaja, servis, čišćenje, dijagnostika, savjetovanje)
- [ ] Place after Hero or before Ponuda (decide in IA)
- [ ] Add `id="usluge"` and nav link

### 5.2 “Šta je uključeno u cijenu”

- [ ] Checklist block near catalog header (montaža, materijal, test run, cleanup — align with business truth)
- [ ] Visually echo green inclusion note on cards (avoid duplicate noise — one canonical block)

### 5.3 FAQ

- [x] Accordion component (freon, garancija, zimsko grijanje, buka, rok montaže, plaćanje)
- [x] `id="faq"` + optional nav link “Česta pitanja”
- [x] Bosnian copy, short answers

### 5.4 Trust badges

- [ ] Row of brand logos (authorized dealer — use official assets where allowed)
- [ ] Optional: “Ovlašteni servis” badge repeat near CTA with icons

### 5.5 Service area enrichment

- [ ] Static map image or Google Maps embed in `ServiceLocations`
- [ ] Note: “Zovite za lokacije van liste” if true
- [ ] Click-to-call `tel:` link for phone (same number as WhatsApp footer)

### 5.6 Process strip (“Kako radimo”)

- [ ] 3 steps: Upit → Dogovor/termin → Montaža (icons + one line each)
- [ ] Place between Hero and Ponuda or after CTA

### 5.7 Response time / hours (copy only)

- [ ] Near contact CTA: “Odgovaramo u roku od 24h” and/or radno vrijeme if known

### 5.8 Structured data (optional markup, no backend)

- [ ] JSON-LD `LocalBusiness` in `index.html` (name, area, phone, url when deployed)

**Phase 5 exit criteria:** New visitor can answer “what do they do, what’s included, why trust them” without scrolling entire catalog.

---

## Phase 6 — Gallery & media

### 6.1 Replace stock imagery

- [ ] Replace Pexels URLs with owned photos in `public/gallery/`
- [ ] Categories: stambeno, poslovno, servis (folder or metadata tag)
- [ ] Bosnian `alt` text per image

### 6.2 Lightbox

- [ ] Click thumbnail → fullscreen overlay
- [ ] Keyboard: Escape close, arrows prev/next
- [ ] Focus trap in lightbox; restore focus on close

### 6.3 Gallery UX enhancements

- [ ] Optional filter tabs by category
- [ ] `loading="lazy"` + `srcset`/`sizes` for responsive images

### 6.4 Video block

- [ ] Replace placeholder phone UI with real `<video>` or YouTube/Vimeo embed
- [ ] Poster image from your footage
- [ ] `prefers-reduced-motion`: show poster only, no autoplay
- [ ] If no video yet: remove play affordance or label clearly “Video uskoro”

**Phase 6 exit criteria:** Gallery proves real work; video either works or is honestly labeled; lightbox usable.

---

## Phase 7 — Reviews section

### 7.1 Featured reviews presentation

- [ ] Optional carousel for top 3 (swipe on mobile)
- [ ] Header with aggregate line if computable from list: “Prosjek X od N recenzija” (client-side from loaded data)

### 7.2 External social proof (links only)

- [ ] Buttons/links: Google reviews, Facebook page (open in new tab)
- [ ] No scraping — UI links only

### 7.3 Submit expectations

- [ ] Add copy: “Recenzija se objavljuje nakon odobrenja” if moderation is intended (frontend copy; moderation is backend/policy)

### 7.4 Seed data strategy

- [ ] Document when to remove `SEED_REVIEWS` after enough real reviews
- [ ] Avoid duplicate-looking names when merging seed + Supabase (dedupe by id or flag seeds)

**Phase 7 exit criteria:** Reviews feel credible; submission expectations clear; featured block not static forever.

---

## Phase 8 — Accessibility & polish

### 8.1 Global a11y

- [ ] Skip link: “Preskoči na sadržaj” → `#ponuda` or main landmark
- [ ] Landmark regions: `<header>`, `<main>`, `<footer>` in `App` structure
- [ ] Visible focus styles on buttons/links (theme-colored `ring`)

### 8.2 Forms

- [ ] Associate `<label>` with all inputs (contact + reviews; some already partial)
- [ ] `aria-invalid` + `aria-describedby` on validation errors
- [ ] Don’t rely on color alone for errors (icon or text)

### 8.3 Animation

- [ ] Reduce nested `ScrollReveal`: animate section headers only, not every product/review card
- [ ] Verify `motion-reduce` still disables transforms site-wide
- [ ] Optional: respect `prefers-reduced-motion` for hover scale effects

### 8.4 Mobile sticky action bar

- [ ] After scroll past Hero: floating bar with WhatsApp + primary CTA (Rezervacija/Ponuda)
- [ ] Safe area padding for notched phones
- [ ] Does not cover focused inputs or modal submit buttons

**Phase 8 exit criteria:** Keyboard-only path through nav, contact, gallery lightbox; reduced motion respected; mobile CTA always reachable.

---

## Phase 9 — Performance & cleanup

### 9.1 Images

- [ ] Self-host all critical images (no hotlinked Pexels in production)
- [ ] WebP with JPEG fallback where needed
- [ ] Explicit `width`/`height` on above-the-fold images to limit CLS

### 9.2 JavaScript

- [ ] Lazy-load `ContactPage` (if not done in Phase 3)
- [ ] Audit Lucide imports (per-icon imports if bundle grows)
- [ ] Single IntersectionObserver pattern for scroll animations if refactored

### 9.3 CSS

- [x] Consolidate duplicate gradient definitions into theme/utilities (Phase 2)
- [ ] Purge unused Tailwind classes after large refactors (`npm run build` size check)

### 9.4 Dependencies & tooling

- [ ] Run `npx update-browserslist-db@latest` (warning in dev console)
- [ ] Document `npm run build` + `npm run preview` as pre-deploy check

**Phase 9 exit criteria:** Lighthouse-friendly baseline (LCP image, no layout shift on hero); no external image dependency for core content.

---

## Cross-cutting checklist (do throughout)

### Testing matrix

- [ ] Chrome / Firefox / Safari (or Edge)
- [ ] Viewports: 320px, 375px, 768px, 1280px
- [ ] Contact modal: open from Hero, Navbar, product card, CTA section, mobile bar
- [ ] Anchor navigation from every nav item
- [ ] Form validation empty submit
- [ ] `prefers-reduced-motion: reduce` in devtools

### Regression guards

- [x] `npm run typecheck` passes after each phase
- [ ] `npm run lint` passes
- [x] `npm run build` succeeds before deploy
- [ ] Supabase-powered flows still work (reviews submit, inquiry submit) — no backend changes required for UI-only phases

### Content owner tasks (non-dev, block UI if missing)

- [ ] Real install photos for gallery
- [ ] Product photos per model or per brand
- [ ] Video file or YouTube URL
- [ ] Final FAQ answers and “included in price” list approved by business
- [ ] OG image and favicon designed
- [ ] Confirm stats (48h, 200+, 100%) are accurate or soften copy

---

## Suggested implementation order (summary)

1. **Phase 0** — meta, copy, honest cards, brand chips  
2. **Phase 1** — nav order, anchors, scroll margin  
3. **Phase 3** — contact modal + product prefill (high conversion impact)  
4. **Phase 8.4** — mobile WhatsApp bar (quick win after contact modal)  
5. **Phase 2** — tokens + fonts (easier refactor before more components)  
6. **Phase 4** — structured products + images  
7. **Phase 5** — trust blocks, FAQ, services  
8. **Phase 6** — gallery + video (needs assets)  
9. **Phase 7** — reviews polish  
10. **Phase 8** — remaining a11y  
11. **Phase 9** — performance pass before launch  

Phases 2 and 3 can swap if you prefer conversion before a token refactor.

---

## Files likely touched (reference)

| Area | Primary files |
|------|----------------|
| App shell | `src/App.tsx` |
| Meta | `index.html`, `public/*` |
| Theme | `tailwind.config.js`, `src/index.css` |
| Contact | `src/components/ContactPage.tsx` |
| Catalog | `src/components/ProductCatalog.tsx`, `ProductCard.tsx`, `src/data/products.ts` |
| Nav | `src/components/Navbar.tsx` |
| Sections | `Hero.tsx`, `ServiceLocations.tsx`, `CTASection.tsx`, `Gallery.tsx`, `Reviews.tsx`, `Footer.tsx` |
| New components | `ServicesSection.tsx`, `FAQ.tsx`, `ProcessStrip.tsx`, `IncludedInPrice.tsx`, `MobileActionBar.tsx`, `Lightbox.tsx` (names TBD) |
| Animation | `src/components/ScrollReveal.tsx` |

---

## Notes & decisions log

Use this space while implementing:

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-05-20 | CTA wording: | “Rezervišite termin” retained site-wide; unified ponuda wording deferred |
| 2026-05-20 | Contact: modal vs drawer | Modal overlay over homepage; scroll position preserved |
| 2026-05-20 | Auth panel: keep / collapse / remove | Auth panel kept for now |
| 2026-05-20 | Section order: | Match nav — Galerija then Recenzije; FAQ after Recenzije |
| 2026-05-20 | Empty brands (0 products): | Keep all brand chips visible; products added later |
| 2026-05-20 | Typography / fonts: | No change — keep existing fonts |
| 2026-05-20 | Favicon / OG image: | Deferred — add to `public/` later |
| 2026-05-20 | Active nav on scroll: | Implemented then reverted per user request |
| | Seed reviews: keep until N real | |

---

*Last updated: 2026-05-20 — checklist synced with implemented frontend work (Phases 0–5 partial, 1 complete).*
