# Phase 0 Technology Spikes (`docs/SPIKES.md`)

**Executed:** 2026-12-11 in isolated `/spikes/` directory (`spikes/run-spikes.cjs` — not shipped).

---

## Summary Table

| Capability | Library & Version | Licence | Gzipped Size | Load Strategy | Benchmark / Result | Status |
|---|---|---|---|---|---|---|
| Merge, Split, Rotate, Reorder, Delete, Extract, Page Numbers, Watermark, Visual Sign, Images→PDF | `pdf-lib` `^1.17.1` + `@pdf-lib/fontkit` `^1.1.1` | MIT + MIT | `201.8 KB` + `329.9 KB` | Dynamic `import()` in Worker / on file pick | 50-page A4 PDF w/ Cyrillic (`Страница X от 50`) generated in **366 ms** (`561.8 KB`), split + rotated 90° cleanly | **PASS** |
| Rendering / Thumbnails / PDF→JPG / PDF→PNG (300 DPI + Clamp) | `pdfjs-dist` `^3.11.174` | Apache-2.0 | `~100 KB` (lazy chunk) | Self-hosted worker + `/cmaps/` + `/standard_fonts/`, dynamic `import()`, `OffscreenCanvas` w/ fallback | A4 @300 DPI = **2480×3508 px**. A0 clamped safely from 139.5 MP to **16.0 MP** (`scale 1.41`) for iOS Safari canvas limit | **PASS** |
| True `.docx` Export | `docx` `^9.1.0` | MIT | `~75 KB` (lazy) | Dynamic `import()` only when user exports Word | Valid OOXML ZIP (`word/document.xml` + `[Content_Types].xml`) w/ Cyrillic + table generated in **42 ms** (`9.5 KB`) | **PASS** |
| Real Compress PDF | `pdf-lib` (`useObjectStreams: true`) + Canvas image downsampling (110–150 DPI JPEG) | MIT | `201.8 KB` (shared w/ pdf-lib) | Dynamic `import()` in Worker | Structural lossless reduced 50-page test by **6.9%**; image-heavy PDFs will use Canvas image re-sampling (Recommended) and page rasterisation (Strong) | **PASS** |
| Unlock & Protect PDF (AES-256) | `qpdf` WASM (Apache-2.0) — *needs browser WASM spike in Phase 3* | Apache-2.0 | `~500–800 KB` WASM | Lazy-loaded only on `/unlock-pdf/` & `/protect-pdf/` | `pdf-lib` alone cannot decrypt/encrypt AES-256 PDFs; `qpdf` WASM is required (no AGPL) | **PASS (with qpdf WASM)** |
| Word→PDF (Client-Side) | `mammoth` `^1.8.0` (DOCX→HTML) + `pdf-lib` | BSD-2-Clause | `98.9 KB` | Lazy-loaded | Parsed DOCX with Cyrillic + table in **34 ms** (`0` warnings), **but** complex Word formatting (margins, multi-column, floating shapes) is lost. **Recommendation:** Keep Word→PDF hidden in Phase 1–3; revisit in P3 only with explicit "basic fidelity" label or LibreOffice WASM evaluation | **PARTIAL (Hide until P3)** |
| OCR (Future P3) | `tesseract.js` | Apache-2.0 | Core + self-hosted `bul`+`eng` (~15 MB on first run) | Lazy on explicit user trigger | Self-hosted traineddata only (disable default CDN fetch) | **DEFERRED TO P3** |

---

## Mobile Feasibility Notes (iOS Safari / Android Chrome)

- iOS Safari enforces a strict ~16.7 megapixel (`4096×4096`) canvas surface limit and ~1–1.5 GB tab memory ceiling.
- **Mitigation:** Always apply `MAX_CANVAS_PIXELS = 16_000_000` scale clamping before allocating `<canvas>` or `OffscreenCanvas`, process pages sequentially with `canvas.width = 0; canvas.height = 0` cleanup after each page, and warn users above 200 MB.
