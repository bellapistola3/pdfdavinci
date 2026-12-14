# Hosting Headers & Redirects Specification (`docs/REDIRECTS.md`)

**Target Host:** Cloudflare Pages (`public/_headers` + `public/_redirects` copied into `out/`).

---

## 1. Security & Caching Headers (`public/_headers`)

- **CSP:** Removes `'unsafe-eval'`, uses `'wasm-unsafe-eval'` for WebAssembly/PDF.js, sets `frame-ancestors 'self'`, `object-src 'none'`, `upgrade-insecure-requests`, and restricts external domains strictly to Google AdSense / Funding Choices (loaded only after consent).
- **Transport & Isolation:** `Strict-Transport-Security: max-age=300; includeSubDomains`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
- **Caching:** Immutable 1-year cache (`max-age=31536000, immutable`) for `/_next/static/*`, `/cmaps/*`, `/standard_fonts/*`; `max-age=0, must-revalidate` for `*.html`.

---

## 2. Single-Hop `301` Redirect Matrix (`public/_redirects`)

| Legacy / Variant Path | Canonical Target | Status | Notes |
|---|---|---|---|
| `/` | `/en/` | `301` | Root language canonicalisation |
| `/pdf-to-jpg/` | `/en/pdf-to-jpg/` | `301` | Core tool migration |
| `/pdf-to-word/` | `/en/pdf-to-word/` | `301` | Core tool migration |
| `/pages/convert-pdf-to-word/` | `/en/pdf-to-word/` | `301` | Eliminates cannibalisation |
| `/pages/pdf-to-word-converter-client-side/` | `/en/pdf-to-word/` | `301` | Eliminates cannibalisation |
| `/pdf-to-text/` | `/en/pdf-to-text/` | `301` | Core tool migration |
| `/bg/pdf-v-snimka-jpg/` | `/bg/pdf-v-jpg/` | `301` | BG canonical slug |
| `/guides/` & `/guides/*` | `/en/guides/` & `/en/guides/:splat` | `301` | Guides hub migration |
| `/about/`, `/contact/`, `/privacy/`, `/terms/` | `/en/about/`, etc. | `301` | Legal pages migration |

*Note:* If tested on GitHub Pages before Cloudflare DNS switch, `301` rules in `_redirects` are inactive (GitHub Pages ignores `_redirects`). Verify `curl -I` matrix directly against the Cloudflare Pages preview URL (`*.pages.dev`) in Phase 2.
