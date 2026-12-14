import { PDFDocument, StandardFonts, degrees, rgb, type PDFFont } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { detectFileMagicBytes } from './validators';

export type PageNumberFormat = 'n' | 'page_n_of_n' | 'bg_n_of_n';
export type TextAnchor = 'bottom-left' | 'bottom-center' | 'bottom-right' | 'top-center';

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

async function embedFont(doc: PDFDocument, fontBytes?: Uint8Array): Promise<PDFFont> {
  if (fontBytes && fontBytes.byteLength > 0) {
    doc.registerFontkit(fontkit);
    return doc.embedFont(fontBytes, { subset: true });
  }
  return doc.embedFont(StandardFonts.Helvetica);
}

function formatPageNumber(format: PageNumberFormat, n: number, total: number, start: number): string {
  const shown = start + n - 1;
  if (format === 'page_n_of_n') return `Page ${shown} of ${start + total - 1}`;
  if (format === 'bg_n_of_n') return `Страница ${shown} от ${start + total - 1}`;
  return String(shown);
}

function xFor(anchor: TextAnchor, pageWidth: number, textWidth: number): number {
  if (anchor === 'bottom-left') return 36;
  if (anchor === 'bottom-right') return Math.max(36, pageWidth - textWidth - 36);
  return Math.max(36, (pageWidth - textWidth) / 2);
}

export async function addPageNumbers(
  buffer: ArrayBuffer,
  options: {
    format?: PageNumberFormat;
    start?: number;
    fontSize?: number;
    position?: TextAnchor;
    fontBytes?: Uint8Array;
  } = {}
): Promise<Uint8Array> {
  const doc = await loadPdf(buffer);
  const font = await embedFont(doc, options.fontBytes);
  const format = options.format || 'page_n_of_n';
  const start = options.start && options.start > 0 ? Math.floor(options.start) : 1;
  const fontSize = options.fontSize || 11;
  const position = options.position || 'bottom-center';
  const pages = doc.getPages();
  const total = pages.length;

  pages.forEach((page, index) => {
    const text = formatPageNumber(format, index + 1, total, start);
    const width = font.widthOfTextAtSize(text, fontSize);
    const { width: pageWidth, height: pageHeight } = page.getSize();
    const y = position === 'top-center' ? pageHeight - 36 : 28;
    page.drawText(text, {
      x: xFor(position, pageWidth, width),
      y,
      size: fontSize,
      font,
      color: rgb(0.12, 0.14, 0.2),
    });
  });

  return doc.save({ useObjectStreams: true });
}

export async function addTextWatermark(
  buffer: ArrayBuffer,
  options: { text: string; opacity?: number; fontSize?: number; fontBytes?: Uint8Array }
): Promise<Uint8Array> {
  const text = options.text.trim();
  if (!text) throw new Error('Enter the watermark text.');
  if (text.length > 80) throw new Error('Use a watermark of 80 characters or fewer.');

  const doc = await loadPdf(buffer);
  const font = await embedFont(doc, options.fontBytes);
  const fontSize = options.fontSize || 48;
  const opacity = Math.min(0.4, Math.max(0.08, options.opacity ?? 0.16));

  for (const page of doc.getPages()) {
    const width = font.widthOfTextAtSize(text, fontSize);
    const { width: pageWidth, height: pageHeight } = page.getSize();
    page.drawText(text, {
      x: pageWidth / 2 - width / 2,
      y: pageHeight / 2,
      size: fontSize,
      font,
      color: rgb(0.35, 0.4, 0.5),
      opacity,
      rotate: degrees(32),
    });
  }

  return doc.save({ useObjectStreams: true });
}

/**
 * Draws a typed name on one page. This is a visual mark only — not a
 * qualified electronic signature and not a cryptographic seal.
 */
export async function addVisualSignature(
  buffer: ArrayBuffer,
  options: {
    text: string;
    page?: number;
    position?: 'bottom-left' | 'bottom-center' | 'bottom-right';
    fontBytes?: Uint8Array;
  }
): Promise<Uint8Array> {
  const text = options.text.trim();
  if (!text) throw new Error('Enter the name to place on the page.');
  if (text.length > 80) throw new Error('Use a name of 80 characters or fewer.');

  const doc = await loadPdf(buffer);
  const font = await embedFont(doc, options.fontBytes);
  const pages = doc.getPages();
  const pageIndex = options.page ? options.page - 1 : pages.length - 1;
  if (pageIndex < 0 || pageIndex >= pages.length) {
    throw new Error(`Page ${options.page} is outside 1–${pages.length}.`);
  }
  const page = pages[pageIndex];
  const { width, height } = page.getSize();
  const size = 16;
  const textWidth = font.widthOfTextAtSize(text, size);
  const position = options.position || 'bottom-right';
  const x = xFor(position, width, Math.max(textWidth, 140));
  const y = Math.min(72, height / 4);

  page.drawLine({
    start: { x, y: y + size + 6 },
    end: { x: x + Math.max(textWidth, 140), y: y + size + 6 },
    thickness: 0.8,
    color: rgb(0.15, 0.17, 0.25),
  });
  page.drawText(text, {
    x,
    y,
    size,
    font,
    color: rgb(0.1, 0.12, 0.22),
  });

  return doc.save({ useObjectStreams: true });
}
