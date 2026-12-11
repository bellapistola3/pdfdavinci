import { PDFDocument } from 'pdf-lib';
import { detectFileMagicBytes } from './validators';

export type PageSizeOption = 'a4' | 'letter' | 'fit';
export type OrientationOption = 'portrait' | 'landscape' | 'auto';

export async function imagesToPdfBuffers(
  images: Array<{ buffer: ArrayBuffer; name: string }>,
  options: {
    pageSize?: PageSizeOption;
    orientation?: OrientationOption;
    marginPt?: number;
  } = {}
): Promise<Uint8Array> {
  if (images.length === 0) {
    throw new Error('Please select at least one JPG or PNG image.');
  }

  const doc = await PDFDocument.create();
  const pageSize = options.pageSize || 'a4';
  const orientation = options.orientation || 'auto';
  const margin = options.marginPt ?? 24;

  for (const item of images) {
    const kind = detectFileMagicBytes(item.buffer);
    let embedded;
    if (kind === 'jpeg') {
      embedded = await doc.embedJpg(item.buffer);
    } else if (kind === 'png') {
      embedded = await doc.embedPng(item.buffer);
    } else {
      throw new Error(`Unsupported image format for "${item.name}". Please use JPG or PNG.`);
    }

    const imgW = embedded.width;
    const imgH = embedded.height;

    let targetW: number;
    let targetH: number;

    if (pageSize === 'fit') {
      targetW = imgW + margin * 2;
      targetH = imgH + margin * 2;
    } else {
      const baseW = pageSize === 'letter' ? 612 : 595.28;
      const baseH = pageSize === 'letter' ? 792 : 841.89;
      const useLandscape =
        orientation === 'landscape' || (orientation === 'auto' && imgW > imgH);
      targetW = useLandscape ? baseH : baseW;
      targetH = useLandscape ? baseW : baseH;
    }

    const page = doc.addPage([targetW, targetH]);
    const maxW = Math.max(10, targetW - margin * 2);
    const maxH = Math.max(10, targetH - margin * 2);
    const scale = Math.min(maxW / imgW, maxH / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;

    page.drawImage(embedded, {
      x: (targetW - drawW) / 2,
      y: (targetH - drawH) / 2,
      width: drawW,
      height: drawH,
    });
  }

  return doc.save({ useObjectStreams: true });
}
