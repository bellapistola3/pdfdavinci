import { PDFDocument, PDFName } from 'pdf-lib';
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

/** Trims the same margin, in PDF points, from every edge of every page. */
export async function cropPdfMargins(buffer: ArrayBuffer, marginPt: number): Promise<Uint8Array> {
  if (!Number.isFinite(marginPt) || marginPt <= 0) {
    throw new Error('Enter a margin greater than zero.');
  }
  const doc = await loadPdf(buffer);
  for (const page of doc.getPages()) {
    const box = page.getCropBox();
    if (box.width - marginPt * 2 < 72 || box.height - marginPt * 2 < 72) {
      throw new Error('That margin is too large for a page in this file.');
    }
    page.setCropBox(box.x + marginPt, box.y + marginPt, box.width - marginPt * 2, box.height - marginPt * 2);
  }
  return doc.save({ useObjectStreams: true });
}

/** Clears document info and drops an XMP metadata stream when one is present. */
export async function removePdfMetadata(buffer: ArrayBuffer): Promise<Uint8Array> {
  const doc = await loadPdf(buffer);
  doc.setTitle('');
  doc.setAuthor('');
  doc.setSubject('');
  doc.setKeywords([]);
  doc.setProducer('');
  doc.setCreator('');
  doc.catalog.delete(PDFName.of('Metadata'));
  return doc.save({ useObjectStreams: true });
}

/**
 * Copies pages into a new PDF and drops annotation dictionaries and the
 * AcroForm entry. Page content streams stay in place, so text remains
 * selectable. Widgets that existed only as annotations may disappear.
 */
export async function flattenPdfAnnotations(buffer: ArrayBuffer): Promise<Uint8Array> {
  const src = await loadPdf(buffer);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, src.getPageIndices());
  copied.forEach((page) => {
    page.node.delete(PDFName.of('Annots'));
    out.addPage(page);
  });
  out.catalog.delete(PDFName.of('AcroForm'));
  return out.save({ useObjectStreams: true });
}

export async function rebuildPdfFromJpegs(
  pages: Array<{ bytes: Uint8Array; widthPt: number; heightPt: number }>
): Promise<Uint8Array> {
  if (pages.length === 0) throw new Error('No pages to write.');
  const out = await PDFDocument.create();
  for (const pageImage of pages) {
    const jpg = await out.embedJpg(pageImage.bytes);
    const page = out.addPage([pageImage.widthPt, pageImage.heightPt]);
    page.drawImage(jpg, {
      x: 0,
      y: 0,
      width: pageImage.widthPt,
      height: pageImage.heightPt,
    });
  }
  return out.save({ useObjectStreams: true });
}
