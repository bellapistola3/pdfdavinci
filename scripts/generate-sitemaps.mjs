import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TOOL_REGISTRY, getToolUrl } from '../lib/tools/registry.ts';
import { GUIDES } from '../lib/content/guides.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const SITE = 'https://pdfdavinci.com';
const LASTMOD = new Date().toISOString().slice(0, 10);

const staticPairs = [
  ['/en/', '/bg/'],
  ['/en/about/', '/bg/za-nas/'],
  ['/en/privacy/', '/bg/poveritelnost/'],
  ['/en/terms/', '/bg/usloviya/'],
  ['/en/contact/', '/bg/kontakti/'],
  ['/en/security/', '/bg/sigurnost/'],
  ['/en/cookies/', '/bg/biskvitki/'],
  ['/en/licenses/', '/bg/licenzi/'],
  ['/en/tools/', '/bg/instrumenti/'],
  ['/en/verify/', '/bg/proverka/'],
  ['/en/guides/', '/bg/ruchovodstva/'],
  ['/en/faq/', '/bg/chesto-zadavani-vaprosi/'],
];

const enGuides = GUIDES.filter((g) => g.lang === 'en');
const bgGuides = GUIDES.filter((g) => g.lang === 'bg');
for (let i = 0; i < Math.min(enGuides.length, bgGuides.length); i++) {
  staticPairs.push([`/en/guides/${enGuides[i].slug}/`, `/bg/ruchovodstva/${bgGuides[i].slug}/`]);
}

const pairs = [
  ...staticPairs,
  ...TOOL_REGISTRY.map((tool) => [getToolUrl('en', tool), getToolUrl('bg', tool)]),
];

function urlset(which) {
  const body = pairs
    .map(([en, bg]) => {
      const loc = which === 'en' ? en : bg;
      return `  <url>
    <loc>${SITE}${loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/>
    <xhtml:link rel="alternate" hreflang="bg" href="${SITE}${bg}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${en}"/>
  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;
}

const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${SITE}/sitemap-en.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
  <sitemap><loc>${SITE}/sitemap-bg.xml</loc><lastmod>${LASTMOD}</lastmod></sitemap>
</sitemapindex>
`;

fs.writeFileSync(path.join(publicDir, 'sitemap-en.xml'), urlset('en'));
fs.writeFileSync(path.join(publicDir, 'sitemap-bg.xml'), urlset('bg'));
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), index);
console.log(`Wrote sitemaps for ${pairs.length} URL pairs.`);
