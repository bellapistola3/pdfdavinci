# Master Upgrade Plan (`docs/PLAN.md`)

**Date:** 2026-12-11  
**Goal:** Upgrade `pdfdavinci.com` to iLovePDF / Smallpdf level in tool coverage (≥ 20 client-side tools in EN + BG), UX, trust, performance, and SEO, while keeping **100% browser-local processing**.

---

## 1. Findings (F1–F20) → Phase Mapping

| Finding | Target Phase | Resolution |
|---|---|---|
| **F1** (Only 3/8 advertised tools work) | Phase 1 (hide/noindex), Phase 3 (implement) | Hide fake pages in P1; ship real Merge, Split, Compress, Rotate, JPG→PDF, Unlock in P3; keep Word→PDF hidden until P3 spike passes |
| **F2** (Single-file input on Merge) | Phase 3 | Multi-file dropzone + drag/keyboard reorder for Merge & Image→PDF |
| **F3** (False "300 DPI" claim) | Phase 1 (remove claim), Phase 3 (real selector) | Remove 300 DPI copy in P1; add real 72/150/300 DPI selector + clamp in P3 |
| **F4** (HTML/MIME `.doc` instead of `.docx`) | Phase 3 | Rewrite PDF→Word using `docx` library (true OOXML `.docx`) |
| **F5** ("Generated locally with PDFDaVinci.com" watermark) | Phase 1 | Remove injected footer/header line from Word output |
| **F6** (Spaces before punctuation in text extract) | Phase 3 | Merge text items using PDF.js transforms/widths |
| **F7** (Unlock has no password input) | Phase 3 | Implement `qpdf` WASM Unlock + password UI (no cracking) |
| **F8** (Fake `AggregateRating` & reviews) | Phase 1 | Delete all `AggregateRating`, `Review`, user counts, and fake reviews (EN + BG) |
| **F9** (False XSS/Eval/HIPAA security claims) | Phase 1 (honest copy), Phase 2 (CSP fix) | Replace with provable Network-tab claim in P1; tighten CSP without `'unsafe-eval'` on Cloudflare Pages in P2 |
| **F10** (No operator identity) | Phase 1 | Centralize in `site.config.ts` with `TODO_OWNER` placeholders + CI release gate |
| **F11** (AdSense without consent/CMP) | Phase 1 | Gate `adsbygoogle.js` & analytics behind Consent Mode v2 (`default: denied`) + Google CMP |
| **F12** (Mobile layout/scroll height issues) | Phase 4 | Upload zone above `y = 520 px` at 390×844; header ≤ 56 px; home height ≤ 5,000 px mobile |
| **F13** (Light vs dark inconsistent styles) | Phase 2 | Unified light design system + CSS tokens (`#4F46E5` primary, Inter self-hosted) |
| **F14** (Technical jargon in UI) | Phase 1 (remove "Upload"), Phase 4 (full copy pass) | Remove "RAM", "Magic-Byte", "Web Worker", "PRO RAM", "Upload" from UI |
| **F15** (No tool grid above the fold) | Phase 4 | Home tool grid with category tabs visible without scrolling on 1440×900 |
| **F16** (BG `<html lang="en">`, English UI, partial hreflang) | Phase 1 (lang/hreflang), Phase 2 (full `[lang]` i18n) | Full EN/BG message catalogs, localized slugs, reciprocal hreflang, `docs/bg-glossary.md` |
| **F17** (SEO cannibalisation, title suffix, SVG OG, `security.txt`, `sitemap` lastmod) | Phase 1 & Phase 5 | Consolidate cannibal URLs via 301s, PNG OG images, `/.well-known/security.txt`, git-based `lastmod` |
| **F18** (No analytics) | Phase 5 | Privacy-respecting Plausible/Umami (or consented GA4) with zero file-data events |
| **F19** (Contrast `#94a3b8`, small targets, aria mismatch) | Phase 1 (quick fixes), Phase 2 (WCAG 2.2 AA audit) | Contrast ≥ 4.5:1, targets ≥ 24×24 px, keyboard alternatives for drag |
| **F20** (Redirects/404/large files/Word checks) | Phase 0 (HTTP verified), Phase 3 & 8 (Office + >100 MB) | Verified HTTP 301/404 in P0; LibreOffice headless + >100 MB tests in P3/P8 |

---

## 2. Phase Breakdown & Timeline Estimates

| Phase | Scope | Key Deliverables |
|---|---|---|
| **Phase 1: Honesty, Legal & Safety Hotfix** | Remove fake proof/claims (F8, F9, F5, F3), hide/noindex unfinished tools (F1), Consent Mode v2 gating (F11), `site.config.ts` (F10), `<html lang="bg">`, PNG OG, `/.well-known/security.txt`, contrast (F16–F19). | Clean live baseline passing Forbidden-Phrases CI check. |
| **Phase 2: Foundation** | Cloudflare Pages migration config (`_headers`, `_redirects`, CSP without `unsafe-eval`), unified Design System, typed `src/tools/registry.ts`, Worker pool + dynamic `import()`, EN/BG `[lang]` i18n + `docs/bg-glossary.md`, GitHub Actions CI (Vitest, Playwright, axe-core, Lighthouse CI). | Sample tool shell passing 90/95/95/100 Lighthouse & 0 a11y errors. |
| **Phase 3: Tools Wave 1 (9 Core Tools)** | Fix PDF→JPG (72/150/300 DPI + PNG), PDF→Word (true `.docx`), PDF→Text (punctuation fix); Ship Merge, Split, Compress, Rotate, JPG→PDF, Unlock (`qpdf` WASM). Full EN+BG pages + 301s from old `/pages/*`. | 9 working tools passing real-fixture e2e + privacy network tests. |
| **Phase 4: Home, UX & Mobile** | Tool grid above the fold on Home, mobile upload CTA above `y = 520 px`, copy jargon removal, localized 404 with search. | Mobile layout bounding-box tests + visual preview approval. |
| **Phase 5: Deep SEO & Analytics** | 600–1,200 words unique EN/BG content per tool, split `sitemap-en.xml` / `sitemap-bg.xml`, JSON-LD (`WebApplication`, `FAQPage`, `BreadcrumbList` — zero `AggregateRating`), 12 EN + 12 BG user-intent guides calendar, analytics events. | 100% SEO checker pass, 0 broken links, 0 orphan pages. |
| **Phase 6: Tools Wave 2 (P2 & P3)** | Organize/Delete/Extract pages, Protect (AES-256), Page numbers, Watermark, Visual Sign, Crop/Flatten/Metadata/Grayscale, OCR (`tesseract.js` self-hosted), Word→PDF (only if quality passes). | ≥ 20 total working client-side tools in EN + BG. |
| **Phase 7: Offline PWA, Monetisation & Growth** | Workbox/SW offline caching (verified by offline Playwright test), non-intrusive AdSense below download/guides, "Verify it yourself" Network-tab guide, tool chaining. | Offline test pass, CLS ≤ 0.1 with ads. |
| **Phase 8: Final QA & Hardening** | Cross-browser smoke, 100 MB+/1,000-page tests, final Lighthouse CI & axe-core pass, `docs/FINAL_REPORT.md`. | Production-ready release approved by owner. |

---

## 3. URL Map Summary (Old → Canonical New)

- `/` → `301` → `/en/`
- `/pdf-to-jpg/` → `301` → `/en/pdf-to-jpg/` (BG: `/bg/pdf-v-jpg/`)
- `/pdf-to-word/`, `/pages/convert-pdf-to-word/`, `/pages/pdf-to-word-converter-client-side/` → `301` → `/en/pdf-to-word/` (BG: `/bg/pdf-v-word/`)
- `/pdf-to-text/` → `301` → `/en/pdf-to-text/` (BG: `/bg/pdf-v-tekst/`)
- `/pages/merge-pdf-online/`, `/bg/obedinqvane-na-pdf/` → `301` → `/en/merge-pdf/`, `/bg/obedinyavane-na-pdf/`
- `/pages/split-pdf-online/` → `301` → `/en/split-pdf/` (BG: `/bg/razdelyane-na-pdf/`)
- `/pages/compress-pdf-online/`, `/bg/namalqne-na-razmer-na-pdf/` → `301` → `/en/compress-pdf/`, `/bg/kompresirane-na-pdf/`
- `/pages/unlock-pdf-online/` → `301` → `/en/unlock-pdf/` (BG: `/bg/otklyuchvane-na-pdf/`)
- `/bg/pdf-v-snimka-jpg/` → `301` → `/bg/pdf-v-jpg/`

---

## 4. CI & Verification Strategy

Every PR runs GitHub Actions:
1. `tsc --noEmit` + ESLint (zero hard-coded UI strings rule)
2. Vitest unit tests (engine modules + magic-byte validation + text spacing)
3. `next build` + bundle size budget check (`≤ 150 KB` gz home, `≤ 200 KB` gz tool)
4. Playwright E2E + Privacy Network Test (0 non-same-origin requests before consent; 0 file bytes ever sent) + Output validation (`jszip` / OOXML / dimensions)
5. `axe-core` accessibility audit (0 serious/critical)
6. SEO & Forbidden-Phrases CI checker (Appendix D) + `hreflang` reciprocity + `TODO_OWNER` production deploy blocker
7. Lighthouse CI (mobile Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO = 100)
