import { PDFDocument, degrees } from 'pdf-lib';
import { detectFileMagicBytes } from './validators';

export type RotationAngle = 0 | 90 | 180 | 270;

export async function rotatePdfBuffer(
  buffer: ArrayBuffer,
  perPageRotations: Record<number, RotationAngle> | RotationAngle
): Promise<Uint8Array> {
  if (detectFileMagicBytes(buffer) !== 'pdf') {
    throw new Error('The selected file is not a valid PDF document.');
  }

  const doc = await PDFDocument.load(buffer);
  const pages = doc.getPages();

  pages.forEach((page, idx) => {
    const current = page.getRotation().angle;
    const addAngle =
      typeof perPageRotations === 'number'
        ? perPageRotations
        : perPageRotations[idx + 1] ?? 0;
    if (addAngle !== 0) {
      page.setRotation(degrees((current + addAngle) % 360));
    }
  });

  return doc.save({ useObjectStreams: true });
}
