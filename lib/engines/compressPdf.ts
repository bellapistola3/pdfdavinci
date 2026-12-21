import { PDFDocument } from 'pdf-lib';
import { detectFileMagicBytes } from './validators';

export type CompressionLevel = 'light' | 'recommended' | 'maximum' | 'strong';

export interface CompressResult {
  bytes: Uint8Array;
  originalSize: number;
  compressedSize: number;
  savedPercentage: number;
  alreadyOptimized: boolean;
}

/**
 * Compresses a PDF structurally (light) or via rendered JPEG page re-encoding (recommended/strong).
 * Never returns a file larger than the original.
 */
export async function compressPdfBuffer(
  buffer: ArrayBuffer,
  level: CompressionLevel = 'recommended',
  rasterizedJpegs?: Array<{ bytes: Uint8Array; widthPt: number; heightPt: number }>
): Promise<CompressResult> {
  if (detectFileMagicBytes(buffer) !== 'pdf') {
    throw new Error('The selected file is not a valid PDF document.');
  }

  const originalSize = buffer.byteLength;
  let candidateBytes: Uint8Array;

  if (level === 'light' || !rasterizedJpegs || rasterizedJpegs.length === 0) {
    const doc = await PDFDocument.load(buffer);
    doc.setTitle('');
    doc.setAuthor('');
    doc.setSubject('');
    doc.setKeywords([]);
    doc.setProducer('');
    doc.setCreator('');
    candidateBytes = await doc.save({ useObjectStreams: true });
  } else {
    const out = await PDFDocument.create();
    for (const pageImg of rasterizedJpegs) {
      const jpg = await out.embedJpg(pageImg.bytes);
      const page = out.addPage([pageImg.widthPt, pageImg.heightPt]);
      page.drawImage(jpg, {
        x: 0,
        y: 0,
        width: pageImg.widthPt,
        height: pageImg.heightPt,
      });
    }
    candidateBytes = await out.save({ useObjectStreams: true });
  }

  if (candidateBytes.byteLength >= originalSize) {
    return {
      bytes: new Uint8Array(buffer),
      originalSize,
      compressedSize: originalSize,
      savedPercentage: 0,
      alreadyOptimized: true,
    };
  }

  const savedPercentage = Math.round(
    ((originalSize - candidateBytes.byteLength) / originalSize) * 100
  );

  return {
    bytes: candidateBytes,
    originalSize,
    compressedSize: candidateBytes.byteLength,
    savedPercentage,
    alreadyOptimized: false,
  };
}
