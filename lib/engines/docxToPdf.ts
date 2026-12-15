import mammoth from 'mammoth';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

function wrapLine(text: string, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max) {
      if (current) lines.push(current);
      current = word.length > max ? word.slice(0, max) : word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [' '];
}

/** Reads a .docx in the browser and writes a PDF that still contains the text. */
export async function docxArrayBufferToPdf(buffer: ArrayBuffer): Promise<Uint8Array> {
  const extracted = await mammoth.extractRawText({ arrayBuffer: buffer });
  const text = (extracted.value || '').replace(/\u0000/g, '').trim();
  if (!text) throw new Error('This document has no text to place on a page.');

  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const size = 12;
  const leading = 16;
  let page = doc.addPage([595.28, 841.89]);
  let y = 800;

  const paragraphs = text.split(/\n+/);
  for (const paragraph of paragraphs) {
    const lines = wrapLine(paragraph, 85);
    for (const line of lines) {
      if (y < 48) {
        page = doc.addPage([595.28, 841.89]);
        y = 800;
      }
      const safe = line.replace(/[^\x20-\x7E]/g, '?');
      page.drawText(safe, { x: 48, y, size, font, color: rgb(0.1, 0.12, 0.16) });
      y -= leading;
    }
    y -= 6;
  }

  return doc.save({ useObjectStreams: true });
}
