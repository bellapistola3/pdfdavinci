# SEO verification notes for the owner

Indexing a new or rewritten URL often takes days, sometimes a few weeks. Long-tail queries can take one to three months to show impressions. Competitive English queries such as “merge pdf” are a much longer job and need links from other sites. This project does not promise rankings.

After you deploy, in Google Search Console:

1. Open the domain property for `pdfdavinci.com`.
2. Submit `https://pdfdavinci.com/sitemap.xml`.
3. Use URL Inspection on `https://pdfdavinci.com/en/`, `https://pdfdavinci.com/bg/`, and the top tool pages, then request indexing.
4. Each week, look at Pages, the Core Web Vitals report, and the queries that already have impressions.

In Bing Webmaster Tools, import the site from Search Console and submit the same sitemap.

What was checked on the built files, not on Google:

- `<html lang="bg">` on `/bg/obedinyavane-na-pdf/`.
- Reciprocal `hreflang` for `en`, `bg`, and `x-default` on tool pages.
- Forbidden-phrase scan of `out/` passed after the rebuild on 14 December 2026.
- Lighthouse SEO was 100 on the four runs in `docs/FINAL_REPORT.md`.

Rich Results Test URLs to open after deploy (they need the public site):

- `https://pdfdavinci.com/en/`
- `https://pdfdavinci.com/en/merge-pdf/`
- `https://pdfdavinci.com/bg/pdf-v-jpg/`

Unique social images per page were not generated. Every page points at `/og-banner.png` (1200×630).
