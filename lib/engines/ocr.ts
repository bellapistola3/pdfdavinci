import { withBase } from '@/lib/basePath';
import { detectFileMagicBytes } from '@/lib/engines/validators';
import { computeSafeDpiScale } from '@/lib/engines/pdfToImages';

export type OcrLang = 'bul+eng' | 'bul' | 'eng';

export interface OcrProgress {
  page: number;
  total: number;
  status: string;
}

function throwIfAborted(signal?: AbortSignal) {
  if (signal?.aborted) {
    throw new Error('OCR cancelled');
  }
}

async function canvasFromImageFile(file: File): Promise<HTMLCanvasElement> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Browser could not initialize 2D Canvas context.');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  return canvas;
}

async function canvasesFromPdf(file: File, onProgress: (progress: OcrProgress) => void, signal?: AbortSignal): Promise<HTMLCanvasElement[]> {
  const { loadPdfFromRam } = await import('@/lib/pdfEngine');
  const pdfDoc = await loadPdfFromRam(file);
  const canvases: HTMLCanvasElement[] = [];
  try {
    for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
      throwIfAborted(signal);
      onProgress({ page: pageNum, total: pdfDoc.numPages, status: 'render' });
      const page = await pdfDoc.getPage(pageNum);
      const base = page.getViewport({ scale: 1 });
      const { scale } = computeSafeDpiScale(base.width, base.height, 300);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser could not initialize 2D Canvas context.');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
      canvases.push(canvas);
    }
  } finally {
    await pdfDoc.destroy();
  }
  return canvases;
}

async function canvasesFromFiles(
  files: File[],
  onProgress: (progress: OcrProgress) => void,
  signal?: AbortSignal
): Promise<HTMLCanvasElement[]> {
  const canvases: HTMLCanvasElement[] = [];
  for (const file of files) {
    throwIfAborted(signal);
    const kind = detectFileMagicBytes(await file.slice(0, 1024).arrayBuffer());
    if (kind === 'pdf') {
      canvases.push(...(await canvasesFromPdf(file, onProgress, signal)));
    } else if (kind === 'jpeg' || kind === 'png') {
      canvases.push(await canvasFromImageFile(file));
    } else {
      throw new Error('OCR accepts a scanned PDF or JPG/PNG images.');
    }
  }
  if (canvases.length === 0) throw new Error('No pages to recognize.');
  return canvases;
}

export async function recognizeFiles(
  files: File[],
  lang: OcrLang,
  onProgress: (progress: OcrProgress) => void,
  signal?: AbortSignal
): Promise<string> {
  throwIfAborted(signal);
  const canvases = await canvasesFromFiles(files, onProgress, signal);
  const { createWorker } = await import('tesseract.js');
  const worker = await createWorker(lang, 1, {
    workerPath: withBase('/tesseract/worker.min.js'),
    corePath: withBase('/tesseract/core'),
    langPath: withBase('/tesseract/lang'),
    workerBlobURL: false,
    logger: (message) => {
      if (message.status) {
        onProgress({
          page: 0,
          total: canvases.length,
          status: message.status,
        });
      }
    },
  });

  const abort = () => {
    void worker.terminate();
  };
  signal?.addEventListener('abort', abort);

  try {
    const parts: string[] = [];
    for (let i = 0; i < canvases.length; i++) {
      throwIfAborted(signal);
      onProgress({ page: i + 1, total: canvases.length, status: 'recognize' });
      const result = await worker.recognize(canvases[i]);
      const text = (result.data.text || '').trim();
      parts.push(`--- Page ${i + 1} ---\n${text}`);
      canvases[i].width = 0;
      canvases[i].height = 0;
    }
    return parts.join('\n\n');
  } finally {
    signal?.removeEventListener('abort', abort);
    await worker.terminate().catch(() => undefined);
  }
}

export async function ocrTextToDocxBlob(text: string): Promise<Blob> {
  const { Document, Packer, Paragraph, TextRun } = await import('docx');
  const paragraphs = text.split(/\n/).map(
    (line) =>
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: line, size: 22 })],
      })
  );
  const doc = new Document({
    sections: [{ children: paragraphs.length ? paragraphs : [new Paragraph('')] }],
  });
  return Packer.toBlob(doc);
}
