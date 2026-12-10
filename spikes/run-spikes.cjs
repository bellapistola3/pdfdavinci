const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, degrees } = require('pdf-lib');
const fontkit = require('@pdf-lib/fontkit');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell } = require('docx');
const mammoth = require('mammoth');
const JSZip = require('jszip');

async function main() {
  console.log('=== PHASE 0 TECHNOLOGY SPIKES ===\n');

  // 1. Spike: pdf-lib + fontkit (Merge, Split, Rotate, Cyrillic 50-page benchmark)
  const t0 = performance.now();
  const doc50 = await PDFDocument.create();
  doc50.registerFontkit(fontkit);
  const arialPath = 'C:/Windows/Fonts/arial.ttf';
  let customFont = null;
  if (fs.existsSync(arialPath)) {
    const fontBytes = fs.readFileSync(arialPath);
    customFont = await doc50.embedFont(fontBytes);
  }
  for (let i = 1; i <= 50; i++) {
    const page = doc50.addPage([595.28, 841.89]); // A4
    if (customFont) {
      page.drawText(`Страница ${i} от 50 — Примерен договор, тест.`, {
        x: 50,
        y: 780,
        size: 14,
        font: customFont,
        color: rgb(0.1, 0.1, 0.2),
      });
    }
  }
  const pdf50Bytes = await doc50.save({ useObjectStreams: true });
  const t1 = performance.now();

  // Merge + Split + Rotate test
  const loaded50 = await PDFDocument.load(pdf50Bytes);
  const splitDoc = await PDFDocument.create();
  const [p1, p2] = await splitDoc.copyPages(loaded50, [0, 1]);
  p2.setRotation(degrees(90));
  splitDoc.addPage(p1);
  splitDoc.addPage(p2);
  const splitBytes = await splitDoc.save();

  console.log('[SPIKE 1] pdf-lib + @pdf-lib/fontkit:', {
    status: customFont && loaded50.getPageCount() === 50 && splitDoc.getPageCount() === 2 ? 'PASS' : 'FAIL',
    pages50TimeMs: Math.round(t1 - t0),
    pdf50SizeKB: (pdf50Bytes.length / 1024).toFixed(1),
    splitRotatedPages: splitDoc.getPageCount(),
    cyrillicEmbedded: Boolean(customFont),
  });

  // 2. Spike: 300 DPI + Canvas Clamp math (iOS Safari ~16.7 MP limit)
  const a4W = 595.28, a4H = 841.89;
  const dpi300Scale = 300 / 72;
  const a4PxW = Math.round(a4W * dpi300Scale);
  const a4PxH = Math.round(a4H * dpi300Scale);

  const a0W = 2383.94, a0H = 3370.39;
  const MAX_CANVAS_PIXELS = 16_000_000; // safe iOS Safari clamp
  const rawA0Pixels = (a0W * dpi300Scale) * (a0H * dpi300Scale);
  const clampedScale = rawA0Pixels > MAX_CANVAS_PIXELS
    ? dpi300Scale * Math.sqrt(MAX_CANVAS_PIXELS / rawA0Pixels)
    : dpi300Scale;

  console.log('[SPIKE 2] Rendering 300 DPI & Safe Clamp:', {
    status: a4PxW === 2480 && a4PxH === 3508 ? 'PASS' : 'FAIL',
    a4_300dpi: `${a4PxW}x${a4PxH}`,
    a0_rawPixels: Math.round(rawA0Pixels),
    a0_clampedScale: Number(clampedScale.toFixed(2)),
    a0_clampedPixels: Math.round((a0W * clampedScale) * (a0H * clampedScale)),
  });

  // 3. Spike: True DOCX via `docx` library + ZIP/XML validation
  const docxT0 = performance.now();
  const wordDoc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            text: 'PDFDaVinci True DOCX Spike',
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            children: [new TextRun('Здравей, свят! Това е истински .docx файл с кирилица.')],
          }),
          new Table({
            rows: [
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph('Колона A')] }),
                  new TableCell({ children: [new Paragraph('Колона B')] }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });
  const docxBuffer = await Packer.toBuffer(wordDoc);
  const docxT1 = performance.now();
  const zip = await JSZip.loadAsync(docxBuffer);
  const hasDocXml = Boolean(zip.file('word/document.xml'));
  const hasContentTypes = Boolean(zip.file('[Content_Types].xml'));
  const xmlStr = hasDocXml ? await zip.file('word/document.xml').async('string') : '';

  console.log('[SPIKE 3] True .docx (`docx` 9.x):', {
    status: hasDocXml && hasContentTypes && xmlStr.includes('Здравей, свят!') ? 'PASS' : 'FAIL',
    timeMs: Math.round(docxT1 - docxT0),
    sizeKB: (docxBuffer.length / 1024).toFixed(1),
    validOOXML: hasDocXml && hasContentTypes,
    cyrillicInXml: xmlStr.includes('Здравей, свят!'),
  });

  // 4. Spike: Lossless Compress via pdf-lib (object streams vs uncompressed)
  const rawSave = await loaded50.save({ useObjectStreams: false });
  const optSave = await loaded50.save({ useObjectStreams: true });
  const reductionPct = (((rawSave.length - optSave.length) / rawSave.length) * 100).toFixed(1);
  console.log('[SPIKE 4] Lossless Structural Compress (pdf-lib objectStreams):', {
    status: optSave.length < rawSave.length ? 'PASS' : 'NEUTRAL',
    rawKB: (rawSave.length / 1024).toFixed(1),
    optKB: (optSave.length / 1024).toFixed(1),
    reductionPct: `${reductionPct}%`,
    note: 'Image-heavy PDFs additionally require canvas downsampling + JPEG re-encode or qpdf-wasm.',
  });

  // 5. Spike: mammoth DOCX -> HTML (Word->PDF evaluation)
  const mamT0 = performance.now();
  const mamRes = await mammoth.convertToHtml({ buffer: docxBuffer });
  const mamT1 = performance.now();
  console.log('[SPIKE 5] Word->PDF (`mammoth` DOCX->HTML):', {
    status: mamRes.value.includes('Здравей, свят!') ? 'PARTIAL (Basic fidelity)' : 'FAIL',
    timeMs: Math.round(mamT1 - mamT0),
    htmlPreview: mamRes.value.slice(0, 140),
    warnings: mamRes.messages.length,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
