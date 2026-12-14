import { PDFDocument } from 'pdf-lib';
import { detectFileMagicBytes } from './validators';

export async function mergePdfBuffers(buffers: ArrayBuffer[]): Promise<Uint8Array> {
  if (buffers.length < 2) {
    throw new Error('Please select at least 2 PDF files to merge.');
  }

  const merged = await PDFDocument.create();

  for (let i = 0; i < buffers.length; i++) {
    const buf = buffers[i];
    if (detectFileMagicBytes(buf) !== 'pdf') {
      throw new Error(`File #${i + 1} is not a valid PDF document.`);
    }
    const src = await PDFDocument.load(buf);
    const indices = src.getPageIndices();
    const copied = await merged.copyPages(src, indices);
    copied.forEach((p) => merged.addPage(p));
  }

  return merged.save({ useObjectStreams: true });
}
