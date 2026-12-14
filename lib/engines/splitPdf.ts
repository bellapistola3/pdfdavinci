import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';
import { detectFileMagicBytes, parsePageRanges } from './validators';

export type SplitMode = 'ranges' | 'every_n' | 'all_pages';

export async function splitPdfBuffer(
  buffer: ArrayBuffer,
  mode: SplitMode,
  options: { rangeStr?: string; everyN?: number; baseName?: string } = {}
): Promise<{ files: Array<{ name: string; bytes: Uint8Array }>; zipBlob: Blob }> {
  if (detectFileMagicBytes(buffer) !== 'pdf') {
    throw new Error('The selected file is not a valid PDF document.');
  }

  const src = await PDFDocument.load(buffer);
  const totalPages = src.getPageCount();
  const base = (options.baseName || 'document').replace(/\.pdf$/i, '');
  const outputs: Array<{ name: string; bytes: Uint8Array }> = [];

  if (mode === 'all_pages') {
    for (let i = 0; i < totalPages; i++) {
      const out = await PDFDocument.create();
      const [page] = await out.copyPages(src, [i]);
      out.addPage(page);
      outputs.push({
        name: `${base}-page-${String(i + 1).padStart(3, '0')}.pdf`,
        bytes: await out.save({ useObjectStreams: true }),
      });
    }
  } else if (mode === 'every_n') {
    const step = Math.max(1, options.everyN || 1);
    let chunkIndex = 1;
    for (let i = 0; i < totalPages; i += step) {
      const out = await PDFDocument.create();
      const indices: number[] = [];
      for (let j = i; j < Math.min(i + step, totalPages); j++) {
        indices.push(j);
      }
      const copied = await out.copyPages(src, indices);
      copied.forEach((p) => out.addPage(p));
      outputs.push({
        name: `${base}-part-${String(chunkIndex).padStart(2, '0')}.pdf`,
        bytes: await out.save({ useObjectStreams: true }),
      });
      chunkIndex++;
    }
  } else {
    const pagesToExtract = parsePageRanges(options.rangeStr || '', totalPages);
    const out = await PDFDocument.create();
    const copied = await out.copyPages(
      src,
      pagesToExtract.map((p) => p - 1)
    );
    copied.forEach((p) => out.addPage(p));
    outputs.push({
      name: `${base}-extracted.pdf`,
      bytes: await out.save({ useObjectStreams: true }),
    });
  }

  const zip = new JSZip();
  for (const f of outputs) {
    zip.file(f.name, f.bytes);
  }
  const zipBlob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  return { files: outputs, zipBlob };
}
