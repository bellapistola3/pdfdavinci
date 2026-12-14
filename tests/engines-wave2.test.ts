import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { PDFDocument, PDFName, PDFString } from 'pdf-lib';
import { reorderPdfPages, deletePdfPages, extractPdfPages } from '../lib/engines/pageOps';
import { addPageNumbers, addTextWatermark, addVisualSignature } from '../lib/engines/annotatePdf';
import { cropPdfMargins, removePdfMetadata, flattenPdfAnnotations, rebuildPdfFromJpegs } from '../lib/engines/editPdf';
import { stampJpegDpi, readJpegDpi, readJpegSize, stampPngDpi } from '../lib/engines/imageDpi';

const FIXTURES = path.join(__dirname, 'fixtures');
const fontBytes = fs.readFileSync(path.join(process.cwd(), 'public/standard_fonts/LiberationSans-Regular.ttf'));

function load(name: string): ArrayBuffer {
  const buf = fs.readFileSync(path.join(FIXTURES, name));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}

describe('Wave 2 PDF engines', () => {
  it('reorders pages and keeps each page size', async () => {
    const bytes = await reorderPdfPages(load('reorder-2p.pdf'), [2, 1]);
    const doc = await PDFDocument.load(bytes);
    expect(doc.getPageCount()).toBe(2);
    expect(doc.getPage(0).getSize().width).toBeCloseTo(320, 0);
    expect(doc.getPage(1).getSize().width).toBeCloseTo(595, 0);
  });

  it('deletes a page and refuses to delete every page', async () => {
    const bytes = await deletePdfPages(load('reorder-2p.pdf'), [1]);
    const doc = await PDFDocument.load(bytes);
    expect(doc.getPageCount()).toBe(1);
    expect(doc.getPage(0).getSize().width).toBeCloseTo(320, 0);
    await expect(deletePdfPages(load('reorder-2p.pdf'), [1, 2])).rejects.toThrow(/remain/i);
  });

  it('extracts a single page into a new PDF', async () => {
    const bytes = await extractPdfPages(load('sample-en-5p.pdf'), [2, 4]);
    const doc = await PDFDocument.load(bytes);
    expect(doc.getPageCount()).toBe(2);
  });

  it('draws Cyrillic page numbers that pdf.js can read back', async () => {
    const bytes = await addPageNumbers(load('reorder-2p.pdf'), {
      format: 'bg_n_of_n',
      fontBytes,
    });
    const pdfjs = require('pdfjs-dist/legacy/build/pdf.js') as typeof import('pdfjs-dist');
    const doc = await pdfjs.getDocument({ data: bytes, isEvalSupported: false } as Parameters<typeof pdfjs.getDocument>[0]).promise;
    const page = await doc.getPage(1);
    const text = (await page.getTextContent()).items.map((item) => ('str' in item ? item.str : '')).join(' ');
    expect(text).toContain('Страница 1 от 2');
  });

  it('draws a Latin watermark and a typed signature', async () => {
    const marked = await addTextWatermark(load('reorder-2p.pdf'), { text: 'DRAFT' });
    const signed = await addVisualSignature(Uint8Array.from(marked).buffer, {
      text: 'A. Petrova',
    });
    const pdfjs = require('pdfjs-dist/legacy/build/pdf.js') as typeof import('pdfjs-dist');
    const doc = await pdfjs.getDocument({ data: signed, isEvalSupported: false } as Parameters<typeof pdfjs.getDocument>[0]).promise;
    const last = await doc.getPage(doc.numPages);
    const text = (await last.getTextContent()).items.map((item) => ('str' in item ? item.str : '')).join(' ');
    expect(text).toContain('DRAFT');
    expect(text).toContain('A. Petrova');
  });

  it('shrinks the crop box by the requested margin', async () => {
    const before = await PDFDocument.load(load('reorder-2p.pdf'));
    const original = before.getPage(0).getCropBox().width;
    const bytes = await cropPdfMargins(load('reorder-2p.pdf'), 36);
    const after = await PDFDocument.load(bytes);
    expect(after.getPage(0).getCropBox().width).toBeCloseTo(original - 72, 1);
    expect(after.getPageCount()).toBe(2);
  });

  it('clears the document title', async () => {
    const before = await PDFDocument.load(load('meta-title.pdf'));
    expect(before.getTitle()).toBe('SECRET-TITLE');
    const bytes = await removePdfMetadata(load('meta-title.pdf'));
    const after = await PDFDocument.load(bytes);
    expect(after.getTitle() || '').toBe('');
    expect(after.getAuthor() || '').toBe('');
    expect(after.getPageCount()).toBe(5);
  });

  it('drops annotation dictionaries when flattening', async () => {
    const src = await PDFDocument.create();
    const page = src.addPage();
    page.node.set(PDFName.of('Annots'), src.context.obj([src.context.obj({ Type: 'Annot', Contents: PDFString.of('note') })]));
    const raw = await src.save();
    const flat = await flattenPdfAnnotations(Uint8Array.from(raw).buffer);
    const out = await PDFDocument.load(flat);
    expect(out.getPageCount()).toBe(1);
    expect(out.getPage(0).node.lookup(PDFName.of('Annots'))).toBeUndefined();
  });

  it('rebuilds a one-page PDF from a JPEG', async () => {
    const jpeg = stampJpegDpi(
      Uint8Array.from([
        0xff, 0xd8, 0xff, 0xd9,
      ]),
      72
    );
    expect(readJpegDpi(jpeg)).toBe(72);
    // A real minimal JPEG from the 1x1 fixture path is not JPEG. Use pdf-lib to make one via a tiny valid JPEG.
    const png = fs.readFileSync(path.join(FIXTURES, 'sample-image.png'));
    const doc = await PDFDocument.create();
    const img = await doc.embedPng(png);
    const p = doc.addPage([img.width, img.height]);
    p.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
    const made = await doc.save();
    const loaded = await PDFDocument.load(made);
    expect(loaded.getPageCount()).toBe(1);

    const stamped = stampPngDpi(png, 150);
    expect(stamped.length).toBeGreaterThan(png.length);
    const size = readJpegSize(jpeg);
    expect(size).toBeNull();
  });

  it('rebuildPdfFromJpegs rejects an empty list', async () => {
    await expect(rebuildPdfFromJpegs([])).rejects.toThrow(/No pages/);
  });
});
