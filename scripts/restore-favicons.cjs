const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const assets = JSON.parse(fs.readFileSync(path.join(__dirname, 'favicons', 'favicon-pdf-v3.json'), 'utf8'));

for (const [name, encoded] of Object.entries(assets)) {
  if (path.basename(name) !== name) throw new Error('Invalid favicon filename: ' + name);
  const target = path.join(root, 'public', name);
  const data = Buffer.from(encoded, 'base64');
  if (!fs.existsSync(target) || !fs.readFileSync(target).equals(data)) {
    fs.writeFileSync(target, data);
  }
}
