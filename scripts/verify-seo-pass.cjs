const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'out');
const SITE = 'https://pdfdavinci.com';
const today = new Date().toISOString().slice(0, 10);

const STATIC_PAIRS = [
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

function fail(msg) {
  console.error('[FAIL]', msg);
  process.exitCode = 1;
}

function pass(msg) {
  console.log('[PASS]', msg);
}

function htmlPath(urlPath) {
  if (urlPath === '/en/' || urlPath === '/bg/') return path.join(OUT, urlPath.slice(1), 'index.html');
  return path.join(OUT, urlPath.replace(/^\//, ''), 'index.html');
}

function extract(html, re) {
  const m = html.match(re);
  return m ? m[1] : '';
}

function decode(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function jsonLdBlocks(html) {
  const blocks = [];
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) blocks.push(m[1]);
  return blocks;
}

function typesOf(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    node.forEach((item) => typesOf(item, acc));
    return acc;
  }
  if (node['@type']) {
    const t = node['@type'];
    (Array.isArray(t) ? t : [t]).forEach((x) => acc.push(x));
  }
  if (node['@graph']) typesOf(node['@graph'], acc);
  return acc;
}

function collectPages() {
  const { TOOL_REGISTRY, getToolUrl } = require('../lib/tools/registry.ts');
  return { TOOL_REGISTRY, getToolUrl };
}

async function main() {
  if (!fs.existsSync(OUT)) {
    fail('out/ is missing');
    return;
  }

  const registry = await import('../lib/tools/registry.ts');
  const guides = await import('../lib/content/guides.ts');
  const pairs = [
    ...STATIC_PAIRS,
    ...guides.GUIDES.filter((g) => g.lang === 'en').map((g) => {
      const bg = guides.pairedGuide(g);
      return [`/en/guides/${g.slug}/`, `/bg/ruchovodstva/${bg.slug}/`];
    }),
    ...registry.TOOL_REGISTRY.map((tool) => [registry.getToolUrl('en', tool), registry.getToolUrl('bg', tool)]),
  ];

  const pages = pairs.flatMap(([en, bg]) => [
    { path: en, lang: 'en', pair: bg, home: en === '/en/' },
    { path: bg, lang: 'bg', pair: en, home: bg === '/bg/' },
  ]);

  if (pages.length !== 86) fail(`expected 86 pages, found ${pages.length}`);
  else pass('86 localized pages listed');

  const titles = [];
  const descriptions = [];

  for (const page of pages) {
    const file = htmlPath(page.path);
    if (!fs.existsSync(file)) {
      fail(`missing ${file}`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');
    const title = decode(extract(html, /<title>([^<]*)<\/title>/i));
    const description = decode(extract(html, /<meta name="description" content="([^"]*)"/i));
    const canonical = extract(html, /<link rel="canonical" href="([^"]*)"/i);
    titles.push(title);
    descriptions.push(description);

    if (!(title.length >= 45 && title.length <= 65)) fail(`${page.path} title length ${title.length}: ${title}`);
    if (!(description.length >= 120 && description.length <= 165)) fail(`${page.path} description length ${description.length}: ${description}`);
    if (canonical !== `${SITE}${page.path}`) fail(`${page.path} canonical ${canonical}`);

    const enHref = page.lang === 'en' ? page.path : page.pair;
    const bgHref = page.lang === 'bg' ? page.path : page.pair;
    if (!html.includes(`hrefLang="en"`) || !html.includes(`${SITE}${enHref}`)) fail(`${page.path} missing en hreflang`);
    if (!html.includes(`hrefLang="bg"`) || !html.includes(`${SITE}${bgHref}`)) fail(`${page.path} missing bg hreflang`);
    if (!html.includes(`hrefLang="x-default"`) || !html.includes(`${SITE}${enHref}`)) fail(`${page.path} missing x-default hreflang`);

    const ogType = extract(html, /<meta property="og:type" content="([^"]*)"/i);
    const expectedType = page.path.includes('/guides/') || page.path.includes('/ruchovodstva/')
      ? (page.path.endsWith('/guides/') || page.path.endsWith('/ruchovodstva/') ? 'website' : 'article')
      : 'website';
    if (ogType !== expectedType) fail(`${page.path} og:type ${ogType}, expected ${expectedType}`);
    if (!html.includes('property="og:site_name" content="PDFDaVinci"')) fail(`${page.path} missing og:site_name`);
    if (!html.includes('property="og:locale:alternate"')) fail(`${page.path} missing og:locale:alternate`);
    if (!html.includes('apple-touch-icon')) fail(`${page.path} missing apple-touch-icon`);
    if (!html.includes('summary_large_image')) fail(`${page.path} missing twitter card`);

    const blocks = jsonLdBlocks(html);
    if (blocks.length === 0) fail(`${page.path} has no JSON-LD`);
    const types = [];
    for (const block of blocks) {
      try {
        typesOf(JSON.parse(block), types);
      } catch (err) {
        fail(`${page.path} JSON-LD parse error: ${err.message}`);
      }
    }
    if (!page.home && !types.includes('BreadcrumbList')) fail(`${page.path} missing BreadcrumbList`);
    if ((page.home || page.path.endsWith('/tools/') || page.path.endsWith('/instrumenti/')) && !types.includes('ItemList')) {
      fail(`${page.path} missing ItemList`);
    }
    if (html.includes('aggregateRating') || html.includes('AggregateRating')) fail(`${page.path} contains aggregateRating`);
    const isFaq = page.path === '/en/faq/' || page.path === '/bg/chesto-zadavani-vaprosi/';
    const isGuideArticle = (page.path.includes('/guides/') || page.path.includes('/ruchovodstva/'))
      && !page.path.endsWith('/guides/') && !page.path.endsWith('/ruchovodstva/');
    if (isFaq && !types.includes('FAQPage')) fail(`${page.path} missing FAQPage`);
    if (isGuideArticle && types.includes('FAQPage')) fail(`${page.path} still has FAQPage`);
    if (isFaq && !html.includes('<details')) fail(`${page.path} missing FAQ accordions`);
  }

  if (new Set(titles).size !== titles.length) fail('titles are not unique');
  else pass('86 unique titles in 45–65 chars');
  if (new Set(descriptions).size !== descriptions.length) fail('descriptions are not unique');
  else pass('86 unique descriptions in 120–165 chars');

  let faviconPages = 0;
  let faviconMissing = 0;
  function checkFavicons(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        checkFavicons(full);
      } else if (entry.name.endsWith('.html')) {
        const html = fs.readFileSync(full, 'utf8');
        if (!/<head(?:\s[^>]*)?>/i.test(html)) continue;
        faviconPages++;
        const hasIcon = (html.match(/<link\b[^>]*>/gi) || []).some((tag) =>
          /\brel=["']icon["']/i.test(tag) && /\bhref=["'][^"']*favicon-pdf-v3[^"']*["']/i.test(tag)
        );
        if (!hasIcon) {
          faviconMissing++;
          fail(path.relative(OUT, full) + ' missing rel="icon" with favicon-pdf-v3');
        }
      }
    }
  }
  checkFavicons(OUT);
  if (!faviconMissing) pass(String(faviconPages) + ' HTML pages have favicon-pdf-v3 icon links');

  const apple = path.join(OUT, 'apple-touch-icon.png');
  if (!fs.existsSync(apple)) fail('out/apple-touch-icon.png missing');
  else {
    const buf = fs.readFileSync(apple);
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    if (w !== 180 || h !== 180) fail(`apple-touch-icon is ${w}x${h}`);
    else pass('apple-touch-icon.png is 180×180');
  }

  const ads = fs.readFileSync(path.join(OUT, 'ads.txt'), 'utf8');
  if (!ads.includes('pub-8552016454740259')) fail('ads.txt changed');
  else pass('ads.txt intact');

  const headers = fs.readFileSync(path.join(OUT, '_headers'), 'utf8');
  if (!headers.includes('max-age=31536000; includeSubDomains')) fail('HSTS not raised');
  if (headers.includes('preload')) fail('HSTS preload present');
  for (const asset of ['/og-cover.png', '/icon-512.png', '/apple-touch-icon.png', '/favicon.ico']) {
    if (!headers.includes(asset) || !headers.includes('max-age=604800')) fail(`cache header missing for ${asset}`);
  }
  pass('_headers intact with HSTS and asset cache');

  let urlCount = 0;
  for (const name of ['sitemap.xml', 'sitemap-en.xml', 'sitemap-bg.xml']) {
    const xml = fs.readFileSync(path.join(OUT, name), 'utf8');
    if (!xml.includes(`<lastmod>${today}</lastmod>`)) fail(`${name} lastmod is not ${today}`);
    if (name !== 'sitemap.xml') {
      urlCount += (xml.match(/<loc>/g) || []).length;
      if (!xml.includes('hreflang="en"') || !xml.includes('hreflang="bg"') || !xml.includes('hreflang="x-default"')) {
        fail(`${name} missing xhtml:link alternates`);
      }
    }
  }
  if (urlCount !== 86) fail(`sitemap URL count ${urlCount}`);
  else pass(`sitemaps use ${today} and list 86 URLs`);

  const forbidden = ['miladinov', 'миладинов', 'burgas', 'бургас', 'hristo', 'христо', 'dimov', 'димов'];
  let leaks = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(html|xml|txt|json|js|css)$/i.test(entry.name)) {
        const content = fs.readFileSync(full, 'utf8').toLowerCase();
        for (const word of forbidden) {
          if (content.includes(word)) {
            fail(`personal data "${word}" in ${path.relative(OUT, full)}`);
            leaks++;
          }
        }
        if (content.includes('aggregaterating')) {
          fail(`aggregateRating in ${path.relative(OUT, full)}`);
          leaks++;
        }
      }
    }
  }
  walk(OUT);
  if (leaks === 0) pass('zero personal-data matches and zero aggregateRating');

  if (process.exitCode) {
    console.error('\nSEO verification failed.');
    process.exit(1);
  }
  console.log('\nSEO verification passed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
