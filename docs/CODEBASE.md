# PDFDaVinci Codebase Discovery (`docs/CODEBASE.md`)

**Date:** 2026-12-11  
**Branch:** `upgrade/phase-0-discovery`  
**Repository:** `https://github.com/bellapistola3/pdfdavinci.git` (mirrored to `bellapistola3/pdf-master-pro` for GitHub Pages)

---

## 1. Tech Stack & Runtime Versions

| Layer | Technology / Version | Notes |
|---|---|---|
| Framework | Next.js `^15.1.0` (`15.5.28` installed) | App Router (`app/`), static export (`output: 'export'`, `trailingSlash: true`) |
| UI Library | React `^19.0.0`, React DOM `^19.0.0` | Client components (`'use client'`) for converter workspaces |
| Language | TypeScript `^5.7.2` | `strict: true`, path alias `@/* -> ./*` |
| Styling | Tailwind CSS `^3.4.17`, PostCSS `^8.4.49`, Autoprefixer `^10.4.20` | Font: `Inter` via CSS `fontFamily` fallback (not self-hosted yet) |
| Icons | `lucide-react` `^0.468.0` | Consistent icon set |
| PDF Engine | `pdfjs-dist` `^3.11.174` | Self-hosted worker (`/public/pdf.worker.min.js`), `/public/cmaps/` (169 files), `/public/standard_fonts/` (16 files) |
| Archiving | `jszip` `^3.10.1` | In-memory ZIP generation for batch JPG + TXT exports |
| Node / npm | Node `v24.13.0`, npm `11.6.2` | `package-lock.json` present (note: parent directory `C:\Users\Hristo Dimov\package-lock.json` triggers a Next.js workspace root warning) |
| Automated Tests | **None** in `package.json` | Only an ad-hoc script `scripts/comprehensive-qa-audit.cjs` checking file existence & MHTML strings |

---

## 2. Build, Export & Deployment Pipeline

- **`next.config.ts`:**
  - `output: 'export'`, `trailingSlash: true`, `reactStrictMode: true`, `poweredByHeader: false`, `compress: true`, `images: { unoptimized: true }`.
  - Webpack aliases `canvas: false`, `encoding: false` for `pdfjs-dist`.
- **Static Output & Hosting Conflict (Important Discovery):**
  - `npm run build` outputs static HTML/JS/CSS into `out/`.
  - Deployment currently copies `out/*` manually into `docs/` and pushes `main` to `bellapistola3/pdf-master-pro.git` (GitHub Pages configured to serve from `/docs` on `main`, with `docs/CNAME` = `pdfdavinci.com`).
  - **Surprising conflict:** Because `/docs` is used as the GitHub Pages publish folder, storing engineering markdown files inside `/docs/*.md` on `main` would expose them or risk overwrite during `Copy-Item out/* docs/` unless we either migrate hosting to Cloudflare Pages (publishing `out/` directly) or exclude/separate engineering docs before deploy.
- **No CI/CD workflows** (`.github/workflows/` does not exist).

---

## 3. Routing & Page Generation (`app/`)

All 33 static routes are pre-rendered at build time:

- **Core tool & home pages (data-driven from `lib/seoConfig.ts` `SEO_PAGES`):**
  - `/` (`app/page.tsx`) -> `PdfConverterWorkspace` (`defaultFormat: 'jpg'`)
  - `/pdf-to-jpg/` (`app/pdf-to-jpg/page.tsx`) -> `PdfConverterWorkspace` (`defaultFormat: 'jpg'`)
  - `/pdf-to-word/` (`app/pdf-to-word/page.tsx`) -> `PdfConverterWorkspace` (`defaultFormat: 'word'`)
  - `/pdf-to-text/` (`app/pdf-to-text/page.tsx`) -> `PdfConverterWorkspace` (`defaultFormat: 'text'`)
- **7 EN SEO Landing Pages (data-driven from `lib/landingPagesData.ts` -> `LandingPageStudio.tsx`):**
  - `/pages/convert-pdf-to-word/`
  - `/pages/compress-pdf-online/`
  - `/pages/pdf-to-word-converter-client-side/`
  - `/pages/merge-pdf-online/`
  - `/pages/split-pdf-online/`
  - `/pages/word-to-pdf-converter/`
  - `/pages/unlock-pdf-online/`
  - *Note:* All 7 render the same `Dropzone` + `FormatSelector` (`jpg | word | text | gallery`) — Merge, Split, Compress, Word→PDF, and Unlock engines do **not** exist yet.
- **5 BG Pages (data-driven from `lib/bgPagesData.ts` -> `BgLandingPageStudio.tsx`):**
  - `/bg/`, `/bg/pdf-v-word/`, `/bg/namalqne-na-razmer-na-pdf/`, `/bg/pdf-v-snimka-jpg/`, `/bg/obedinqvane-na-pdf/`
  - *Note:* All BG pages inherit `<html lang="en">` from `app/layout.tsx`, and use English `Header` and `Dropzone` components.
- **Guides (data-driven from `lib/guidesData.ts`):**
  - `/guides/` (`app/guides/page.tsx`)
  - `/guides/[slug]/` (`app/guides/[slug]/page.tsx`, `generateStaticParams` for 6 developer-oriented technical articles)
- **Company / Legal (hard-coded JSX, no centralized `site.config.ts`):**
  - `/about/`, `/contact/` (`components/ContactFormStudio.tsx`, `mailto:` form), `/privacy/`, `/terms/`, `not-found.tsx` (404).

---

## 4. Key Components & Where Core Concerns Live

| Concern | File(s) | Current Implementation |
|---|---|---|
| PDF Processing & Export | `lib/pdfEngine.ts`, `lib/zipHelper.ts` | Runs on main thread + `pdf.worker.min.js`. Renders pages at `scale = 2.0` (~144 DPI for A4, **not 300 DPI**). `createWordDocBlob` outputs MHTML/HTML with `.doc` extension and injects `"Generated locally with PDFDaVinci.com"` on every page. |
| Tool Workspace UI | `components/PdfConverterWorkspace.tsx`, `Dropzone.tsx`, `FileCard.tsx`, `FormatSelector.tsx`, `ConversionPanels.tsx`, `InteractivePipelineStudio.tsx`, `ShareGrowthBar.tsx`, `SeoContentBlock.tsx` | Light theme on `/`, `/pdf-to-*`; dark slate/amber theme on `/pages/*` and `/bg/*` (`LandingPageStudio.tsx`, `BgLandingPageStudio.tsx`). |
| Ads & Consent | `app/layout.tsx`, `components/ads/AdBanner.tsx`, `StickyBottomAd.tsx` | `adsbygoogle.js?client=ca-pub-8552016454740259` loads unconditionally in `<head>` with **no CMP / Consent Mode v2**. `ENABLE_MANUAL_AD_SLOTS = false`. |
| Security / CSP | `app/layout.tsx` | `<meta httpEquiv="Content-Security-Policy">` includes `'unsafe-inline' 'unsafe-eval'`. Inline `<script>` handles `http:` → `https:` and frame-busting. `public/security.txt` is at root, not `/.well-known/security.txt`. |
| SEO / Metadata / Schema | `app/layout.tsx`, `lib/seoConfig.ts`, `app/sitemap.ts`, `app/robots.ts` | `generateJsonLdSchemas` outputs fake `AggregateRating` (`4.9`, `2840` ratings, `612` reviews). `bgPagesData` routes output `4.9` (`187`–`214` reviews). `sitemap.ts` sets `new Date()` for all 27 URLs + `changefreq`/`priority`. `robots.ts` includes `host: SITE_URL`. `og:image` is `/og-banner.svg`. |
| Bundle Composition | `out/_next/static/` | 48 JS files totaling **1,448.5 KB** raw; 1 CSS file (**57.6 KB** raw). Largest chunks: `7a49ec60` (298.8 KB, pdf.js), `framework` (213.9 KB), `255` (170.3 KB), `4bd1b696` (169.0 KB), `214` (123.9 KB). |
