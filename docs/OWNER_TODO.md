# Owner Action Checklist (`docs/OWNER_TODO.md`)

Status on 14 December 2026: the upgrade branch lists 20 tools that pass a real-file browser test in English and Bulgarian, on a desktop width and on a phone width. Nothing has been deployed. Bulgarian pages use “ти” and still need your read. ЕИК is blank on purpose.

Tasks below require the owner's credentials, legal entity details, or external dashboards and **cannot** be automated by the agent.

- [ ] **1. Legal Identity (`site.config.ts`):** Provide `legalName`, `legalForm` (e.g., ЕООД / ООД / ФЛ), `eik` (ЕИК), optional `vatId`, `address`, `contactEmail`, and confirm `governingLaw` (Bulgaria/EU). Have a Bulgarian lawyer review the updated Terms & Privacy pages.
- [ ] **2. Publish a build you have checked (not done by this pull request):** In `pdfdavinci`, run `npm ci` and `npm run build`. Copy everything inside `out/` into `bellapistola3/pdf-master-pro`, folder `docs`, and keep `docs/CNAME` as the single line `pdfdavinci.com`. Commit and push `pdf-master-pro` `main`. That is the site GitHub Pages serves today. Optional, for real 301 redirects and the headers in `public/_headers`: create a Cloudflare Pages project (build `npm run build`, output `out`), check the preview, then switch Porkbun DNS. Keep the GitHub Pages copy for a week as rollback.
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
- [ ] **12. Activate the contact form:** The form posts to `https://formsubmit.co/ajax/office@pdfdavinci.com`. From this environment the POST returned HTTP 403 and a Cloudflare page titled `Just a moment...`, not a FormSubmit JSON success. Open the inbox for `office@pdfdavinci.com`, find the FormSubmit activation message, and confirm the address. Until that confirmation, the page shows the mail link as the fallback. This step needs the owner's inbox.
