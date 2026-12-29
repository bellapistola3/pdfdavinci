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
  ocrLang: 'bul+eng' | 'bul' | 'eng';
  excelSheet: string;
  excelOrientation: 'portrait' | 'landscape';
  excelMergeSheets: boolean;
  htmlPaste: string;
  htmlMarginMm: number;
}

export interface ToolRunResult {
  blob: Blob;
  fileName: string;
  summary: string;
  text?: string;
  extraBlob?: Blob;
  extraFileName?: string;
}

function rangeFailure(err: unknown, lang: SupportedLang): Error | null {
  const detail = err instanceof Error ? err.message : '';
  const total = detail.match(/1 to (\d+)/)?.[1];
  if (!total) return null;
  return new Error(
    lang === 'bg'
      ? `Невалиден диапазон. Страниците са от 1 до ${total}.`
      : `That page range is not valid. Pages are 1 to ${total}.`
  );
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
    try {
      const { decryptPdf } = await import('@/lib/engines/decryptPdf');
      const unlocked = await decryptPdf(new Uint8Array(buf), password.trim());
      const { PDFDocument: Loader } = await import('pdf-lib');
      await Loader.load(unlocked);
      return new File([new Uint8Array(unlocked)], file.name, { type: 'application/pdf' });
    } catch {
      if (!password.trim()) {
        throw new Error(
          lang === 'bg' ? 'Този PDF иска парола, която вече знаеш.' : 'This PDF asks for a password you already know.'
        );
      }
      throw new Error(
        lang === 'bg'
          ? 'Тази парола не отвори PDF файла. Провери я и опитай отново.'
          : 'That password did not open the PDF. Check it and try again.'
      );
    }
  }
}

function pdfBlob(bytes: Uint8Array<ArrayBufferLike>, name: string, summary: string): ToolRunResult {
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

async function fontFile(name: string): Promise<Uint8Array> {
  const { withBase } = await import('@/lib/basePath');
  const response = await fetch(withBase(`/standard_fonts/${name}`));
  if (!response.ok) throw new Error('The font for page text could not be loaded.');
  return new Uint8Array(await response.arrayBuffer());
}

export async function executeTool(
  toolId: string,
  files: File[],
  lang: SupportedLang,
  options: ToolOptions,
  onProgress: (text: string) => void,
  signal?: AbortSignal
): Promise<ToolRunResult> {
  if (toolId === 'html-to-pdf' && files.length === 0 && options.htmlPaste?.trim()) {
    files = [new File([options.htmlPaste], 'pasted.html', { type: 'text/html' })];
  }
  if (files.length === 0) throw new Error(lang === 'bg' ? 'Първо избери файл.' : 'Select a file first.');

  if (toolId === 'ocr-pdf') {
    const { recognizeFiles, ocrTextToDocxBlob } = await import('@/lib/engines/ocr');
    const text = await recognizeFiles(
      files,
      options.ocrLang || 'bul+eng',
      (progress) => {
        if (progress.page > 0) {
          onProgress(
            lang === 'bg'
              ? `Страница ${progress.page} от ${progress.total}`
              : `Page ${progress.page} of ${progress.total}`
          );
        } else if (progress.status) {
          onProgress(progress.status);
        }
      },
      signal
    );
    const extraBlob = await ocrTextToDocxBlob(text);
    const base = (files[0].name.replace(/\.[^.]+$/, '') || 'document');
    return {
      blob: new Blob([text], { type: 'text/plain;charset=utf-8' }),
      fileName: `${base}-ocr.txt`,
      summary: lang === 'bg' ? 'разпознат текст' : 'recognized text',
      text,
      extraBlob,
      extraFileName: `${base}-ocr.docx`,
    };
  }

  const toolError = (code: string): Error => {
    const table: Record<string, { en: string; bg: string }> = {
      EMPTY_FILE: { en: 'This file is empty.', bg: 'Файлът е празен.' },
      EMPTY_SHEET: { en: 'This workbook has no cells to draw.', bg: 'В тази книга няма клетки за рисуване.' },
      DAMAGED_EXCEL: { en: 'This file is damaged or is not a real Excel file.', bg: 'Файлът е повреден или не е истински Excel файл.' },
      DAMAGED_HTML: { en: 'This file is damaged or is not readable HTML.', bg: 'Файлът е повреден или не е четим HTML.' },
      DAMAGED_PPTX: { en: 'This file is damaged or is not a real PowerPoint file.', bg: 'Файлът е повреден или не е истински PowerPoint файл.' },
      SCAN_NO_TEXT: {
        en: 'This PDF is a scan with no text. Open the OCR tool to read it.',
        bg: 'Този PDF е скан без текст. Отвори инструмента OCR, за да го прочетеш.',
      },
    };
    const entry = table[code];
    return new Error(entry ? entry[lang] : code);
  };

  if (toolId === 'excel-to-pdf') {
    onProgress(lang === 'bg' ? 'Четене на таблицата…' : 'Reading the workbook…');
    const { excelBufferToPdf } = await import('@/lib/engines/excelToPdf');
    let bytes: Uint8Array;
    try {
      bytes = await excelBufferToPdf(await files[0].arrayBuffer(), {
      fontBytes: await fontBytes(),
      boldFontBytes: await fontFile('LiberationSans-Bold.ttf'),
      sheetName: options.excelSheet || 'all',
      orientation: options.excelOrientation || 'portrait',
      });
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      throw toolError(code);
    }
    const base = files[0].name.replace(/\.[^.]+$/, '') || 'workbook';
    return pdfBlob(bytes, `${base}.pdf`, lang === 'bg' ? 'таблицата е на страниците' : 'the sheet is on the pages');
  }

  if (toolId === 'pdf-to-excel') {
    const ready = await preparePdf(files[0], options.password, lang);
    onProgress(lang === 'bg' ? 'Четене на текста…' : 'Reading the text…');
    const { pdfBufferToXlsx } = await import('@/lib/engines/pdfToExcel');
    let bytes: Uint8Array;
    try {
      bytes = await pdfBufferToXlsx(await ready.arrayBuffer(), { mergeSheets: Boolean(options.excelMergeSheets) });
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      throw toolError(code);
    }
    const base = ready.name.replace(/\.[^.]+$/, '') || 'document';
    const copy = new Uint8Array(bytes);
    return {
      blob: new Blob([copy], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
      fileName: `${base}.xlsx`,
      summary: lang === 'bg' ? 'клетки от текста в PDF' : 'cells rebuilt from the PDF text',
    };
  }

  if (toolId === 'powerpoint-to-pdf') {
    onProgress(lang === 'bg' ? 'Четене на слайдовете…' : 'Reading the slides…');
    const { pptxBufferToPdf } = await import('@/lib/engines/powerpointToPdf');
    let bytes: Uint8Array;
    try {
      bytes = await pptxBufferToPdf(await files[0].arrayBuffer(), {
      regular: await fontBytes(),
      bold: await fontFile('LiberationSans-Bold.ttf'),
      italic: await fontFile('LiberationSans-Italic.ttf'),
      boldItalic: await fontFile('LiberationSans-BoldItalic.ttf'),
      });
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      throw toolError(code);
    }
    const base = files[0].name.replace(/\.[^.]+$/, '') || 'slides';
    return pdfBlob(bytes, `${base}.pdf`, lang === 'bg' ? 'слайдовете са страници' : 'slides became pages');
  }

  if (toolId === 'html-to-pdf') {
    onProgress(lang === 'bg' ? 'Рисуване на HTML…' : 'Drawing the HTML…');
    const { htmlToPdf } = await import('@/lib/engines/htmlToPdf');
    const raw = files[0] ? await files[0].text() : options.htmlPaste;
    let result: { bytes: Uint8Array; skippedImages: number };
    try {
      result = await htmlToPdf(raw, await fontBytes(), options.htmlMarginMm || 15);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      throw toolError(code);
    }
    const base = (files[0]?.name || 'page').replace(/\.[^.]+$/, '') || 'page';
    const note = result.skippedImages
      ? lang === 'bg'
        ? `${result.skippedImages} картинки не се заредиха`
        : `${result.skippedImages} images could not load`
      : lang === 'bg'
        ? 'текстът може да се избира'
        : 'the text can be selected';
    return pdfBlob(result.bytes, `${base}.pdf`, note);
  }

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
    let res;
    try {
      res = await splitPdfBuffer(await primary.arrayBuffer(), options.splitMode, {
        rangeStr: options.pageRange,
        everyN: options.splitEveryN,
        baseName,
      });
    } catch (err) {
      const friendly = rangeFailure(err, lang);
      if (friendly) throw friendly;
      throw err;
    }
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
    const buf = new Uint8Array(await primary.arrayBuffer());
    const level = options.compressLevel;
    const raster = level === 'maximum' || level === 'strong';
    let bytes: Uint8Array<ArrayBufferLike> = buf;
    let becameImages = false;
    if (raster) {
      const engine = await import('@/lib/pdfEngine');
      const source = await PDFDocument.load(buf);
      const sizes = source.getPages().map((page) => page.getSize());
      const res = await engine.processPdfInRam(primary, 1, 0.55, (p) => onProgress(`${p.percentage}%`), { dpi: 72 });
      const rasterized = await Promise.all(
        res.pages.map(async (page, index) => ({
          bytes: await dataUrlBytes(page.dataUrl),
          widthPt: sizes[page.pageNumber - 1]?.width ?? sizes[index]?.width ?? 595.28,
          heightPt: sizes[page.pageNumber - 1]?.height ?? sizes[index]?.height ?? 841.89,
        }))
      );
      const comp = await compressPdfBuffer(buf.slice().buffer, 'maximum', rasterized);
      bytes = comp.bytes;
      becameImages = true;
    } else {
      const { recompressEmbeddedImages } = await import('@/lib/engines/recompressImages');
      const tuned = level === 'recommended' ? { maxEdge: 1400, quality: 0.5 } : { maxEdge: 2400, quality: 0.82 };
      const recompressed = await recompressEmbeddedImages(buf, tuned);
      const structural = await compressPdfBuffer(recompressed.bytes.slice().buffer, 'light');
      const candidates = [buf, recompressed.bytes, structural.bytes];
      bytes = candidates.reduce((best, current) => (current.byteLength < best.byteLength ? current : best));
    }
    const smaller = bytes.byteLength < buf.byteLength;
    const imageNote = becameImages
      ? lang === 'bg'
        ? 'страниците станаха изображения и текстът не се избира'
        : 'pages became images and text is not selectable'
      : '';
    const summary = smaller
      ? `${formatBytes(buf.byteLength)} → ${formatBytes(bytes.byteLength)}${imageNote ? ` (${imageNote})` : ''}`
      : lang === 'bg'
        ? `Не стана по-малък (${formatBytes(buf.byteLength)}). Свалянето е оригиналният файл.`
        : `Not smaller (${formatBytes(buf.byteLength)}). The download is your original file.`;
    return pdfBlob(smaller ? bytes : buf, `${baseName}-compressed.pdf`, summary);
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
    const bytes = new Uint8Array(await primary.arrayBuffer());
    const note =
      lang === 'bg'
        ? 'файлът се отваря без парола и текстът е запазен'
        : 'the file opens without a password and the text is still there';
    return pdfBlob(bytes, `${baseName}-unlocked.pdf`, note);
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
    if (!options.pageRange.trim()) {
      throw new Error(lang === 'bg' ? 'Напиши диапазон от страници.' : 'Enter a page range.');
    }
    let pages: number[];
    try {
      pages = parsePageRanges(options.pageRange, total);
    } catch (err) {
      const friendly = rangeFailure(err, lang);
      if (friendly) throw friendly;
      throw err;
    }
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
      dpi: 150,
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
