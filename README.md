# PDFDaVinci

Free PDF tools that run in the visitor’s browser. Files are not sent to a server.

Live site: [https://pdfdavinci.com](https://pdfdavinci.com)

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/en/](http://localhost:3000/en/).

## Test

```bash
npm test
npm run test:e2e
```

`npm test` runs Vitest on the engines. `npm run test:e2e` runs Playwright against a production build in `out/` (Chrome). Build first if `out/` is missing; the Playwright config serves `out/` for you only when that folder exists, so run `npm run build` before the first end-to-end run.

## Build

```bash
npm run build
```

This writes sitemaps, exports the static site to `out/`, then sets `<html lang>` to `bg` on Bulgarian pages.

## Deploy

Do not copy this repository’s `main` branch straight onto the live GitHub Pages repo. The live site is served from `bellapistola3/pdf-master-pro`, branch `main`, folder `docs`, with `CNAME` set to `pdfdavinci.com`.

When you are ready to publish a build you have already checked:

1. On your computer, in this repository, check out the commit you want and run `npm ci` then `npm run build`.
2. Open the `out` folder. That folder is the whole site.
3. In `bellapistola3/pdf-master-pro`, replace the contents of `docs` with the contents of `out`. Keep the file `docs/CNAME` with the single line `pdfdavinci.com`.
4. Commit and push `pdf-master-pro` `main`.
5. Wait a few minutes, then open `https://pdfdavinci.com/en/` and `https://pdfdavinci.com/bg/`.

GitHub Pages cannot send real HTTP redirects. Old addresses use a short HTML page that points at the new one. For real 301 redirects and security headers, the recommended host is Cloudflare Pages: build command `npm run build`, output directory `out`. The files `public/_redirects` and `public/_headers` are already in the build. Switch DNS only after a preview looks right. Keep the GitHub Pages site as a rollback for a week.

A fuller owner checklist is in `docs/OWNER_TODO.md`.
