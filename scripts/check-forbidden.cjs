const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'out');

const FORBIDDEN_PATTERNS = [
  { name: 'AggregateRating', regex: /AggregateRating/gi },
  { name: 'ratingValue', regex: /ratingValue/gi },
  { name: 'reviewCount', regex: /reviewCount/gi },
  { name: 'Verified Users', regex: /Verified\s+Users?/gi },
  { name: 'XSS claim', regex: /\bXSS\b/g },
  { name: 'Eval Disabled claim', regex: /Eval\s+Disabled/gi },
  { name: 'HIPAA claim', regex: /\bHIPAA\b/gi },
  { name: 'SOC 2 claim', regex: /\bSOC\s*2\b/gi },
  { name: 'ISO 27001 claim', regex: /\bISO\s*27001\b/gi },
  { name: 'end-to-end encrypted', regex: /end-to-end\s+encrypted/gi },
  { name: 'military-grade', regex: /military-grade/gi },
  { name: 'bank-level', regex: /bank-level/gi },
  { name: 'no tracking', regex: /\bno\s+tracking\b/gi },
  { name: 'no logs', regex: /\bno\s+logs\b/gi },
  { name: '100% private', regex: /100%\s+private/gi },
  { name: '#1 PDF', regex: /#1\s+PDF/gi },
  { name: 'best PDF', regex: /\bbest\s+PDF\b/gi },
  { name: 'Generated locally with', regex: /Generated\s+locally\s+with/gi },
  { name: 'Upload PDF Now', regex: /Upload\s+PDF\s+Now/gi },
  { name: 'RAM Mode', regex: /\bRAM\s+Mode\b/gi },
  { name: 'Magic-Byte', regex: /Magic-Byte/gi },
  { name: 'Web Worker in UI', regex: /Web\s+Worker/gi },
  { name: '300 DPI unimplemented claim', regex: /300\s*DPI/gi, allowPaths: ['en/pdf-to-jpg', 'en\\pdf-to-jpg', 'bg/pdf-v-jpg', 'bg\\pdf-v-jpg', 'en/pdf-to-png', 'en\\pdf-to-png', 'bg/pdf-v-png', 'bg\\pdf-v-png', 'en/guides/which-dpi', 'bg/ruchovodstva/koi-dpi'] },
  { name: 'Personal EGN leak check', regex: /8306110443/g },
];

function walkHtmlAndJson(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'cmaps' || entry.name === 'standard_fonts') continue;
      results = results.concat(walkHtmlAndJson(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error('out/ directory does not exist. Run npm run build first.');
    process.exit(1);
  }

  const files = walkHtmlAndJson(OUT_DIR);
  console.log(`Scanning ${files.length} built HTML files in out/ for forbidden phrases...`);

  const violations = [];

  for (const file of files) {
    const rel = path.relative(OUT_DIR, file);
    const content = fs.readFileSync(file, 'utf8');
    // Strip Next.js inline RSC payload? Actually scan full HTML so neither visible HTML nor JSON-LD has it.
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.allowPaths && pat.allowPaths.some((p) => rel.includes(p))) {
        continue;
      }
      const matches = content.match(pat.regex);
      if (matches && matches.length > 0) {
        violations.push({ file: rel, rule: pat.name, count: matches.length });
      }
    }
  }

  if (violations.length > 0) {
    console.error('\n[FAIL] Forbidden phrases found in built HTML:');
    for (const v of violations.slice(0, 40)) {
      console.error(`  - ${v.file}: ${v.rule} (${v.count}x)`);
    }
    if (violations.length > 40) {
      console.error(`  ...and ${violations.length - 40} more.`);
    }
    process.exit(1);
  } else {
    console.log('[PASS] Zero forbidden phrases found across all built HTML files!');
  }
}

main();
