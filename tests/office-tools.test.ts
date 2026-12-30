import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import JSZip from 'jszip';
import { PDFDocument, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import * as XLSX from 'xlsx';
import { excelBufferToPdf } from '../lib/engines/excelToPdf';
import { pagesToWorkbook, pdfBufferToXlsx } from '../lib/engines/pdfToExcel';
import { pptxBufferToPdf } from '../lib/engines/powerpointToPdf';
import { htmlToPdf } from '../lib/engines/htmlToPdf';

const fontBytes = fs.readFileSync(path.join(process.cwd(), 'public/standard_fonts/LiberationSans-Regular.ttf'));
const boldFontBytes = fs.readFileSync(path.join(process.cwd(), 'public/standard_fonts/LiberationSans-Bold.ttf'));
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
    'ppt/theme/theme1.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Test">
  <a:themeElements>
    <a:clrScheme name="Test">
      <a:dk1><a:srgbClr val="000000"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="1F2937"/></a:dk2>
      <a:lt2><a:srgbClr val="F8FAFC"/></a:lt2>
      <a:accent1><a:srgbClr val="0F766E"/></a:accent1>
      <a:accent2><a:srgbClr val="C2410C"/></a:accent2>
      <a:accent3><a:srgbClr val="1D4ED8"/></a:accent3>
      <a:accent4><a:srgbClr val="7C3AED"/></a:accent4>
      <a:accent5><a:srgbClr val="BE123C"/></a:accent5>
      <a:accent6><a:srgbClr val="0369A1"/></a:accent6>
      <a:hlink><a:srgbClr val="1D4ED8"/></a:hlink>
      <a:folHlink><a:srgbClr val="6D28D9"/></a:folHlink>
    </a:clrScheme>
  </a:themeElements>
</a:theme>`
  );
  zip.file(
    'ppt/slideMasters/slideMaster1.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree></p:spTree></p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
</p:sldMaster>`
  );
  zip.file(
    'ppt/slideMasters/_rels/slideMaster1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`
  );
  zip.file(
    'ppt/slideLayouts/slideLayout1.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:sp>
        <p:nvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="457200" y="365760"/><a:ext cx="8229600" cy="914400"/></a:xfrm></p:spPr>
        <p:txBody><a:p><a:r><a:rPr sz="3200" b="1"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr><a:t>Layout title</a:t></a:r></a:p></p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
</p:sldLayout>`
  );
  zip.file(
    'ppt/slideLayouts/_rels/slideLayout1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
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
        <p:nvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>
        <p:spPr/>
        <p:txBody><a:p><a:endParaRPr/></a:p></p:txBody>
      </p:sp>
      <p:sp>
        <p:spPr><a:xfrm><a:off x="457200" y="1600200"/><a:ext cx="5486400" cy="1371600"/></a:xfrm><a:solidFill><a:schemeClr val="accent1"><a:lumMod val="100000"/></a:schemeClr></a:solidFill></p:spPr>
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
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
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
      ['Обединено', '', ''],
      ['', 'долу', ''],
    ]);
    sheet['!merges'] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 2 } },
      { s: { r: 3, c: 0 }, e: { r: 4, c: 0 } },
    ];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Продажби');
    const xlsx = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
    const pdf = await excelBufferToPdf(xlsx, { fontBytes, boldFontBytes, orientation: 'landscape' });
    const text = await pdfText(pdf);
    console.log('Excel to PDF text:\n' + text);
    expect(text).toContain('Отчет 2026');
    expect(text).toContain('Ябълки');
    expect(text).toContain('12');
    expect(text).toContain('2026-03-04');
    expect(text).toContain('Продажби');
    expect(text).toContain('Обединено');
    expect(text).toContain('долу');
  }, 20000);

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
    expect(rows.flat()).toContain(3.4);
    expect(flat).toContain('Хляб');
  });

  it('turns a pptx with title, text, image and background into a one-page PDF', async () => {
    const pptx = await makePptx();
    const pdf = await pptxBufferToPdf(pptx, { regular: fontBytes, bold: boldFontBytes });
    const doc = await PDFDocument.load(pdf);
    const text = await pdfText(pdf);
    console.log('PowerPoint to PDF pages:', doc.getPageCount());
    console.log('PowerPoint to PDF text:\n' + text);
    expect(doc.getPageCount()).toBe(1);
    expect(text.split('Layout title').length - 1).toBe(1);
    expect(text.split('Keep the text on the slide').length - 1).toBe(1);
  });

  it('keeps python-pptx title placeholders and slide-3 text boxes', async () => {
    const pptx = fs.readFileSync(path.join(process.cwd(), 'tests/fixtures/qa-presentation.pptx'));
    const pdf = await pptxBufferToPdf(pptx, { regular: fontBytes, bold: boldFontBytes });
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.js');
    const doc = await pdfjs.getDocument({ data: new Uint8Array(pdf), useSystemFonts: true }).promise;
    expect(doc.numPages).toBe(3);
    const pages: { str: string; x: number; y: number; h: number }[][] = [];
    for (let i = 1; i <= doc.numPages; i += 1) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      pages.push(content.items.flatMap((item) => ('str' in item && item.str.trim() ? [{ str: item.str, x: item.transform[4], y: item.transform[5], h: item.height }] : [])));
    }
    await doc.destroy();
    console.log('QA PowerPoint pages:', JSON.stringify(pages));
    const slide1 = pages[0].map((item) => item.str).join(' ');
    const slide2 = pages[1].map((item) => item.str).join(' ');
    const slide3 = pages[2].map((item) => item.str).join(' ');
    expect(slide1).toContain('Годишен отчет 2026');
    expect(slide1).toContain('DimoFF Solution');
    expect(slide2).toContain('Ключови резултати');
    expect(slide2).toContain('Приходи: 120 000 лв.');
    expect(slide2).toContain('Нови клиенти: 45');
    expect(slide2).toContain('Revenue grew 18% year over year');
    expect(slide3).toContain('Следващи стъпки');
    const next = pages[2].find((item) => item.str.includes('Следващи'));
    expect(next?.h).toBeGreaterThan(30);
    const title = pages[0].find((item) => item.str.includes('Годишен отчет'));
    const subtitle = pages[0].find((item) => item.str.includes('DimoFF Solution'));
    const body = pages[1].find((item) => item.str.includes('Приходи'));
    expect(title?.h).toBeGreaterThan(28);
    expect(subtitle && title && subtitle.y < title.y).toBe(true);
    expect(body?.x).toBeLessThan(120);
    expect(body?.h).toBeGreaterThan(20);
  }, 20000);

  it('rebuilds the LibreOffice invoice PDF into aligned numeric columns', async () => {
    const pdf = fs.readFileSync(path.join(process.cwd(), 'tests/fixtures/qa-invoice.pdf'));
    const xlsx = await pdfBufferToXlsx(pdf);
    const workbook = XLSX.read(xlsx, { type: 'array' });
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 1, raw: true }) as (string | number)[][];
    console.log('QA invoice cells:', JSON.stringify(rows));
    const header = rows.find((row) => row.includes('Продукт'));
    expect(header?.[0]).toBe('Продукт');
    expect(String(header?.[1] || '')).toMatch(/^Количе/);
    expect(header?.[2]).toBe('Ед. цена');
    expect(header?.[3]).toBe('Дата');
    const apples = rows.find((row) => row[0] === 'Ябълки');
    expect(apples?.[1]).toBe(12);
    expect(apples?.[2]).toBe(3.4);
    expect(apples?.[3]).toBe('2026-03-04');
    const total = rows.find((row) => row[0] === 'Обща сума');
    expect(total?.[2]).toBe(75.4);
    expect(rows.some((row) => row.some((cell) => String(cell).includes('ФАКТУРА') && String(cell).includes('0042')))).toBe(true);
  }, 20000);

  it('keeps every Excel cell value, including wrapped text and wide tables', async () => {
    const rows = Array.from({ length: 40 }, (_, i) => [`Клиент ${i + 1} ЕООД`, `2026-03-${String((i % 28) + 1).padStart(2, '0')}`, 3078.35 + i]);
    const sheet = XLSX.utils.aoa_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Rows');
    const wide = XLSX.utils.aoa_to_sheet([Array.from({ length: 30 }, (_, i) => `C${i + 1}`), Array.from({ length: 30 }, (_, i) => `R${i + 1}`)]);
    XLSX.utils.book_append_sheet(workbook, wide, 'Wide');
    const long = 'WRAPSTART ' + 'дума '.repeat(400) + ' WRAPEND';
    const wrapped = XLSX.utils.aoa_to_sheet([[long]]);
    wrapped['!cols'] = [{ wch: 60 }];
    XLSX.utils.book_append_sheet(workbook, wrapped, 'Wrap');
    const xlsx = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
    const pdf = await excelBufferToPdf(xlsx, { fontBytes, boldFontBytes, orientation: 'landscape' });
    const text = await pdfText(pdf);
    console.log('Excel wrap sample:', text.slice(0, 240));
    expect(text).toContain('Клиент 1 ЕООД');
    expect(text).toContain('2026-03-01');
    expect(text).toContain('3078.35');
    expect(text).toContain('C30');
    expect(text).toContain('R30');
    expect(text).toContain('WRAPSTART');
    expect(text).toContain('WRAPEND');
    expect(text).not.toContain('…');
  }, 30000);

  it('rejects empty and damaged Excel input', async () => {
    await expect(excelBufferToPdf(new Uint8Array(), { fontBytes })).rejects.toThrow('EMPTY_FILE');
    await expect(excelBufferToPdf(new Uint8Array([1, 2, 3, 4, 5, 9, 8, 7]), { fontBytes })).rejects.toThrow('DAMAGED_EXCEL');
  });

  it('rejects a scan with no text layer', async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([200, 200]);
    const png = await doc.embedPng(PNG);
    page.drawImage(png, { x: 20, y: 20, width: 80, height: 80 });
    const bytes = await doc.save();
    await expect(pdfBufferToXlsx(bytes)).rejects.toThrow('SCAN_NO_TEXT');
  });

  it('keeps one column grid across pages when sheets are merged', async () => {
    const doc = await PDFDocument.create();
    doc.registerFontkit(fontkit);
    const font = await doc.embedFont(fontBytes, { subset: true });
    for (const label of ['Alpha', 'Beta']) {
      const page = doc.addPage([400, 300]);
      page.drawText('Name', { x: 40, y: 240, size: 12, font });
      page.drawText('Qty', { x: 180, y: 240, size: 12, font });
      page.drawText(label, { x: 40, y: 210, size: 12, font });
      page.drawText('7', { x: 180, y: 210, size: 12, font });
    }
    const xlsx = await pdfBufferToXlsx(await doc.save(), { mergeSheets: true });
    const workbook = XLSX.read(xlsx, { type: 'array' });
    const grid = XLSX.utils.sheet_to_json(workbook.Sheets.Pages, { header: 1, raw: true }) as (string | number)[][];
    console.log('Merged page columns:', JSON.stringify(grid));
    const beta = grid.find((row) => row[0] === 'Beta');
    expect(beta?.[1]).toBe(7);
  });

  it('draws a PowerPoint table, bullets and a rounded rectangle', async () => {
    const zip = new JSZip();
    zip.file('[Content_Types].xml', `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/></Types>`);
    zip.file('_rels/.rels', `<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>`);
    zip.file('ppt/presentation.xml', `<?xml version="1.0"?><p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst><p:sldSz cx="9144000" cy="6858000"/></p:presentation>`);
    zip.file('ppt/_rels/presentation.xml.rels', `<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/></Relationships>`);
    zip.file('ppt/slides/slide1.xml', `<?xml version="1.0"?><p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree>
      <p:sp><p:spPr><a:xfrm><a:off x="400000" y="300000"/><a:ext cx="3000000" cy="900000"/></a:xfrm><a:prstGeom prst="roundRect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="0F766E"/></a:solidFill></p:spPr><p:txBody><a:p><a:pPr lvl="1"><a:buChar char="•"/></a:pPr><a:r><a:rPr sz="1800"/><a:t>Bullet item</a:t></a:r></a:p></p:txBody></p:sp>
      <p:graphicFrame><p:xfrm><a:off x="400000" y="1600000"/><a:ext cx="5000000" cy="1600000"/></p:xfrm><a:graphic><a:graphicData><a:tbl><a:tblGrid><a:gridCol w="2500000"/><a:gridCol w="2500000"/></a:tblGrid><a:tr h="800000"><a:tc><a:txBody><a:p><a:r><a:t>Cell A</a:t></a:r></a:p></a:txBody></a:tc><a:tc><a:txBody><a:p><a:r><a:t>Cell B</a:t></a:r></a:p></a:txBody></a:tc></a:tr></a:tbl></a:graphicData></a:graphic></p:graphicFrame>
    </p:spTree></p:cSld></p:sld>`);
    const pdf = await pptxBufferToPdf(await zip.generateAsync({ type: 'uint8array' }), { regular: fontBytes, bold: boldFontBytes });
    const text = await pdfText(pdf);
    console.log('PowerPoint table text:', text);
    expect(text).toContain('Cell A');
    expect(text).toContain('Cell B');
    expect(text).toContain('Bullet item');
    expect(text).not.toContain('txBody');
  });

  it('draws master body bullets on a python-pptx title and content slide', async () => {
    const pptx = fs.readFileSync(path.join(process.cwd(), 'tests/fixtures/qa-presentation.pptx'));
    const pdf = await pptxBufferToPdf(pptx, { regular: fontBytes, bold: boldFontBytes });
    const text = await pdfText(pdf);
    expect(text).toContain('• Приходи: 120 000 лв.');
    expect(text).toContain('• Нови клиенти: 45');
    expect(text).toContain('• Revenue grew 18% year over year');
  });

  it('keeps a split period with its word and separates right-aligned numbers', async () => {
    const header = pagesToWorkbook([[
      { str: 'Code', x: 40, y: 700, width: 28, height: 10 },
      { str: 'Product', x: 120, y: 700, width: 42, height: 10 },
      { str: 'Qty', x: 250, y: 700, width: 20, height: 10 },
      { str: 'Price', x: 320, y: 700, width: 28, height: 10 },
      { str: 'Ед', x: 40, y: 680, width: 14, height: 10 },
      { str: '.', x: 54.2, y: 680, width: 3, height: 10 },
      { str: 'цена', x: 60.5, y: 680, width: 24, height: 10 },
    ]], false);
    const headerRow = XLSX.utils.sheet_to_json(header.Sheets['Page 1'], { header: 1, raw: true }) as (string | number)[][];
    expect(headerRow.some((row) => row.includes('Ед. цена'))).toBe(true);

    const page = (qtyX: number, price: string) => ([
      { str: 'Code', x: 40, y: 700, width: 28, height: 10 },
      { str: 'Product', x: 120, y: 700, width: 42, height: 10 },
      { str: 'Qty', x: 250, y: 700, width: 20, height: 10 },
      { str: 'Price', x: 330, y: 700, width: 28, height: 10 },
      { str: 'A1', x: 40, y: 680, width: 14, height: 10 },
      { str: 'Bolt', x: 120, y: 680, width: 24, height: 10 },
      { str: '1', x: qtyX, y: 680, width: 6, height: 10 },
      { str: price, x: 330, y: 680, width: 24, height: 10 },
    ]);
    const book = pagesToWorkbook([page(264, '1.25'), page(258, '12.50')], true);
    const rows = XLSX.utils.sheet_to_json(book.Sheets.Pages, { header: 1, raw: true }) as (string | number)[][];
    console.log('Right aligned rows:', JSON.stringify(rows));
    const first = rows.find((row) => row[0] === 'A1' && row[3] === 1.25);
    expect(first?.[2]).toBe(1);
    expect(typeof first?.[3]).toBe('number');
    const second = rows.find((row) => row[3] === 12.5);
    expect(second?.[2]).toBe(1);
  });

  it('rebuilds the real LibreOffice invoice and three-page table exactly', async () => {
    const decode = (name: string) => Buffer.from(fs.readFileSync(path.join(process.cwd(), 'tests/fixtures/qa-real', name), 'utf8'), 'base64');
    const invoice = XLSX.read(await pdfBufferToXlsx(decode('invoice.pdf.b64')), { type: 'array' });
    const page1 = XLSX.utils.sheet_to_json(invoice.Sheets['Page 1'], { header: 1, raw: true }) as (string | number)[][];
    const page2 = XLSX.utils.sheet_to_json(invoice.Sheets['Page 2'], { header: 1, raw: true }) as (string | number)[][];
    console.log('Real invoice:', JSON.stringify(page1), JSON.stringify(page2));
    expect(page1[0][0]).toBe('ФАКТУРА № 0042');
    expect(page1[0].slice(1).every((cell) => cell === '' || cell == null)).toBe(true);
    expect(page1[1]).toEqual(['Продукт', 'Количество', 'Ед. цена', 'Дата']);
    expect(page1[2]).toEqual(['Ябълки', 12, 3.4, '2026-03-04']);
    expect(page1[3]).toEqual(['Хляб', 4, 1.2, '2026-03-05']);
    expect(page1[4]).toEqual(['Сирене', 2, 14.9, '2026-03-06']);
    const totalRow = page1.find((row) => row.includes(75.4));
    expect(totalRow?.[2]).toBe(75.4);
    expect(page1.some((row) => row[0] === 'Обща сума')).toBe(true);
    expect(page2[0]).toEqual(['Total', 100]);

    const tableBytes = decode('table3.pdf.b64');
    const table = XLSX.read(await pdfBufferToXlsx(tableBytes), { type: 'array' });
    expect(table.SheetNames).toEqual(['Page 1', 'Page 2', 'Page 3']);
    for (const name of table.SheetNames) {
      const rows = XLSX.utils.sheet_to_json(table.Sheets[name], { header: 1, raw: true }) as (string | number)[][];
      expect(rows.every((row) => row.length === 4)).toBe(true);
      const data = name === 'Page 1' ? rows.slice(1) : rows;
      for (const row of data) {
        expect(typeof row[2]).toBe('number');
        expect(typeof row[3]).toBe('number');
      }
    }
    const first = XLSX.utils.sheet_to_json(table.Sheets['Page 1'], { header: 1, raw: true }) as (string | number)[][];
    expect(first[0]).toEqual(['Code', 'Product', 'Qty', 'Price']);
    expect(first[1]).toEqual(['C001', 'Product 1', 1, 1.25]);
    const merged = XLSX.read(await pdfBufferToXlsx(tableBytes, { mergeSheets: true }), { type: 'array' });
    const all = XLSX.utils.sheet_to_json(merged.Sheets.Pages, { header: 1, raw: true }) as (string | number)[][];
    expect(all.every((row) => row.length === 4)).toBe(true);
    expect(all.filter((row) => row[0] !== 'Code')).toHaveLength(120);
    expect(all.find((row) => row[0] === 'C001')).toEqual(['C001', 'Product 1', 1, 1.25]);
    expect(all.find((row) => row[0] === 'C120')?.[2]).toBe(120);
  }, 30000);
});
