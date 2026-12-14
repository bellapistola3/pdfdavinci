# Third-Party Licences Inventory (`docs/LICENSES.md`)

**Policy (Rule 0.10):** No AGPL or GPL code is permitted in the shipped client-side JavaScript/WASM bundle without explicit owner approval (as AGPL requires open-sourcing the entire application). Only permissive licences (**MIT**, **Apache-2.0**, **BSD**, **ISC**, **MPL-2.0**) are approved for production.

---

## 1. Currently Installed Production Dependencies

| Package | Version | Licence | Purpose | Shipped to Client? | Status |
|---|---|---|---|---|---|
| `next` | `^15.1.0` (`15.5.28`) | MIT | Static site generator & App Router | Runtime chunks | Approved |
| `react` / `react-dom` | `^19.0.0` | MIT | UI rendering | Yes | Approved |
| `pdfjs-dist` | `^3.11.174` | Apache-2.0 | PDF parsing, text extraction, Canvas rendering | Yes (lazy + worker) | Approved |
| `jszip` | `^3.10.1` | MIT OR GPL-3.0-or-later | In-memory ZIP creation | Yes (dual-licensed; elected **MIT**) | Approved |
| `lucide-react` | `^0.468.0` | ISC | UI icons | Yes (tree-shaken) | Approved |

---

## 2. Candidate Libraries Evaluated in Phase 0 Spikes

| Package | Licence | Purpose | Notes | Status |
|---|---|---|---|---|
| `pdf-lib` | MIT | Merge, Split, Rotate, Image→PDF, Page numbers, Watermark, Visual Sign, Metadata | Pure JS, zero native/AGPL risk | **Approved** |
| `@pdf-lib/fontkit` | MIT | Custom TrueType/OpenType Unicode font embedding (Cyrillic support) | Required for Bulgarian text in `pdf-lib` | **Approved** |
| `docx` | MIT | True `.docx` OOXML generation (paragraphs, headings, tables, images) | Replaces HTML/MIME `.doc` (fixes F4) | **Approved** |
| `@neslinesli93/qpdf-wasm` or `qpdf` WASM build | Apache-2.0 | Lossless structural PDF compression, Unlock (with user password), Protect (AES-256) | Must verify exact WASM build licence & size in spike | Evaluate in Spike |
| `mammoth` | BSD-2-Clause | DOCX → HTML extraction (for Word→PDF evaluation) | Lightweight, basic fidelity only | Evaluate in Spike |
| `tesseract.js` | Apache-2.0 | Client-side OCR (`bul` + `eng` traineddata self-hosted) | Wave 2 / P3 only; ~15–20 MB lazy download | Future (Approved) |
| **MuPDF / Ghostscript WASM** | **AGPL-3.0** | PDF manipulation / compression | **REJECTED** — AGPL copyleft viral risk | **Forbidden** |

---

## 3. Public Attribution (`/en/licenses/`, `/bg/licenzi/`)

In Phase 2/3, a build script will generate a public `/licenses/` attribution page directly from `package.json` and `node_modules/*/LICENSE` so every shipped open-source library is properly credited.
