# Owner Action Checklist (`docs/OWNER_TODO.md`)

Status on 14 December 2026: the upgrade branch is ready for review. Nothing has been deployed. Bulgarian pages use “ти” and still need your read. ЕИК is blank on purpose.

Tasks below require the owner's credentials, legal entity details, or external dashboards and **cannot** be automated by the agent.

- [ ] **1. Legal Identity (`site.config.ts`):** Provide `legalName`, `legalForm` (e.g., ЕООД / ООД / ФЛ), `eik` (ЕИК), optional `vatId`, `address`, `contactEmail`, and confirm `governingLaw` (Bulgaria/EU). Have a Bulgarian lawyer review the updated Terms & Privacy pages.
- [ ] **2. Hosting Migration (Cloudflare Pages):** Create a free Cloudflare Pages project connected to `bellapistola3/pdfdavinci` (build command: `npm run build`, output directory: `out`). Test the preview URL, then switch Porkbun DNS only after Phase 2 QA passes. Keep `pdf-master-pro` GitHub Pages as a 1-week rollback.
- [ ] **3. Google AdSense Certified CMP (F11):** Log in to [Google AdSense](https://adsense.google.com/) → **Privacy & messaging** → **GDPR / European regulations** → Create and publish a consent message for `pdfdavinci.com`. Keep `ads.txt` live.
- [ ] **4. Analytics Account (F18):** Create a Plausible (EU-hosted) or self-hosted Umami property (or GA4 property) for `pdfdavinci.com` and share the public site ID / domain for `site.config.ts`.
- [ ] **5. Google Search Console & Bing Webmaster Tools:**
  - Confirm Domain property (`sc-domain:pdfdavinci.com`) DNS TXT record remains at Porkbun.
  - After Phase 3/5 deploy, submit `https://pdfdavinci.com/sitemap.xml` and inspect top EN + BG URLs weekly.
  - In Bing Webmaster Tools, import from GSC and submit the sitemap.
- [ ] **6. Native Bulgarian Copy Review:** Review `docs/bg-glossary.md` and all `/bg/` pages; confirm consistent tone ("ти" vs "Вие").
- [ ] **7. Microsoft Word & Google Docs Verification:** Open exported `.docx` samples from Phase 3 in desktop Microsoft Word and Google Docs to confirm layout fidelity.
- [ ] **8. Brand & Social Profiles (`sameAs`):** Confirm exact official URLs (LinkedIn, Facebook, Instagram, YouTube) to list in `Organization` JSON-LD.
- [ ] **9. Off-Site Visibility (after Phase 3):** Submit `PDFDaVinci` to AlternativeTo (as free local alternative to iLovePDF/Smallpdf), SaaSHub, Product Hunt, GitHub "awesome local-first" lists, and Bulgarian IT/accounting/legal communities following community rules.
- [ ] **10. Optional Support / Donations:** Decide whether to add a Ko-fi / Buy Me a Coffee / GitHub Sponsors link on the post-download screen.
- [ ] **11. Phase Approvals:** Review and approve each phase's preview deployment before merging to `main` / production.
