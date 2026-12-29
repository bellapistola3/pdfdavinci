import * as XLSX from 'xlsx';

export interface PdfTextItem {
  str: string;
  x: number;
  y: number;
}

export interface PdfToExcelOptions {
  mergeSheets?: boolean;
}

function clusterRows(items: PdfTextItem[]): PdfTextItem[][] {
  const sorted = [...items].filter((item) => item.str.trim()).sort((a, b) => b.y - a.y || a.x - b.x);
  const rows: PdfTextItem[][] = [];
  for (const item of sorted) {
    const row = rows.find((candidate) => Math.abs(candidate[0].y - item.y) <= 3);
    if (row) row.push(item);
    else rows.push([item]);
  }
  for (const row of rows) row.sort((a, b) => a.x - b.x);
  return rows;
}

function columnStarts(rows: PdfTextItem[][]): number[] {
  const xs = rows.flatMap((row) => row.map((item) => item.x)).sort((a, b) => a - b);
  const starts: number[] = [];
  for (const x of xs) {
    if (starts.length === 0 || x - starts[starts.length - 1] > 18) starts.push(x);
  }
  return starts.length ? starts : [0];
}

function rowToCells(row: PdfTextItem[], starts: number[]): string[] {
  const cells = starts.map(() => '');
  for (const item of row) {
    let index = 0;
    for (let i = 0; i < starts.length; i += 1) {
      if (item.x + 2 >= starts[i]) index = i;
    }
    cells[index] = cells[index] ? `${cells[index]} ${item.str.trim()}` : item.str.trim();
  }
  return cells;
}

export function pagesToWorkbook(pages: PdfTextItem[][], mergeSheets: boolean): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();
  const merged: string[][] = [];
  pages.forEach((items, index) => {
    const rows = clusterRows(items);
    const starts = columnStarts(rows);
    const grid = rows.map((row) => rowToCells(row, starts));
    if (mergeSheets) merged.push(...grid);
    else XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet(grid.length ? grid : [['']]), `Page ${index + 1}`);
  });
  if (mergeSheets) XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet(merged.length ? merged : [['']]), 'Pages');
  return workbook;
}

export function workbookToXlsxBytes(workbook: XLSX.WorkBook): Uint8Array {
  const out = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer | Uint8Array;
  return out instanceof Uint8Array ? out : new Uint8Array(out);
}

async function loadPdfJs() {
  if (typeof window === 'undefined') {
    return import('pdfjs-dist/legacy/build/pdf.js');
  }
  const pdfjs = await import('pdfjs-dist');
  const { withBase } = await import('@/lib/basePath');
  pdfjs.GlobalWorkerOptions.workerSrc = withBase('/pdf.worker.min.js');
  return pdfjs;
}

/**
 * Rebuild a spreadsheet from positioned text in a digital PDF.
 * A scan with no text layer produces empty sheets. Use OCR first for those files.
 */
export async function pdfBufferToXlsx(buffer: ArrayBuffer | Uint8Array, options: PdfToExcelOptions = {}): Promise<Uint8Array> {
  const pdfjs = await loadPdfJs();
  const data = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const loading = pdfjs.getDocument({ data, useSystemFonts: true });
  const pdf = await loading.promise;
  const pages: PdfTextItem[][] = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const items: PdfTextItem[] = [];
    for (const item of content.items) {
      if (!('str' in item) || !item.str) continue;
      const transform = item.transform as number[];
      items.push({ str: item.str, x: transform[4], y: transform[5] });
    }
    pages.push(items);
  }
  await pdf.destroy();
  return workbookToXlsxBytes(pagesToWorkbook(pages, Boolean(options.mergeSheets)));
}
