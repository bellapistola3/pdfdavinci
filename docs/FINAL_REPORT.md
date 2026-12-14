# Final report (Phases 4–8)

Date: 2026-12-14. Branch: `cursor/phases-4-8-upgrade-1c0b`. Production was not deployed and `main` was not merged.

## What changed

- **Phase 4.** New home in English and Bulgarian: short header, search, tool grid on the first screen, and a file picker that suggests Compress. Tool pages keep the file button high on a phone. 404 is localized and includes search. Copy on the new pages avoids the old studio jargon.
- **Phase 5.** Each listed tool has its own static page in English and Bulgarian, with a long explanation, steps, and FAQ. JSON-LD on those pages is WebApplication, BreadcrumbList, FAQPage, and HowTo. `<html lang>` is `bg` on `/bg/…` after the build stamp. hreflang includes `en`, `bg`, and `x-default`. Sitemaps are `sitemap.xml` → `sitemap-en.xml` and `sitemap-bg.xml`. Old `/pages/…` and old tool URLs are HTML stubs with a canonical link to the new URL, plus Cloudflare `_redirects` for a real 301 when that host is used.
- **Phase 6.** Thirteen tools are listed and covered by browser tests. Seven more engines (page numbers, watermark, visual signature, crop, flatten, metadata removal, grayscale) pass unit tests and have UI code, but they are **not linked** anywhere, because their long pages and browser runs were not finished. Word → PDF, password protect, and OCR are not shipped.
- **Phase 7.** A small service worker caches pages after they are visited. The site does **not** say “works offline”; that sentence waits on a dedicated offline test. Ads are a labelled slot under the download button and load only after consent. A “Check it yourself” page explains the Network tab.
- **Phase 8.** This file, plus the checks below.

## Tools and browser tests

Playwright, Chrome, production `out/`, 14 December 2026: **57 passed, 1 skipped** (the phone-only layout check is skipped on the desktop project). Each listed tool ran in English and Bulgarian, at 1440×900 and at 390×844: select a real fixture, run, download, then check the file.

| Tool | E2E | Test |
|---|---|---|
| Merge PDF | Pass (5-page + 3-page → 8 pages) | `tests/e2e/tools.spec.ts` |
| Split PDF | Pass (pages 1–2 → 2 pages) | same |
| Organize PDF | Pass (page order by page size) | same |
| Delete PDF pages | Pass (page 1 removed) | same |
| Extract PDF pages | Pass (page 2 only) | same |
| Rotate PDF | Pass (90°) | same |
| Compress PDF | Pass (5 pages, Light) | same |
| PDF to JPG | Pass (JPEG size and 72 DPI mark) | same |
| PDF to PNG | Pass (PNG signature) | same |
| PDF to Word | Pass (`.docx` contains “Hello”, no credit line) | same |
| PDF to text | Pass (`Hello, world!`, no space before the comma) | same |
| JPG to PDF | Pass (1 page from the sample PNG) | same |
| Unlock PDF | Pass (fixture password `secret123` → 5 pages, opens without a password) | same |

Unit tests: `npm test` — 21 passed (`tests/engines.test.ts`, `tests/engines-wave2.test.ts`).

## Not listed, and why

| Item | Reason |
|---|---|
| Page numbers, watermark, visual signature, crop, flatten, remove metadata, grayscale | Engine unit tests pass. They are not in the registry, nav, grid, or sitemap, because the bilingual pages and the browser download tests were not finished. |
| Word → PDF | The earlier spike was only partial. A weak converter is not listed. Old URLs point at a guide that tells you to export from Word or LibreOffice. |
| Password protect | `pdf-lib` cannot write AES passwords. No extra encryption library was added. |
| OCR, compare, redact, PowerPoint, Excel | Not built. Weak versions were not shipped. |
| MuPDF, Ghostscript | Not added. They are AGPL. |

Unlock with a real open password redraws pages as images, so text may not stay selectable. The page says so. Wrong passwords are not guessed.

## Lighthouse (one run each, not a three-run median)

Served from `out/` on 14 December 2026.

| Page | Form | Perf | A11y | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| `/en/` | mobile | 100 | 96 | 100 | 100 | 1.2 s | 0 |
| `/en/` | desktop | 100 | 96 | 100 | 100 | 0.3 s | 0 |
| `/bg/` | mobile | 100 | 96 | 100 | 100 | 1.2 s | 0 |
| `/en/merge-pdf/` | mobile | 100 | 95 | 100 | 100 | 1.2 s | 0 |

## Owner tasks

See `docs/OWNER_TODO.md`. Bulgarian copy is written for “ти” and still needs a native read. Company number (ЕИК) is blank because the operator is an individual.
