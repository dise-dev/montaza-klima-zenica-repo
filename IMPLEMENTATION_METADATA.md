# Implementation plan — Website metadata & social previews

**Project:** Montaža Klima Zenica (Vite + React SPA, deployed on Vercel)  
**Status:** Planning only — no code changes yet  
**Related:** [IMPLEMENTATION_IMPROVEMENTS.md](./IMPLEMENTATION_IMPROVEMENTS.md) Phase 0.1, Phase 5.8

---

## 1. Problem statement

When the site URL is shared (WhatsApp, Facebook, LinkedIn, X/Twitter, iMessage, Slack, etc.), crawlers read **static HTML** in `index.html`, not the React tree after hydration.

Today:

| Item | Current value | Issue |
|------|---------------|--------|
| `og:image` | `https://bolt.new/static/og_default.png` | Shows Bolt branding, not the business |
| `twitter:image` | Same Bolt URL | Same |
| Favicon | `/vite.svg` | Default Vite asset; `public/` folder does not exist yet |
| Open Graph | Partial (`title`, `description`, `locale` only) | Missing `url`, `type`, `site_name`, image dimensions, alt text |
| Twitter/X | `summary_large_image` + image only | Missing `title`, `description`, optional `site` / `creator` |
| Canonical URL | Absent | Duplicate-URL and SEO ambiguity once live |
| Structured data | None | No `LocalBusiness` JSON-LD for Google/local search |
| `robots.txt` / `sitemap.xml` | Absent | Minor for a one-page site, still best practice |

**Goal:** Replace Bolt previews with a **branded visual** that represents the site (hero look & copy), and add **complete, consistent metadata** for search and all major social platforms.

---

## 2. Scope

### In scope

- Static assets in `public/` (OG image, favicons, optional web manifest icons)
- Full update of `index.html` `<head>` (SEO + Open Graph + Twitter + theme color)
- JSON-LD `LocalBusiness` (and optional `WebSite`) aligned with footer/contact data
- `robots.txt` and minimal `sitemap.xml` pointing at production origin
- README cleanup: remove or de-emphasize “Open in Bolt” badge if it affects brand perception (optional, separate from meta)
- Validation checklist and cache-busting notes after deploy

### Out of scope (unless requested later)

- Per-route meta (site is a **single-page** app; one `index.html` is sufficient)
- `react-helmet` / SSR / prerender middleware (not needed for one URL)
- Paid social ad pixels (Meta Pixel, etc.)
- Blog/news `article` Open Graph types
- Automated OG regeneration in CI (optional Phase 2 enhancement)

---

## 3. Prerequisites (decide before implementation)

Collect or confirm these values once; they will be copied into meta tags and JSON-LD.

| Field | Known from codebase | Action |
|-------|---------------------|--------|
| Business name | Montaža Klima Zenica | Confirm spelling/diacritics |
| Tagline / short description | Footer + existing `meta description` | Unify one canonical sentence (≤ ~155 chars for SEO) |
| Long OG description | Slightly shorter than SEO description | ~100–200 chars for social |
| Phone (E.164) | `+38762053335` (from `wa.me/38762053335`) | Use in JSON-LD `telephone` |
| Email | `montazaklimazenica@gmail.com` | `email` in JSON-LD |
| Facebook | `https://www.facebook.com/zdravljeikvaliteta` | `sameAs` in JSON-LD |
| Location | Zenica, BiH | `addressLocality` / `addressCountry` (full street optional) |
| **Production URL (canonical)** | **Unknown in repo** | **Required** — e.g. `https://montaza-klima-zenica.vercel.app` or custom domain |
| Twitter/X handle | Not in repo | Optional `@handle` for `twitter:site` |
| Logo for structured data | SVG in `Logo.tsx` only | Export PNG for JSON-LD `image` if needed |

**Blocker:** All `og:url`, `og:image`, canonical link, and sitemap entries must use the **final HTTPS origin**. Implementation should use a single constant (comment at top of `index.html` or small `meta.config` doc) to avoid drift.

---

## 4. Visual assets strategy (replace Bolt preview)

Social crawlers expect a **public, absolute HTTPS URL** to a raster image. Recommended primary asset:

### 4.1 Primary: `og-image.jpg` (or `.png`)

| Property | Requirement |
|----------|-------------|
| Dimensions | **1200 × 630 px** (Open Graph standard; safe for Facebook, LinkedIn, X) |
| Safe zone | Keep logo and headline inside center ~1200×600; avoid critical text at edges (WhatsApp crops) |
| Format | JPEG (smaller) or PNG (if text-heavy); target **&lt; 300 KB** |
| Path | `public/og-image.jpg` → served as `{ORIGIN}/og-image.jpg` |

**Design direction (recommended over raw browser screenshot):**  
Compose a static card that **matches the live site** without relying on a full-page screenshot:

- Background: `gradient-hero` colors (`#10375c` → `#028090` → `#00a896`) from `tailwind.config.js`
- Logo mark (from `Logo.tsx` concept) + wordmark: **MONTAŽA KLIMA / ZENICA**
- Headline echo: e.g. “Kompletna usluga klimatizacije”
- Subline: “Montaža · Servis · Prodaja — Zenica i okolina”
- Optional: subtle grid pattern like `Hero.tsx`

**Why not only a literal screenshot:** Viewport captures often clip poorly at 1.91:1, include browser chrome if misconfigured, and age quickly when UI changes. A designed OG card stays sharp and on-brand; it can still *look like* the homepage hero.

### 4.2 Optional: hero snapshot for reference or variant

During implementation, an agent can:

1. Run `npm run build && npm run preview`
2. Open homepage at **1200×630** viewport (Playwright or manual)
3. Capture above-the-fold hero → save as `public/og-image-hero-capture.png`
4. Use capture as **reference** to align the final composed `og-image.jpg`, or crop/refine if quality is acceptable

If the capture is publication-ready, it may become `og-image.jpg` after crop/optimize; otherwise the composed card remains primary.

### 4.3 Secondary OG image (optional)

- `public/og-image-square.png` — **1200 × 1200** for platforms that prefer square (some LinkedIn layouts). Only add if testing shows poor crops; not required for v1.

### 4.4 Favicon & app icons

Replace `/vite.svg` with a full favicon set derived from `Logo.tsx`:

| File | Size | Purpose |
|------|------|---------|
| `public/favicon.ico` | 16, 32, 48 multi-size | Legacy browsers |
| `public/favicon-32x32.png` | 32×32 | Modern tab |
| `public/favicon-16x16.png` | 16×16 | Tab |
| `public/apple-touch-icon.png` | 180×180 | iOS home screen |
| `public/icon-192.png` | 192×192 | Android / manifest |
| `public/icon-512.png` | 512×512 | Manifest |

`index.html` will reference these with absolute paths from site root (`/favicon-32x32.png`, etc.).

### 4.5 Optional: `site.webmanifest`

Light PWA manifest (`name`, `short_name`, `theme_color`, `background_color`, icons) — improves “Add to Home Screen” and some crawlers; low effort after icons exist.

---

## 5. `index.html` metadata specification

All tags live in static `index.html` so crawlers see them without JavaScript.

### 5.1 Document basics

```html
<html lang="bs">
```

- `<title>` — keep or refine: `Montaža Klima Zenica — Prodaja i ugradnja klima uređaja` (≤ ~60 chars ideal)
- `<meta name="description" content="...">` — single canonical Bosnian description (align with footer)
- `<meta name="keywords" content="...">` — optional, low SEO weight; only if you want explicit keywords
- `<meta name="author" content="Montaža Klima Zenica">`
- `<meta name="robots" content="index, follow">`
- `<link rel="canonical" href="{ORIGIN}/">`
- `<meta name="theme-color" content="#10375c">` — matches brand navy

### 5.2 Open Graph (Facebook, WhatsApp, LinkedIn, Discord, etc.)

| Property | Value |
|----------|--------|
| `og:type` | `website` |
| `og:site_name` | `Montaža Klima Zenica` |
| `og:locale` | `bs_BA` |
| `og:locale:alternate` | optional `hr_HR`, `sr_RS` if targeting wider region |
| `og:url` | `{ORIGIN}/` |
| `og:title` | Same as or slightly shorter than `<title>` |
| `og:description` | Social-optimized Bosnian text |
| `og:image` | `{ORIGIN}/og-image.jpg` |
| `og:image:secure_url` | Same (HTTPS) |
| `og:image:type` | `image/jpeg` |
| `og:image:width` | `1200` |
| `og:image:height` | `630` |
| `og:image:alt` | Bosnian description of image for accessibility |

### 5.3 Twitter / X Card

| Property | Value |
|----------|--------|
| `twitter:card` | `summary_large_image` |
| `twitter:title` | Mirror `og:title` |
| `twitter:description` | Mirror `og:description` |
| `twitter:image` | `{ORIGIN}/og-image.jpg` |
| `twitter:image:alt` | Mirror `og:image:alt` |
| `twitter:site` | `@handle` if exists |
| `twitter:creator` | optional |

X also reads Open Graph; duplicating tags avoids edge cases.

### 5.4 Icons (replace Vite default)

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

### 5.5 JSON-LD structured data

Insert one `<script type="application/ld+json">` block with `@graph` or single node:

**`LocalBusiness`** (minimum):

- `@type`: `LocalBusiness` (or `HVACBusiness` if validated in Google’s supported types)
- `name`, `description`, `url`, `image` → `{ORIGIN}/og-image.jpg`
- `telephone`: `+38762053335`
- `email`: `montazaklimazenica@gmail.com`
- `address`: `{ "@type": "PostalAddress", "addressLocality": "Zenica", "addressCountry": "BA" }`
- `areaServed`: Zenica and surrounding municipalities (text or `GeoCircle` if coordinates known later)
- `sameAs`: Facebook URL
- `priceRange`: optional `$$` or omit

**`WebSite`** (optional second node):

- `name`, `url`, `inLanguage`: `bs`
- `potentialAction` → `SearchAction` only if site gains search; **skip for v1**

Validate with [Google Rich Results Test](https://search.google.com/test/rich-results).

---

## 6. Supporting files in `public/`

| File | Purpose |
|------|---------|
| `og-image.jpg` | Primary social preview |
| `favicon.ico`, `favicon-*.png`, `apple-touch-icon.png` | Browser & mobile icons |
| `robots.txt` | Allow all; point to sitemap |
| `sitemap.xml` | Single URL `{ORIGIN}/` with `lastmod` |
| `site.webmanifest` | Optional PWA metadata |

**Example `robots.txt`:**

```
User-agent: *
Allow: /

Sitemap: {ORIGIN}/sitemap.xml
```

**Example `sitemap.xml`:** one `<url>` entry for `/`, `changefreq` weekly or monthly, `priority` 1.0.

Vite copies `public/` to build output root unchanged — no extra build config required.

---

## 7. Copy matrix (keep consistent)

Define three lengths once and reuse everywhere:

| Use | Max length | Draft source |
|-----|------------|--------------|
| `<title>` | ~60 chars | Existing title in `index.html` |
| `meta description` / SEO | ~155 chars | Existing description + footer |
| `og:description` / `twitter:description` | ~200 chars | Slightly punchier CTA variant |
| `og:image:alt` | ~420 chars | Describe image + business for screen readers |

Example unified messaging (to refine at implementation):

- **Title:** Montaža Klima Zenica — Prodaja i ugradnja klima uređaja  
- **Description:** Profesionalna montaža, servis i prodaja klima uređaja u Zenici i okolini. Vodeći brendovi, ugradnja bez skrivenih troškova. Zatražite ponudu.  
- **OG title:** Montaža Klima Zenica — Klimatizacija u Zenici  
- **OG description:** Montaža, servis i prodaja klima uređaja. Brza ugradnja, čist rad, pouzdana podrška. Zenica i okolina.

---

## 8. Implementation phases

### Phase A — Assets (no HTML yet)

1. Create `public/` directory.
2. Export/generate favicon set from brand logo (navy/teal gradient circle + crosshair SVG concept).
3. Create `og-image.jpg` (1200×630) per §4.1 — composed card and/or refined hero capture.
4. Optimize images (compression, strip EXIF if any).
5. Optional: `site.webmanifest` + 192/512 icons.

**Exit criteria:** All files exist locally; opening `public/og-image.jpg` looks on-brand at thumbnail size.

### Phase B — `index.html` & static files

1. Remove all `bolt.new` URLs from `og:image` and `twitter:image`.
2. Add full tag set from §5 (OG, Twitter, canonical, theme-color, icons).
3. Add JSON-LD block from §5.5 with confirmed `{ORIGIN}`.
4. Add `robots.txt` and `sitemap.xml` with same `{ORIGIN}`.
5. Link manifest if created.

**Exit criteria:** View page source on `npm run preview` shows zero Bolt references and absolute-ready relative paths for images.

### Phase C — Deploy & invalidate caches

1. Deploy to Vercel (production).
2. Confirm `https://{domain}/og-image.jpg` returns 200 and correct `Content-Type`.
3. Re-scrape social caches (platforms cache aggressively):

| Platform | Tool |
|----------|------|
| Facebook / WhatsApp | [Sharing Debugger](https://developers.facebook.com/tools/debug/) → Scrape Again |
| LinkedIn | [Post Inspector](https://www.linkedin.com/post-inspector/) |
| X / Twitter | [Card Validator](https://cards-dev.twitter.com/validator) (or current X dev tool) |
| Google | Search Console URL inspection + Rich Results Test |
| Slack | Paste URL in fresh channel or use unfurl debugger |

4. Share test link in WhatsApp to a private chat and confirm preview.

**Exit criteria:** New share shows Montaža Klima image and Bosnian title/description, not Bolt.

### Phase D — Documentation & maintenance

1. Mark Phase 0.1 items complete in `IMPLEMENTATION_IMPROVEMENTS.md`.
2. Add short “Metadata” section to README: canonical URL, how to regenerate `og-image.jpg`, links to debuggers.
3. Document rule: any rebrand or hero copy change → regenerate OG image and re-scrape social caches.

---

## 9. Testing checklist

- [ ] `curl -I {ORIGIN}/og-image.jpg` → 200, `image/jpeg`
- [ ] `curl -I {ORIGIN}/favicon.ico` → 200
- [ ] View-source: no `bolt.new` in any attribute
- [ ] Facebook Sharing Debugger: correct image, title, description
- [ ] WhatsApp preview on mobile (often uses FB crawler)
- [ ] LinkedIn Post Inspector
- [ ] X `summary_large_image` preview
- [ ] Google Rich Results Test: `LocalBusiness` valid, no critical errors
- [ ] Lighthouse SEO audit (optional): document title, meta description, crawlable links
- [ ] iOS Safari tab shows correct favicon
- [ ] `lang="bs"` present on `<html>`

---

## 10. Risks & mitigations

| Risk | Mitigation |
|------|------------|
| Wrong or staging URL in `og:url` / canonical | Use production domain only; verify after custom domain attach |
| Relative `og:image` on some crawlers | Always use absolute URLs in meta (`{ORIGIN}/og-image.jpg`) |
| Large OG image → slow unfurl | Compress to &lt; 300 KB |
| Stale Bolt image after deploy | Force rescrape via debuggers; wait up to 24–48h on some apps |
| SPA “empty” body for bots | Acceptable for this project; meta in `index.html` is what matters for link previews |
| Missing `public/` at build | Ensure assets committed; Vite copies `public/` automatically |

---

## 11. What implementation (coding) will deliver

When you approve moving from plan to code, the implementation pass should:

1. Create `public/` with `og-image.jpg` and favicon set (agent can generate composed OG art and icons from brand colors + logo geometry).
2. Optionally capture hero via local preview for alignment.
3. Update `index.html` with the full metadata spec in §5.
4. Add `robots.txt`, `sitemap.xml`, and optional `site.webmanifest`.
5. Update `IMPLEMENTATION_IMPROVEMENTS.md` checkboxes for Phase 0.1 / 5.8.
6. Provide you the **exact `{ORIGIN}` placeholder** to fill if the production URL is not yet known in the repo.

**You will need to provide:** final production HTTPS URL (and optional X handle) before deploy, or confirm the Vercel default hostname.

---

## 12. File touch list (implementation reference)

| File | Action |
|------|--------|
| `public/og-image.jpg` | Create |
| `public/favicon.*`, `apple-touch-icon.png` | Create |
| `public/robots.txt` | Create |
| `public/sitemap.xml` | Create |
| `public/site.webmanifest` | Optional create |
| `index.html` | Update `<head>` |
| `IMPLEMENTATION_IMPROVEMENTS.md` | Check off meta / JSON-LD items |
| `README.md` | Optional: metadata maintenance note |

**No changes required** to `src/App.tsx`, React components, or Vite config for v1 metadata (unless adding env-based origin injection later).

---

## 13. Decision log (fill during implementation)

| Decision | Choice | Date |
|----------|--------|------|
| Canonical `{ORIGIN}` | _TBD_ | |
| OG image approach | Composed hero-style card vs raw screenshot | |
| Twitter `@site` | None / _handle_ | |
| `keywords` meta | Include / omit | |
| `site.webmanifest` | Yes / No | |
| Street address in JSON-LD | Full / city only | |

---

*Last updated: 2026-05-22 — planning document only.*
