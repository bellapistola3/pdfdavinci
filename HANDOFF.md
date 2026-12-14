# Agent Handoff Document — PDFDaVinci Upgrade (`pdfdavinci.com`)

**Last Updated:** 2026-12-11  
**Current Branch:** `upgrade/phase-1-honesty-safety` (commit `cf89c6c`, branched from `upgrade/phase-0-discovery`)  
**Production Branch (`main`):** Untouched at commit `85f595d` (do **not** merge/push to `main` without explicit owner approval at the end of each phase).

---

## 1. Repository & Local Paths

- **Repository root:** `C:\Users\Hristo Dimov\Downloads\08_Проекти_Папки\pdfdavinci`
- **Git remotes:**
  - `origin`: `https://github.com/bellapistola3/pdfdavinci.git`
  - Live GitHub Pages mirror (push only on approved production release): `https://github.com/bellapistola3/pdf-master-pro.git`
- **Phase 1 static build preview folder:** `C:\Users\Hristo Dimov\Downloads\PDFDaVinci_Phase1_Preview` (copy of `out/`)

---

## 2. Owner Identity & Constraints

- **Owner:** PDFDaVinci Team (Bulgarian, communicates in Bulgarian & English)
- **Operator Identity (`lib/siteConfig.ts`):**
  - `legalName`: `PDFDaVinci Team` (`PDFDaVinci Team`)
  - `legalForm`: `Individual Operator` (`Физическо лице`)
  - `address`: `zh.k. Bratya Miladinovi, bl. 117, ent. 7, Burgas, Bulgaria`
  - `contactEmail`: `office@pdfdavinci.com`, `supportEmail`: `support@pdfdavinci.com`
  - `governingLaw`: `Republic of Bulgaria and the European Union`
  - `dpaAuthority`: `Commission for Personal Data Protection (CPDP / КЗЛД)`
- **CRITICAL GDPR / SECURITY RULE:** The owner shared a personal EGN in chat (`8306110443`), which **must NEVER** appear in public HTML, code, or JSON-LD. `scripts/check-forbidden.cjs` enforces this.
- **Core Rules:**
  - 100% browser-local file processing (zero file uploads, zero file metadata/text sent to servers/analytics/ads).
  - No fake ratings, reviews, user counts, `AggregateRating`, or unverifiable claims (`HIPAA`, `SOC 2`, `XSS`, `Eval Disabled`, `300 DPI` unless implemented, `RAM Mode`, `Magic-Byte`, `Web Worker` in UI copy, `"Upload"` / `"качи"`).
  - Never advertise unfinished tools in nav/footer/sitemap.
  - No AGPL/GPL libraries (e.g. MuPDF, Ghostscript) in shipped client bundles.

---

## 3. What Has Been Completed (Verified)

### Phase 0 — Discovery, Baseline & Spikes (`upgrade/phase-0-discovery`, `72b8a31`)
All deliverables live in `docs/` and `spikes/` (not shipped):
- `docs/CODEBASE.md`: Next.js `15.5.28`, React `19.0.0`, TypeScript `5.7.2`, Tailwind `3.4.17`, `output: 'export'`, `pdfjs-dist` `3.11.174`, `jszip` `3.10.1`. Notes that `docs/` is currently used by GitHub Pages on `main`, which conflicts with engineering docs until Phase 2 migrates to Cloudflare Pages (`out/`).
- `docs/BASELINE.md` + `docs/baseline/*.json`: Live Lighthouse baselines (Home mobile Perf **83**, LCP **3.5s**; BG mobile Perf **77**, TBT **1,060ms**; Tool mobile Perf **86**, A11y **92**). HTTP 301/404 checks verified.
- `docs/SPIKES.md` + `spikes/run-spikes.cjs`:
  - `pdf-lib` + `@pdf-lib/fontkit` (MIT): **PASS** (50-page Cyrillic A4 PDF in 366 ms, split/rotate OK).
  - `pdfjs-dist` 300 DPI + 16 MP iOS Safari clamp: **PASS** (`2480×3508` A4, A0 clamped safely to `16.0 MP`).
  - `docx` 9.x (MIT): **PASS** (valid OOXML `.docx` with Cyrillic + table in 42 ms).
  - Lossless compress (`pdf-lib` objectStreams): **PASS** (6.9% structural reduction; image-heavy needs canvas downsampling).
  - `mammoth` (BSD-2-Clause): **PARTIAL** (keep Word→PDF hidden until Phase 6/P3).
- `docs/DECISIONS.md`, `docs/LICENSES.md`, `docs/PLAN.md`, `docs/OWNER_TODO.md`.

### Phase 1 — Honesty, Legal & Safety Hotfix (`upgrade/phase-1-honesty-safety`, `cf89c6c`)
- Centralized operator identity in `lib/siteConfig.ts`; updated `/about/`, `/terms/`, `/privacy/`, `/contact/`, `Footer.tsx`, and `Organization` JSON-LD.
- Added `components/ConsentBanner.tsx` with Consent Mode v2 (`default: denied` for `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`). `adsbygoogle.js` loads **only** after consent; re-openable via footer button.
- Removed all `AggregateRating`, fake reviews, watermarks (`Generated locally with PDFDaVinci.com`), and forbidden phrases across `lib/seoConfig.ts`, `lib/guidesData.ts`, `lib/bgPagesData.ts`, `lib/landingPagesData.ts`, `components/*`, and `app/*`.
- Added `noindex` to unfinished/cannibal pages (`/pages/*`, `/bg/namalqne-na-razmer-na-pdf/`, `/bg/obedinqvane-na-pdf/`); cleaned `app/sitemap.ts` (18 active URLs, no `changefreq`/`priority`) and `app/robots.ts` (removed `Host:`).
- Generated `public/og-banner.png` (`1200×630`) and `public/.well-known/security.txt`.
- **Verification (`out/`):**
  - `npm run build`: **Exit 0** (33 static pages, 0 errors).
  - `node scripts/check-forbidden.cjs`: **PASS** (`0` violations across 29 HTML files, down from 151).

---

## 4. Exact Next Steps for the New Agent

1. **Wait for / confirm owner approval** on Phase 1 (or ask if ready to start Phase 2 directly).
2. **Execute Phase 2 — Foundation** (on a branch `upgrade/phase-2-foundation`):
   - **Hosting & Headers:** Add Cloudflare Pages `_headers` (CSP with `'wasm-unsafe-eval'` and **no `'unsafe-eval'`**, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'self'`, `Cross-Origin-Opener-Policy`, immutable cache for `/_next/static/`) and `_redirects` (old→new 301 map); remove inline http→https & iframe-busting scripts from `app/layout.tsx`.
   - **Design System:** Unify light & dark styles into one system (`#4F46E5` primary, self-hosted variable Inter Latin + Cyrillic, WCAG 2.2 AA contrast & targets ≥ 24 px, non-drag alternatives).
   - **Architecture:** Create typed `src/tools/registry.ts` driving nav, home grid, search, footer, sitemap, metadata, schema, and i18n; Worker pool + dynamic `import()` so heavy libs (`pdf.js`, `pdf-lib`, `docx`) are not in the initial bundle.
   - **i18n (`[lang]`):** Route `/en/...` and `/bg/...` with true static `<html lang="bg">`, `messages/en.json` & `messages/bg.json`, `docs/bg-glossary.md`, localized slugs, and reciprocal `hreflang`.
   - **CI Pipeline:** GitHub Actions running `tsc`, ESLint, Vitest, Playwright (real file downloads + privacy network test + `axe-core`), `scripts/check-forbidden.cjs`, `hreflang`/sitemap/JSON-LD checkers, and Lighthouse CI (Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO = 100).
3. **Follow `docs/PLAN.md` sequentially** through Phases 3–8.
