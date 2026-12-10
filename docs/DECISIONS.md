# Architectural & Product Decisions (`docs/DECISIONS.md`)

**Date:** 2026-12-11  
**Status:** Phase 0 (Proposed defaults — pending owner review where noted)

---

## Decision 1: Hosting Migration — Cloudflare Pages (Recommended Default) vs. GitHub Pages

- **Decision:** Migrate production hosting from **GitHub Pages** (`docs/` folder in `bellapistola3/pdf-master-pro`) to **Cloudflare Pages** (Free tier), publishing `out/` directly from `bellapistola3/pdfdavinci`.
- **Alternatives Considered:**
  1. **Stay on GitHub Pages:** Zero setup change, but **cannot** send custom HTTP headers (`Content-Security-Policy` without `unsafe-eval`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`, `Cross-Origin-Opener-Policy`), **cannot** perform single-hop server-side `301` redirects for old→new URL maps (`_redirects`), and **cannot** set immutable 1-year `Cache-Control` headers on hashed `/_next/static/` chunks (stuck at `max-age=600`).
  2. **Netlify / Vercel Static:** Good header/redirect support, but Cloudflare Pages Free has unlimited bandwidth, global Anycast edge, built-in preview deployments per PR, and native `_headers` + `_redirects` support.
- **Reason:** Fixes F9 (CSP without `'unsafe-eval'`), F17 (single-hop 301s for URL consolidation & canonicalisation), F20 (HSTS & security headers grade A), and eliminates the `/docs` vs engineering documentation conflict.
- **Fallback if Owner Keeps GitHub Pages:** Keep `out/` copied to `docs/` (removing `docs/*.md` from the publish root or moving engineering docs to `engineering-docs/`), generate static HTML stub pages with `<meta http-equiv="refresh">` + `<link rel="canonical">` for old URLs (slower SEO transfer), and deliver CSP via `<meta http-equiv>` (note: `frame-ancestors` and HSTS do not work in `<meta>`).
- **How to Undo:** Point `pdfdavinci.com` DNS A/CNAME records back to GitHub Pages IPs/CNAME (`bellapistola3.github.io`), keeping `pdf-master-pro` live as a 1-week rollback.

---

## Decision 2: Analytics Vendor — Plausible (Default) or Self-Hosted Umami vs. GA4

- **Decision:** Default to **Plausible Analytics** (EU-hosted, cookieless, privacy-first) or **self-hosted Umami**, loaded **only after user consent** (`analytics_storage: granted` via Consent Mode v2 / CMP) or configured strictly without cookies/PII; never send file names, sizes, page counts, or text content.
- **Alternatives Considered:**
  1. **Google Analytics 4 (GA4):** Free, deep integration with Google Ads/Search Console, but requires full cookie consent banner + Google data processing terms, and carries heavier third-party script weight.
  2. **No Analytics:** Leaves the owner blind to which tools, languages, and funnels convert.
- **Reason:** Matches PDFDaVinci's privacy-first brand positioning while giving actionable event funnels (`tool_view`, `file_selected`, `tool_started`, `tool_succeeded`, `tool_failed`, `download_clicked`, `chain_clicked`, `lang_switch`, `consent_choice`).
- **How to Undo:** Swap the lightweight analytics wrapper in `src/lib/analytics.ts` to GA4 (gated on Consent Mode v2 `analytics_storage`) or remove it completely.

---

## Decision 3: Consent Management Platform (CMP) for Google AdSense (EEA/UK/CH)

- **Decision:** Enable **Google's built-in Privacy & Messaging CMP** inside AdSense (free, IAB TCF v2.2 certified, required by Google for EEA/UK/CH AdSense serving) and gate `adsbygoogle.js` + analytics behind Consent Mode v2 (`default: denied` for `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`).
- **Alternatives Considered:** Third-party paid CMPs (Cookiebot, OneTrust) — unnecessary cost for a free static site.
- **Reason:** Fixes F11 cleanly with zero monthly fee and guarantees 0 third-party ad/analytics requests on initial load or after "Reject".
- **How to Undo:** Disable Privacy & Messaging in AdSense and swap in another TCF v2.2 certified CMP script.

---

## Decision 4: URL Structure & i18n Routing (`/en/` + `/bg/`)

- **Decision:** Move to explicit language-prefixed routes `/en/...` and `/bg/...` via Next.js App Router `[lang]` static generation, with `/` redirecting (`301` on Cloudflare Pages; canonical + instant meta-refresh fallback on GitHub Pages) to `/en/`, and `x-default` pointing to `/en/`.
- **Reason:** Fixes F16 (proper `<html lang="bg">`, reciprocal `hreflang`, localised slugs, zero English UI leftovers on BG pages) and fixes F17 (eliminates keyword cannibalisation by mapping `/pages/*` and `/pdf-to-*` to canonical `/en/*` tool URLs via 301s).
- **How to Undo:** Keep old URLs in `_redirects` indefinitely so backlinks and bookmarks never break.

---

## Decision 5: Legal Entity & Operator Identity Placeholders

- **Decision:** Centralize operator details in `site.config.ts` with `TODO_OWNER_*` placeholders for `legalName`, `legalForm`, `eik`, `address`, `governingLaw` (`Republic of Bulgaria / EU`), `jurisdictionCourts`, `dpaAuthority` (`Комисия за защита на личните данни (КЗЛД)`). Add a CI gate that warns on PRs and **blocks production deploy** until placeholders are filled by the owner.
- **Reason:** Rule 0.8 & F10 forbid inventing legal entity details.
