import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';
import { PDFDocument } from 'pdf-lib';
import { detectFileMagicBytes, parsePageRanges } from '../lib/engines/validators';
import { reconstructTextLinesFromItems, formatExtractedDocumentText } from '../lib/engines/pdfToText';
import { createTrueDocxBlob } from '../lib/engines/pdfToDocx';
import { computeSafeDpiScale, MAX_CANVAS_PIXELS } from '../lib/engines/pdfToImages';
import { mergePdfBuffers } from '../lib/engines/mergePdf';
import { splitPdfBuffer } from '../lib/engines/splitPdf';
import { rotatePdfBuffer } from '../lib/engines/rotatePdf';
import { imagesToPdfBuffers } from '../lib/engines/imagesToPdf';
import { compressPdfBuffer } from '../lib/engines/compressPdf';
import { unlockPdfBuffer } from '../lib/engines/unlockPdf';

const FIXTURES = path.join(__dirname, 'fixtures');

function loadFixtureBuffer(name: string): ArrayBuffer {
  const buf = fs.readFileSync(path.join(FIXTURES, name));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}

describe('Phase 3 Wave 1 Engines (Real Fixtures)', () => {
  it('validates file magic bytes and rejects fake renamed .pdf', () => {
    expect(detectFileMagicBytes(loadFixtureBuffer('sample-en-5p.pdf'))).toBe('pdf');
    expect(detectFileMagicBytes(loadFixtureBuffer('sample-image.png'))).toBe('png');
    expect(detectFileMagicBytes(loadFixtureBuffer('fake-renamed.pdf'))).toBe('unknown');
  });

  it('parses page ranges accurately and rejects invalid ranges', () => {
    expect(parsePageRanges('1-3, 5', 5)).toEqual([1, 2, 3, 5]);
    expect(parsePageRanges('4-', 5)).toEqual([4, 5]);
    expect(() => parsePageRanges('99', 5)).toThrow();
    expect(() => parsePageRanges('4-2', 5)).toThrow();
  });

  it('computes exact 300 DPI A4 dimensions (2480x3508) and clamps A0 safely', () => {
    const a4 = computeSafeDpiScale(595.28, 841.89, 300);
    expect(a4.clamped).toBe(false);
    expect(a4.targetWidth).toBe(2480);
    expect(a4.targetHeight).toBe(3508);

    const a0 = computeSafeDpiScale(2383.94, 3370.39, 300);
    expect(a0.clamped).toBe(true);
    expect(a0.targetWidth * a0.targetHeight).toBeLessThanOrEqual(MAX_CANVAS_PIXELS + 5000);
  });

  it('fixes F6: removes spurious spaces before Cyrillic and Latin punctuation', () => {
    const items = [
      { str: 'Здравей', transform: [12, 0, 0, 12, 50, 700], width: 45 },
      { str: ',', transform: [12, 0, 0, 12, 100, 700], width: 4 },
      { str: 'свят', transform: [12, 0, 0, 12, 110, 700], width: 30 },
      { str: '!', transform: [12, 0, 0, 12, 145, 700], width: 4 },
    ];
    const text = reconstructTextLinesFromItems(items);
    expect(text).toBe('Здравей, свят!');
    const formatted = formatExtractedDocumentText([{ pageNumber: 1, textContent: text }], true);
    expect(formatted).toContain('--- Page 1 / 1 ---');
  });

  it('fixes F4 & F5: generates true OOXML .docx without watermark line', async () => {
    const blob = await createTrueDocxBlob([
      { pageNumber: 1, textContent: 'Contract Title\nЗдравей, свят! Това е истински DOCX.' },
    ]);
    const ab = await blob.arrayBuffer();
    const zip = await JSZip.loadAsync(ab);
    expect(zip.file('word/document.xml')).toBeTruthy();
    expect(zip.file('[Content_Types].xml')).toBeTruthy();
    const xml = await zip.file('word/document.xml')!.async('string');
    expect(xml).toContain('Здравей, свят!');
    expect(xml).not.toContain('Generated locally with PDFDaVinci.com');
  });

  it('merges multiple PDFs in order and preserves total page count', async () => {
    const mergedBytes = await mergePdfBuffers([
      loadFixtureBuffer('sample-en-5p.pdf'),
      loadFixtureBuffer('sample-mixed-3p.pdf'),
    ]);
    const loaded = await PDFDocument.load(mergedBytes);
    expect(loaded.getPageCount()).toBe(8);
  });

  it('splits PDF by ranges and all_pages into valid ZIP', async () => {
    const enBuf = loadFixtureBuffer('sample-en-5p.pdf');
    const resRanges = await splitPdfBuffer(enBuf, 'ranges', { rangeStr: '1-2, 5', baseName: 'test' });
    expect(resRanges.files.length).toBe(1);
    const extractedDoc = await PDFDocument.load(resRanges.files[0].bytes);
    expect(extractedDoc.getPageCount()).toBe(3);

    const resAll = await splitPdfBuffer(enBuf, 'all_pages', { baseName: 'test' });
    expect(resAll.files.length).toBe(5);
    const zip = await JSZip.loadAsync(await resAll.zipBlob.arrayBuffer());
    expect(Object.keys(zip.files).length).toBe(5);
  });

  it('rotates PDF pages accurately', async () => {
    const rotated = await rotatePdfBuffer(loadFixtureBuffer('sample-en-5p.pdf'), { 1: 90, 2: 180 });
    const loaded = await PDFDocument.load(rotated);
    expect(loaded.getPage(0).getRotation().angle).toBe(90);
    expect(loaded.getPage(1).getRotation().angle).toBe(180);
    expect(loaded.getPage(2).getRotation().angle).toBe(0);
  });

  it('converts PNG images to PDF cleanly', async () => {
    const pdfBytes = await imagesToPdfBuffers(
      [{ buffer: loadFixtureBuffer('sample-image.png'), name: 'sample-image.png' }],
      { pageSize: 'a4', orientation: 'portrait' }
    );
    const loaded = await PDFDocument.load(pdfBytes);
    expect(loaded.getPageCount()).toBe(1);
  });

  it('compresses PDF and never returns a larger file', async () => {
    const result = await compressPdfBuffer(loadFixtureBuffer('sample-en-5p.pdf'), 'light');
    expect(result.compressedSize).toBeLessThanOrEqual(result.originalSize);
  });

  it('unlocks unencrypted/restricted PDFs cleanly and rejects fake PDFs', async () => {
    const res = await unlockPdfBuffer(loadFixtureBuffer('sample-en-5p.pdf'));
    expect(res.wasEncrypted).toBe(false);
    const loaded = await PDFDocument.load(res.bytes);
    expect(loaded.getPageCount()).toBe(5);

    await expect(unlockPdfBuffer(loadFixtureBuffer('fake-renamed.pdf'))).rejects.toThrow();
  });
});
