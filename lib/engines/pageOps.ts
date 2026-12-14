import { PDFDocument } from 'pdf-lib';
import { detectFileMagicBytes } from './validators';

async function loadPdf(buffer: ArrayBuffer): Promise<PDFDocument> {
  if (detectFileMagicBytes(buffer) !== 'pdf') {
    throw new Error('The selected file is not a valid PDF document.');
  }
  try {
    return await PDFDocument.load(buffer);
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    if (msg.includes('encrypt')) {
      throw new Error('This PDF is password-protected. Unlock it first, then try again.');
    }
    throw new Error('Could not read this PDF. It may be damaged.');
  }
}

export async function getPdfPageCount(buffer: ArrayBuffer): Promise<number> {
  const doc = await loadPdf(buffer);
  return doc.getPageCount();
}

/**
 * Builds a new PDF whose pages follow `order` (1-based source page numbers).
 * Order may repeat a page. At least one page is required.
 */
export async function reorderPdfPages(buffer: ArrayBuffer, order: number[]): Promise<Uint8Array> {
  const src = await loadPdf(buffer);
  const total = src.getPageCount();
  if (order.length === 0) {
    throw new Error('Choose at least one page.');
  }
  for (const n of order) {
    if (!Number.isInteger(n) || n < 1 || n > total) {
      throw new Error(`Page ${n} is outside 1–${total}.`);
    }
  }
  const out = await PDFDocument.create();
  const copied = await out.copyPages(
    src,
    order.map((n) => n - 1)
  );
  copied.forEach((page) => out.addPage(page));
  return out.save({ useObjectStreams: true });
}

export async function deletePdfPages(buffer: ArrayBuffer, pagesToDelete: number[]): Promise<Uint8Array> {
  const src = await loadPdf(buffer);
  const total = src.getPageCount();
  const drop = new Set(pagesToDelete);
  if (drop.size === 0) {
    throw new Error('Select at least one page to delete.');
  }
  const keep: number[] = [];
  for (let i = 1; i <= total; i++) {
    if (!drop.has(i)) keep.push(i);
  }
  if (keep.length === 0) {
    throw new Error('At least one page must remain in the file.');
  }
  return reorderPdfPages(buffer, keep);
}

export async function extractPdfPages(buffer: ArrayBuffer, pages: number[]): Promise<Uint8Array> {
  if (pages.length === 0) {
    throw new Error('Enter at least one page to extract.');
  }
  return reorderPdfPages(buffer, pages);
}
