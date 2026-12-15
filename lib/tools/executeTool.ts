import type { SupportedLang } from '@/lib/tools/registry';
import type { SupportedDpi, ImageExportFormat } from '@/lib/engines/pdfToImages';
import type { SplitMode } from '@/lib/engines/splitPdf';
import type { CompressionLevel } from '@/lib/engines/compressPdf';
import type { RotationAngle } from '@/lib/engines/rotatePdf';
import type { PageSizeOption } from '@/lib/engines/imagesToPdf';
import type { PageNumberFormat } from '@/lib/engines/annotatePdf';
import { parsePageRanges } from '@/lib/engines/validators';

export interface ToolOptions {
  dpi: SupportedDpi;
  imgFormat: ImageExportFormat;
  pageRange: string;
  includeWordImages: boolean;
  splitMode: SplitMode;
  splitEveryN: number;
  compressLevel: CompressionLevel;
  rotateAngle: RotationAngle;
  pageSize: PageSizeOption;
  password: string;
  pageOrder: number[];
  deletePages: number[];
  pageNumberFormat: PageNumberFormat;
  watermarkText: string;
  signText: string;
  cropMarginMm: number;
}

export interface ToolRunResult {
  blob: Blob;
  fileName: string;
  summary: string;
  text?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

async function preparePdf(file: File, password: string, lang: SupportedLang): Promise<File> {
  const buf = await file.arrayBuffer();
  const { PDFDocument } = await import('pdf-lib');
  try {
    await PDFDocument.load(buf.slice(0));
    return file;
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    if (!msg.includes('encrypt')) throw err;
    if (!password.trim()) {
      throw new Error(lang === 'bg' ? 'Този PDF иска парола, която вече знаеш.' : 'This PDF asks for a password you already know.');
    }
    const { unlockInBrowser } = await import('@/lib/engines/unlockBrowser');
    const unlocked = await unlockInBrowser(file, password);
    const bytes = new Uint8Array(unlocked.bytes);
    return new File([bytes], file.name, { type: 'application/pdf' });
  }
}

function pdfBlob(bytes: Uint8Array, name: string, summary: string): ToolRunResult {
  const copy = new Uint8Array(bytes);
  return {
    blob: new Blob([copy], { type: 'application/pdf' }),
    fileName: name,
    summary,
  };
}

async function dataUrlBytes(dataUrl: string): Promise<Uint8Array> {
  const response = await fetch(dataUrl);
  return new Uint8Array(await response.arrayBuffer());
}

async function fontBytes(): Promise<Uint8Array> {
  const { withBase } = await import('@/lib/basePath');
  const response = await fetch(withBase('/standard_fonts/LiberationSans-Regular.ttf'));
  if (!response.ok) throw new Error('The font for page text could not be loaded.');
  return new Uint8Array(await response.arrayBuffer());
}

export async function executeTool(
  toolId: string,
  files: File[],
  lang: SupportedLang,
  options: ToolOptions,
  onProgress: (text: string) => void
): Promise<ToolRunResult> {
  if (files.length === 0) throw new Error(lang === 'bg' ? 'Първо избери файл.' : 'Select a file first.');

  const needsPdf = toolId !== 'jpg-to-pdf' && toolId !== 'word-to-pdf';
  const prepared = needsPdf ? await Promise.all(files.map((file) => preparePdf(file, options.password, lang))) : files;
  const primary = prepared[0];
  const baseName = primary.name.replace(/\.[^.]+$/, '') || 'document';
  const pagesWord = lang === 'bg' ? 'страници' : 'pages';

  if (toolId === 'pdf-to-jpg' || toolId === 'pdf-to-png') {
    const engine = await import('@/lib/pdfEngine');
    const zipHelper = await import('@/lib/zipHelper');
    const format: ImageExportFormat = toolId === 'pdf-to-png' ? options.imgFormat : options.imgFormat;
    const res = await engine.processPdfInRam(primary, 2, 0.92, (p) => onProgress(`${p.percentage}%`), {
      dpi: options.dpi,
      format,
      pageRange: options.pageRange,
    });
    const blob = await zipHelper.generateImagesZipBlob(primary.name, res.pages, false, options.dpi);
    return {
      blob,
      fileName: `${baseName}-${options.dpi}dpi.zip`,
      summary: `${res.pages.length} ${pagesWord} @ ${options.dpi} DPI`,
    };
  }

  if (toolId === 'pdf-to-word') {
    const engine = await import('@/lib/pdfEngine');
    const { createTrueDocxBlob } = await import('@/lib/engines/pdfToDocx');
    const res = await engine.processPdfInRam(primary, 2, 0.9, (p) => onProgress(`${p.percentage}%`));
    const blob = await createTrueDocxBlob(res.pages, options.includeWordImages);
    return {
      blob,
      fileName: `${baseName}.docx`,
      summary: `${res.meta.pageCount} ${pagesWord} → .docx`,
    };
  }

  if (toolId === 'pdf-to-text') {
    const engine = await import('@/lib/pdfEngine');
    const { formatExtractedDocumentText } = await import('@/lib/engines/pdfToText');
    const res = await engine.processPdfInRam(primary, 1, 0.8, (p) => onProgress(`${p.percentage}%`));
    const text = formatExtractedDocumentText(res.pages, true);
    return {
      blob: new Blob([text], { type: 'text/plain;charset=utf-8' }),
      fileName: `${baseName}.txt`,
      summary: `${res.meta.pageCount} ${pagesWord}`,
      text,
    };
  }

  if (toolId === 'merge-pdf') {
    const { mergePdfBuffers } = await import('@/lib/engines/mergePdf');
    const buffers = await Promise.all(prepared.map((file) => file.arrayBuffer()));
    const merged = await mergePdfBuffers(buffers);
    return pdfBlob(merged, `${baseName}-merged.pdf`, `${files.length} PDF → ${formatBytes(merged.byteLength)}`);
  }

  if (toolId === 'split-pdf') {
    const { splitPdfBuffer } = await import('@/lib/engines/splitPdf');
    const res = await splitPdfBuffer(await primary.arrayBuffer(), options.splitMode, {
      rangeStr: options.pageRange,
      everyN: options.splitEveryN,
      baseName,
    });
    if (res.files.length === 1) {
      return pdfBlob(res.files[0].bytes, res.files[0].name, `1 PDF (${formatBytes(res.files[0].bytes.byteLength)})`);
    }
    return {
      blob: res.zipBlob,
      fileName: `${baseName}-split.zip`,
      summary: `${res.files.length} PDF (.zip)`,
    };
  }

  if (toolId === 'compress-pdf') {
    const { compressPdfBuffer } = await import('@/lib/engines/compressPdf');
    const { PDFDocument } = await import('pdf-lib');
    const buf = await primary.arrayBuffer();
    let rasterized: Array<{ bytes: Uint8Array; widthPt: number; heightPt: number }> | undefined;
    if (options.compressLevel !== 'light') {
      const engine = await import('@/lib/pdfEngine');
      const source = await PDFDocument.load(buf);
      const sizes = source.getPages().map((page) => page.getSize());
      const targetDpi: SupportedDpi = options.compressLevel === 'strong' ? 72 : 150;
      const quality = options.compressLevel === 'strong' ? 0.6 : 0.78;
      const res = await engine.processPdfInRam(primary, 1.5, quality, (p) => onProgress(`${p.percentage}%`), {
        dpi: targetDpi,
      });
      rasterized = await Promise.all(
        res.pages.map(async (page, index) => ({
          bytes: await dataUrlBytes(page.dataUrl),
          widthPt: sizes[page.pageNumber - 1]?.width ?? sizes[index]?.width ?? 595.28,
          heightPt: sizes[page.pageNumber - 1]?.height ?? sizes[index]?.height ?? 841.89,
        }))
      );
    }
    const comp = await compressPdfBuffer(buf, options.compressLevel, rasterized);
    const summary = comp.alreadyOptimized
      ? lang === 'bg'
        ? `Не стана по-малък (${formatBytes(comp.originalSize)}). Свалянето е оригиналният файл.`
        : `Not smaller (${formatBytes(comp.originalSize)}). The download is your original file.`
      : `${formatBytes(comp.originalSize)} → ${formatBytes(comp.compressedSize)} (−${comp.savedPercentage}%)`;
    return pdfBlob(comp.bytes, `${baseName}-compressed.pdf`, summary);
  }

  if (toolId === 'rotate-pdf') {
    const { rotatePdfBuffer } = await import('@/lib/engines/rotatePdf');
    const rotated = await rotatePdfBuffer(await primary.arrayBuffer(), options.rotateAngle);
    return pdfBlob(rotated, `${baseName}-rotated.pdf`, `${options.rotateAngle}°`);
  }

  if (toolId === 'word-to-pdf') {
    const { docxArrayBufferToPdf } = await import('@/lib/engines/docxToPdf');
    const bytes = await docxArrayBufferToPdf(await primary.arrayBuffer());
    return pdfBlob(bytes, `${baseName}.pdf`, lang === 'bg' ? 'текстът е на страниците' : 'the text is on the pages');
  }

  if (toolId === 'jpg-to-pdf') {
    const { imagesToPdfBuffers } = await import('@/lib/engines/imagesToPdf');
    const images = await Promise.all(files.map(async (file) => ({ buffer: await file.arrayBuffer(), name: file.name })));
    const pdfBytes = await imagesToPdfBuffers(images, { pageSize: options.pageSize });
    return pdfBlob(pdfBytes, `${baseName}.pdf`, `${files.length} → PDF`);
  }

  if (toolId === 'unlock-pdf') {
    const { unlockInBrowser } = await import('@/lib/engines/unlockBrowser');
    const unlocked = await unlockInBrowser(primary, options.password, onProgress);
    const note = unlocked.rasterized
      ? lang === 'bg'
        ? 'страниците са прерисувани, за да се махне паролата за отваряне'
        : 'pages were redrawn so the open password is gone'
      : lang === 'bg'
        ? 'ограниченията за собственик са махнати, където беше възможно'
        : 'owner restrictions removed where the file allowed it';
    return pdfBlob(unlocked.bytes, `${baseName}-unlocked.pdf`, note);
  }

  if (toolId === 'organize-pdf') {
    const { reorderPdfPages } = await import('@/lib/engines/pageOps');
    const bytes = await reorderPdfPages(await primary.arrayBuffer(), options.pageOrder);
    return pdfBlob(bytes, `${baseName}-organized.pdf`, `${options.pageOrder.length} ${pagesWord}`);
  }

  if (toolId === 'delete-pdf-pages') {
    const { deletePdfPages } = await import('@/lib/engines/pageOps');
    const bytes = await deletePdfPages(await primary.arrayBuffer(), options.deletePages);
    return pdfBlob(bytes, `${baseName}-pages-removed.pdf`, `−${options.deletePages.length}`);
  }

  if (toolId === 'extract-pdf-pages') {
    const { getPdfPageCount, extractPdfPages } = await import('@/lib/engines/pageOps');
    const buffer = await primary.arrayBuffer();
    const total = await getPdfPageCount(buffer.slice(0));
    const pages = parsePageRanges(options.pageRange, total);
    const bytes = await extractPdfPages(buffer.slice(0), pages);
    return pdfBlob(bytes, `${baseName}-extract.pdf`, `${pages.length} ${pagesWord}`);
  }

  if (toolId === 'add-page-numbers') {
    const { addPageNumbers } = await import('@/lib/engines/annotatePdf');
    const bytes = await addPageNumbers(await primary.arrayBuffer(), {
      format: options.pageNumberFormat,
      fontBytes: await fontBytes(),
    });
    return pdfBlob(bytes, `${baseName}-numbered.pdf`, options.pageNumberFormat);
  }

  if (toolId === 'add-watermark') {
    const { addTextWatermark } = await import('@/lib/engines/annotatePdf');
    const bytes = await addTextWatermark(await primary.arrayBuffer(), {
      text: options.watermarkText,
      fontBytes: await fontBytes(),
    });
    return pdfBlob(bytes, `${baseName}-watermarked.pdf`, options.watermarkText.trim());
  }

  if (toolId === 'sign-pdf') {
    const { addVisualSignature } = await import('@/lib/engines/annotatePdf');
    const bytes = await addVisualSignature(await primary.arrayBuffer(), {
      text: options.signText,
      fontBytes: await fontBytes(),
    });
    return pdfBlob(bytes, `${baseName}-signed.pdf`, options.signText.trim());
  }

  if (toolId === 'crop-pdf') {
    const { cropPdfMargins } = await import('@/lib/engines/editPdf');
    const marginPt = (options.cropMarginMm * 72) / 25.4;
    const bytes = await cropPdfMargins(await primary.arrayBuffer(), marginPt);
    return pdfBlob(bytes, `${baseName}-cropped.pdf`, `${options.cropMarginMm} mm`);
  }

  if (toolId === 'flatten-pdf') {
    const { flattenPdfAnnotations } = await import('@/lib/engines/editPdf');
    const bytes = await flattenPdfAnnotations(await primary.arrayBuffer());
    return pdfBlob(bytes, `${baseName}-flattened.pdf`, lang === 'bg' ? 'анотациите са махнати' : 'annotations removed');
  }

  if (toolId === 'remove-metadata') {
    const { removePdfMetadata } = await import('@/lib/engines/editPdf');
    const bytes = await removePdfMetadata(await primary.arrayBuffer());
    return pdfBlob(bytes, `${baseName}-metadata.pdf`, lang === 'bg' ? 'инфо полетата са изчистени' : 'info fields cleared');
  }

  if (toolId === 'grayscale-pdf') {
    const engine = await import('@/lib/pdfEngine');
    const { PDFDocument } = await import('pdf-lib');
    const { rebuildPdfFromJpegs } = await import('@/lib/engines/editPdf');
    const buf = await primary.arrayBuffer();
    const source = await PDFDocument.load(buf);
    const sizes = source.getPages().map((page) => page.getSize());
    const res = await engine.processPdfInRam(primary, 1, 0.82, (p) => onProgress(`${p.percentage}%`), {
      dpi: 72,
      grayscale: true,
    });
    const images = await Promise.all(
      res.pages.map(async (page, index) => ({
        bytes: await dataUrlBytes(page.dataUrl),
        widthPt: sizes[index]?.width ?? 595.28,
        heightPt: sizes[index]?.height ?? 841.89,
      }))
    );
    const bytes = await rebuildPdfFromJpegs(images);
    return pdfBlob(bytes, `${baseName}-gray.pdf`, lang === 'bg' ? 'текстът вече не се избира' : 'text is no longer selectable');
  }

  throw new Error(lang === 'bg' ? 'Този инструмент не е наличен.' : 'This tool is not available.');
}
