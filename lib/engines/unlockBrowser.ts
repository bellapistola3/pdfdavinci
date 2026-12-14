import { withBase } from '@/lib/basePath';
import { PDFDocument } from 'pdf-lib';
import { unlockPdfBuffer } from './unlockPdf';
import { rebuildPdfFromJpegs } from './editPdf';

function isPasswordException(err: unknown): { code: number } | null {
  if (!err || typeof err !== 'object') return null;
  const name = 'name' in err ? String((err as { name: unknown }).name) : '';
  if (name !== 'PasswordException') return null;
  const code = 'code' in err ? Number((err as { code: unknown }).code) : 1;
  return { code };
}

async function loadPdfJs() {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = withBase('/pdf.worker.min.js');
  return pdfjs;
}

/**
 * Opens a PDF the visitor can already open.
 * Owner-only restrictions are rewritten with pdf-lib.
 * A user open-password is checked by PDF.js (never guessed) and the pages are
 * redrawn into a new PDF that opens without that password. Redrawn pages are
 * images, so text may not stay selectable.
 */
export async function unlockInBrowser(
  file: File,
  password: string,
  onProgress?: (text: string) => void
): Promise<{ bytes: Uint8Array; rasterized: boolean }> {
  const pdfjs = await loadPdfJs();
  const original = new Uint8Array(await file.arrayBuffer());

  const open = (pw?: string) => {
    const copy = original.slice();
    return pdfjs.getDocument({
      data: copy,
      password: pw || undefined,
      cMapUrl: withBase('/cmaps/'),
      cMapPacked: true,
      standardFontDataUrl: withBase('/standard_fonts/'),
      isEvalSupported: false,
    }).promise;
  };

  try {
    const doc = await open();
    const pageCount = doc.numPages;
    await doc.destroy();
    const rewritten = await unlockPdfBuffer(original.buffer.slice(original.byteOffset, original.byteOffset + original.byteLength));
    const check = await PDFDocument.load(rewritten.bytes);
    if (check.getPageCount() !== pageCount) {
      throw new Error('The rewritten PDF did not keep the original page count.');
    }
    return { bytes: rewritten.bytes, rasterized: false };
  } catch (err) {
    const passwordError = isPasswordException(err);
    if (!passwordError) {
      if (err instanceof Error) throw err;
      throw new Error('Could not open this PDF.');
    }
    if (!password.trim()) {
      throw new Error('This PDF asks for an open password. Enter it to continue. Passwords are not guessed.');
    }
    let doc;
    try {
      doc = await open(password);
    } catch (inner) {
      if (isPasswordException(inner)) {
        throw new Error('That password did not open the PDF. Check it and try again. Passwords are not guessed.');
      }
      throw inner instanceof Error ? inner : new Error('Could not open this PDF.');
    }

    const images: Array<{ bytes: Uint8Array; widthPt: number; heightPt: number }> = [];
    for (let i = 1; i <= doc.numPages; i++) {
      onProgress?.(`${i} / ${doc.numPages}`);
      const page = await doc.getPage(i);
      const viewport = page.getViewport({ scale: 1.25 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('This browser could not draw the page.');
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: context, viewport }).promise;
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((value) => (value ? resolve(value) : reject(new Error('Could not encode a page.'))), 'image/jpeg', 0.82);
      });
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const view = page.view;
      images.push({
        bytes,
        widthPt: view[2] - view[0],
        heightPt: view[3] - view[1],
      });
      canvas.width = 0;
      canvas.height = 0;
    }
    await doc.destroy();
    const bytes = await rebuildPdfFromJpegs(images);
    return { bytes, rasterized: true };
  }
}
