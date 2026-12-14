# Architecture

The site is a Next.js static export. English pages live under `/en/…`, Bulgarian pages under `/bg/…`.

## Add a tool

1. Add an engine under `lib/engines/` and a Vitest case that uses a file in `tests/fixtures/`.
2. Teach `lib/tools/executeTool.ts` to call it.
3. Add the tool to `lib/tools/registry.ts` with `status: 'ready'` only after a Playwright test in `tests/e2e/tools.spec.ts` downloads a real file and checks it.
4. Add the same keys under `tools` in `messages/en.json` and `messages/bg.json`.
5. Add the English and Bulgarian article in the article sources and run `node scripts/gen-articles.mjs`. Each language must be at least 600 words.
6. Run `npm test`, `npm run build`, and `npm run test:e2e`.

If any of those steps is missing, leave the tool out of the registry. It will not appear in the grid, footer, or sitemap.

## Add a language

Not yet. English and Bulgarian are the only locales. A new language needs full UI strings, tool articles, guides, and metadata before it is linked.

## HTML language

The root layout is shared, so Next writes `lang="en"` first. `scripts/stamp-html.cjs` runs after `next build` and sets `lang="bg"` on every HTML file under `out/bg/`.
