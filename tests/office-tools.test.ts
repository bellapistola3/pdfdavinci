import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import JSZip from 'jszip';
import { PDFDocument, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import * as XLSX from 'xlsx';
import { excelBufferToPdf } from '../lib/engines/excelToPdf';
import { pdfBufferToXlsx } from '../lib/engines/pdfToExcel';
import { pptxBufferToPdf } from '../lib/engines/powerpointToPdf';
import { htmlToPdf } from '../lib/engines/htmlToPdf';

const fontBytes = fs.readFileSync(path.join(process.cwd(), 'public/standard_fonts/LiberationSans-Regular.ttf'));
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

async function pdfText(bytes: Uint8Array): Promise<string> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.js');
  const pdf = await pdfjs.getDocument({ data: bytes, useSystemFonts: true }).promise;
  const parts: string[] = [];
  for (let i = 1; i <= pdf.numPages; i += 1) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    parts.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '));
  }
  await pdf.destroy();
  return parts.join('\n');
}

async function makeTablePdf(): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(fontBytes, { subset: true });
  const page = doc.addPage([595.28, 841.89]);
  const rows = [
    ['Продукт', 'Брой', 'Цена'],
    ['Ябълки', '12', '3.40'],
    ['Хляб', '4', '1.20'],
  ];
  rows.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      page.drawText(cell, {
        x: 50 + colIndex * 140,
        y: 740 - rowIndex * 24,
        size: 12,
        font,
        color: rgb(0.1, 0.1, 0.1),
      });
    });
  });
  return doc.save();
}

async function makePptx(): Promise<ArrayBuffer> {
  const zip = new JSZip();
  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
</Types>`
  );
  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`
  );
  zip.file(
    'ppt/presentation.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst>
  <p:sldSz cx="12192000" cy="6858000"/>
</p:presentation>`
  );
  zip.file(
    'ppt/_rels/presentation.xml.rels',
    `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/>
</Relationships>`
  );
  zip.file(
    'ppt/slides/slide1.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="1D4ED8"/></a:solidFill></p:bgPr></p:bg>
    <p:spTree>
      <p:sp>
        <p:spPr><a:xfrm><a:off x="457200" y="365760"/><a:ext cx="8229600" cy="914400"/></a:xfrm></p:spPr>
        <p:txBody><a:p><a:r><a:rPr sz="3200" b="1"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr><a:t>Quarterly plan</a:t></a:r></a:p></p:txBody>
      </p:sp>
      <p:sp>
        <p:spPr><a:xfrm><a:off x="457200" y="1600200"/><a:ext cx="5486400" cy="1371600"/></a:xfrm><a:solidFill><a:srgbClr val="F8FAFC"/></a:solidFill></p:spPr>
        <p:txBody><a:p><a:r><a:rPr sz="1800"><a:solidFill><a:srgbClr val="0F172A"/></a:solidFill></a:rPr><a:t>Keep the text on the slide</a:t></a:r></a:p></p:txBody>
      </p:sp>
      <p:pic>
        <p:blipFill><a:blip r:embed="rId2"/></p:blipFill>
        <p:spPr><a:xfrm><a:off x="8229600" y="1600200"/><a:ext cx="1828800" cy="1828800"/></a:xfrm></p:spPr>
      </p:pic>
    </p:spTree>
  </p:cSld>
</p:sld>`
  );
  zip.file(
    'ppt/slides/_rels/slide1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image1.png"/>
</Relationships>`
  );
  zip.file('ppt/media/image1.png', PNG);
  return zip.generateAsync({ type: 'arraybuffer' });
}

describe('office conversion tools', () => {
  it('turns an xlsx with Cyrillic, numbers and a merged cell into a PDF that still contains the text', async () => {
    const sheet = XLSX.utils.aoa_to_sheet([
      ['Отчет 2026', '', ''],
      ['Продукт', 'Брой', 'Дата'],
      ['Ябълки', 12, '2026-03-04'],
    ]);
    sheet['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 2 } }];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Продажби');
    const xlsx = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
    const pdf = await excelBufferToPdf(xlsx, { fontBytes, orientation: 'landscape' });
    const text = await pdfText(pdf);
    console.log('Excel to PDF text:\n' + text);
    expect(text).toContain('Отчет 2026');
    expect(text).toContain('Ябълки');
    expect(text).toContain('12');
    expect(text).toContain('2026-03-04');
    expect(text).toContain('Продажби');
  });

  it('rebuilds a digital table PDF into xlsx cells', async () => {
    const pdf = await makeTablePdf();
    const xlsx = await pdfBufferToXlsx(pdf);
    const workbook = XLSX.read(xlsx, { type: 'array' });
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 1 }) as string[][];
    console.log('PDF to Excel cells:', JSON.stringify(rows));
    const flat = rows.flat().map(String);
    expect(flat).toContain('Продукт');
    expect(flat).toContain('Ябълки');
    expect(flat).toContain('12');
    expect(flat).toContain('3.40');
    expect(flat).toContain('Хляб');
  });

  it('turns a pptx with title, text, image and background into a one-page PDF', async () => {
    const pptx = await makePptx();
    const pdf = await pptxBufferToPdf(pptx, fontBytes);
    const doc = await PDFDocument.load(pdf);
    const text = await pdfText(pdf);
    console.log('PowerPoint to PDF pages:', doc.getPageCount());
    console.log('PowerPoint to PDF text:\n' + text);
    expect(doc.getPageCount()).toBe(1);
    expect(text).toContain('Quarterly plan');
    expect(text).toContain('Keep the text on the slide');
  });

  it('turns HTML with Cyrillic into a PDF that still contains the text', async () => {
    const html = '<!doctype html><html><body><h1>Здравей свят</h1><p>Фактура 42</p></body></html>';
    const result = await htmlToPdf(html, fontBytes, 15);
    const text = await pdfText(result.bytes);
    console.log('HTML to PDF text:\n' + text);
    expect(text).toContain('Здравей свят');
    expect(text).toContain('Фактура 42');
  });
});
