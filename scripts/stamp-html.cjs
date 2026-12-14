const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, '..', 'out');

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

let changed = 0;
for (const file of walk(out)) {
  const rel = path.relative(out, file).split(path.sep).join('/');
  let html = fs.readFileSync(file, 'utf8');
  const lang = rel === 'bg' || rel.startsWith('bg/') ? 'bg' : 'en';
  const next = html.replace(/<html\b([^>]*)\blang="[^"]*"/, `<html$1lang="${lang}"`);
  if (next !== html) {
    fs.writeFileSync(file, next);
    changed++;
  }
}
console.log(`Stamped lang on ${changed} HTML files.`);
