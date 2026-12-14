const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');

let failures = 0;

function check(cond, msg) {
  if (cond) {
    console.log('[PASS]', msg);
  } else {
    failures++;
    console.error('[FAIL]', msg);
  }
}

// 1. i18n key parity check
function flattenKeys(obj, prefix = '') {
  let keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys = keys.concat(flattenKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

const enDict = JSON.parse(fs.readFileSync(path.join(ROOT, 'messages', 'en.json'), 'utf8'));
const bgDict = JSON.parse(fs.readFileSync(path.join(ROOT, 'messages', 'bg.json'), 'utf8'));
const enKeys = flattenKeys(enDict);
const bgKeys = flattenKeys(bgDict);

const missingInBg = enKeys.filter((k) => !bgKeys.includes(k));
const extraInBg = bgKeys.filter((k) => !enKeys.includes(k));

check(missingInBg.length === 0 && extraInBg.length === 0, `i18n key parity EN/BG (${enKeys.length} keys)`);
if (missingInBg.length) console.error('  Missing in bg.json:', missingInBg);
if (extraInBg.length) console.error('  Extra in bg.json:', extraInBg);

// 2. Cloudflare Pages _headers & _redirects in out/
const headersFile = path.join(OUT, '_headers');
const redirectsFile = path.join(OUT, '_redirects');
check(fs.existsSync(headersFile), 'out/_headers exists');
check(fs.existsSync(redirectsFile), 'out/_redirects exists');
if (fs.existsSync(headersFile)) {
  const h = fs.readFileSync(headersFile, 'utf8');
  check(!h.includes("'unsafe-eval'"), "out/_headers CSP does not contain 'unsafe-eval'");
  check(h.includes("'wasm-unsafe-eval'"), "out/_headers CSP includes 'wasm-unsafe-eval'");
}

// 3. Reciprocal hreflang check on EN/BG tool pairs
const pairs = [
  ['en/pdf-to-jpg/index.html', 'bg/pdf-v-jpg/index.html', '/en/pdf-to-jpg/', '/bg/pdf-v-jpg/'],
  ['en/pdf-to-text/index.html', 'bg/pdf-v-tekst/index.html', '/en/pdf-to-text/', '/bg/pdf-v-tekst/'],
];

for (const [enFile, bgFile, enPath, bgPath] of pairs) {
  const enHtml = fs.readFileSync(path.join(OUT, enFile), 'utf8');
  const bgHtml = fs.readFileSync(path.join(OUT, bgFile), 'utf8');
  check(
    enHtml.includes(`href="https://pdfdavinci.com${bgPath}"`) && enHtml.includes('hrefLang="bg"'),
    `${enFile} links reciprocally to ${bgPath}`
  );
  check(
    bgHtml.includes(`href="https://pdfdavinci.com${enPath}"`) && bgHtml.includes('hrefLang="en"'),
    `${bgFile} links reciprocally to ${enPath}`
  );
}

// 4. siteConfig TODO_OWNER check
const siteConfig = fs.readFileSync(path.join(ROOT, 'lib', 'siteConfig.ts'), 'utf8');
check(!siteConfig.includes('TODO_OWNER'), 'lib/siteConfig.ts has zero TODO_OWNER placeholders');

if (failures > 0) {
  console.error(`\n[FAIL] ${failures} Phase 2 checks failed.`);
  process.exit(1);
} else {
  console.log('\n[PASS] All Phase 2 i18n, hreflang, headers & SEO checks passed!');
}
