# Phase 0 Baseline Measurements (`docs/BASELINE.md`)

**Measured:** 2026-12-11 (Live production site `https://pdfdavinci.com` + local `out/` build)  
**Raw Lighthouse JSONs:** `docs/baseline/home-mobile.json`, `home-desktop.json`, `bg-mobile.json`, `tool-mobile.json`, `guide-mobile.json`

---

## 1. Lighthouse Baseline Scores

| Page | Preset | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `/` (Home) | Mobile | **83** | **92** | 100 | 100 | **3.5 s** | 0 | 50 ms |
| `/` (Home) | Desktop | **97** | **92** | 100 | 100 | 1.0 s | 0 | 0 ms |
| `/pdf-to-word/` (Tool) | Mobile | **86** | **92** | 100 | 100 | 1.4 s | 0 | **540 ms** |
| `/bg/` (BG Home) | Mobile | **77** | **96** | 100 | 100 | 1.3 s | 0 | **1,060 ms** |
| `/guides/client-side-vs-cloud-pdf-security/` | Mobile | **87** | **95** | 100 | 100 | 1.1 s | 0 | **520 ms** |

**Key takeaway:** Mobile Performance (77–87) and Accessibility (92–96) are **below** the Phase 2/4 targets (Perf ≥ 90, A11y ≥ 95, TBT low, LCP ≤ 2.5 s). Unconditional AdSense `<script>` loading in `<head>` contributes directly to the 520–1,060 ms TBT on mobile.

---

## 2. Bundle & Asset Footprint (`out/_next/static/`)

- **Total JS:** 48 files, **1,448.5 KB** raw
- **Total CSS:** 1 file, **57.6 KB** raw
- **Largest raw JS chunks:**
  - `7a49ec60.b2eb2fc364b31e07.js`: **298.8 KB** (`pdfjs-dist`)
  - `framework-28b60818f5cffd83.js`: **213.9 KB**
  - `255-1f92380adbc6ec99.js`: **170.3 KB**
  - `4bd1b696-c023c6e3521b1417.js`: **169.0 KB**
  - `214-a620d788c0ea3679.js`: **123.9 KB**
  - `main-61169e8ad217aaf2.js`: **119.5 KB**
  - `polyfills-42372ed130431b0a.js`: **110.0 KB**

---

## 3. HTTP Redirects, Headers & Endpoints Verification (F20)

| URL | Status | Location | Server | Notes |
|---|---|---|---|---|
| `http://pdfdavinci.com/` | `301` | `https://pdfdavinci.com/` | `GitHub.com` | HTTPS redirect active |
| `https://www.pdfdavinci.com/` | `301` | `https://pdfdavinci.com/` | `GitHub.com` | `www` → apex 301 active |
| `https://pdfdavinci.com/pdf-to-word` | `301` | `https://pdfdavinci.com/pdf-to-word/` | `GitHub.com` | Trailing slash 301 active |
| `https://pdfdavinci.com/nonexistent-404-test/` | `404` | — | `GitHub.com` | Real 404 |
| `https://pdfdavinci.com/.well-known/security.txt` | `404` | — | `GitHub.com` | Missing at `.well-known` (exists at `/security.txt` -> 200) |
| `https://pdfdavinci.com/robots.txt` | `200` | — | `GitHub.com` | Contains Yandex-only `Host:` |
| `https://pdfdavinci.com/ads.txt` | `200` | — | `GitHub.com` | Present |

---

## 4. Audit Findings F1–F20 Re-Verification

- **Confirmed in codebase (`2026-12-11`):**
  - **F1:** `/pages/compress-pdf-online/`, `merge-pdf-online/`, `split-pdf-online/`, `unlock-pdf-online/`, `word-to-pdf-converter/` all render `LandingPageStudio` with only `jpg | word | text | gallery`.
  - **F2:** `Dropzone.tsx` `<input type="file" accept="application/pdf,.pdf">` has no `multiple` attribute.
  - **F3:** `PdfConverterWorkspace.tsx` calls `processPdfInRam(file, 2.0, 0.92)` (~144 DPI on A4, not 300 DPI); `InteractivePipelineStudio.tsx` 150/300 DPI buttons are decorative.
  - **F4 & F5:** `lib/pdfEngine.ts` `createWordDocBlob` outputs MHTML/HTML `.doc` and injects `(Generated locally with PDFDaVinci.com)` on every page.
  - **F6:** `extractStructuredPageText` inserts `' '` unconditionally between items unless `endsWith(' ')` or `startsWith(' ')`.
  - **F7:** No password input or unlock engine exists.
  - **F8:** `lib/seoConfig.ts` outputs `AggregateRating` `4.9` (`2840` / `612`); `app/bg/*/page.tsx` output `4.9` (`187`–`214`); `DEFAULT_REVIEWS` has fake reviews (`Michael R.`).
  - **F9:** `app/layout.tsx` CSP contains `'unsafe-eval'` while copy claims XSS/Eval disabled and HIPAA.
  - **F10:** No legal entity name, EIK, address, or governing law in `/about/`, `/terms/`, `/privacy/`.
  - **F11:** `adsbygoogle.js` loads unconditionally in `app/layout.tsx` without CMP / Consent Mode v2.
  - **F12–F19:** Confirmed (dark/light split styles, technical jargon in UI, no tool grid on home, `<html lang="en">` on BG pages, keyword cannibalisation across `/pdf-to-word/` & `/pages/*`, SVG `og:image`, `#94a3b8` contrast).
  - **F20:** `http→https`, `www→apex`, trailing slash, and 404 verified above. LibreOffice / MS Word / >100 MB file tests scheduled in Phase 3.
