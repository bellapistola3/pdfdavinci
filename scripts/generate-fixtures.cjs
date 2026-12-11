const fs = require('fs');
const path = require('path');
const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');
const fontkit = require('@pdf-lib/fontkit');

const FIXTURES_DIR = path.join(__dirname, '..', 'tests', 'fixtures');
fs.mkdirSync(FIXTURES_DIR, { recursive: true });

async function main() {
  // 1. 5-page EN text PDF
  const docEn = await PDFDocument.create();
  const font = await docEn.embedFont(StandardFonts.Helvetica);
  for (let i = 1; i <= 5; i++) {
    const page = docEn.addPage([595.28, 841.89]);
    page.drawText(`PDFDaVinci EN Test Page ${i} of 5`, { x: 50, y: 780, size: 16, font });
    page.drawText(`Sample paragraph on page ${i}. Hello, world!`, { x: 50, y: 740, size: 12, font });
  }
  fs.writeFileSync(path.join(FIXTURES_DIR, 'sample-en-5p.pdf'), await docEn.save());

  // 2. Cyrillic PDF (using Windows Arial if available)
  const docBg = await PDFDocument.create();
  docBg.registerFontkit(fontkit);
  const arialPath = 'C:/Windows/Fonts/arial.ttf';
  if (fs.existsSync(arialPath)) {
    const bgFont = await docBg.embedFont(fs.readFileSync(arialPath));
    const p1 = docBg.addPage([595.28, 841.89]);
    p1.drawText('Здравей, свят! Това е тест на кирилица.', { x: 50, y: 780, size: 14, font: bgFont });
    p1.drawText('Страница 1 от 2: Договор, фактура и отчет.', { x: 50, y: 750, size: 12, font: bgFont });
    const p2 = docBg.addPage([595.28, 841.89]);
    p2.drawText('Страница 2 от 2: Втора страница с текст.', { x: 50, y: 780, size: 14, font: bgFont });
  } else {
    docBg.addPage([595.28, 841.89]);
  }
  fs.writeFileSync(path.join(FIXTURES_DIR, 'sample-bg-cyrillic.pdf'), await docBg.save());

  // 3. Mixed portrait + landscape PDF (3 pages)
  const docMixed = await PDFDocument.create();
  docMixed.addPage([595.28, 841.89]); // Portrait A4
  docMixed.addPage([841.89, 595.28]); // Landscape A4
  docMixed.addPage([612, 792]);      // US Letter
  fs.writeFileSync(path.join(FIXTURES_DIR, 'sample-mixed-3p.pdf'), await docMixed.save());

  // 4. Valid 1x1 PNG fixture
  const png1x1 = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64'
  );
  fs.writeFileSync(path.join(FIXTURES_DIR, 'sample-image.png'), png1x1);

  // 5. Text file masquerading as .pdf (negative fixture)
  fs.writeFileSync(path.join(FIXTURES_DIR, 'fake-renamed.pdf'), 'This is plain text, not a PDF.');

  console.log('Generated real fixtures in tests/fixtures/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
