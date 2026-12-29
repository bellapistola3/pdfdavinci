import * as XLSX from 'xlsx';

export interface PdfTextItem {
  str: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export interface PdfToExcelOptions {
  mergeSheets?: boolean;
}

interface Run {
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

function clusterRows(items: PdfTextItem[]): Run[][] {
  const runs: Run[] = items
    .filter((item) => item.str.length > 0)
    .map((item) => ({
      str: item.str,
      x: item.x,
      y: item.y,
      width: item.width && item.width > 0 ? item.width : Math.max(4, item.str.length * 5),
      height: item.height && item.height > 0 ? item.height : 10,
    }));
  const sorted = [...runs].sort((a, b) => b.y - a.y || a.x - b.x);
  const rows: Run[][] = [];
  for (const item of sorted) {
    const row = rows.find((candidate) => Math.abs(candidate[0].y - item.y) <= 3);
    if (row) row.push(item);
    else rows.push([item]);
  }
  for (const row of rows) row.sort((a, b) => a.x - b.x);
  return rows.map(mergeLine);
}

function isNumericToken(value: string): boolean {
  return /^-?\d+(?:[.,]\d+)?$/.test(value.trim());
}

function mergeLine(row: Run[]): Run[] {
  const visible = row.filter((item) => item.str.trim()).sort((a, b) => a.x - b.x || a.y - b.y);
  const merged: Run[] = [];
  for (const item of visible) {
    const prev = merged[merged.length - 1];
    const gap = prev ? item.x - (prev.x + prev.width) : 0;
    const space = Math.max(2.2, (item.height || 10) * 0.32);
    const numericPair = Boolean(prev && isNumericToken(prev.str) && isNumericToken(item.str));
    const punctuation = /^[\p{P}\p{S}]/u.test(item.str.trim());
    const close = prev && gap >= -0.35 && gap <= (punctuation ? space * 1.8 : 0.9);
    if (prev && close && !(numericPair && gap > space * 0.7)) {
      const joiner = !punctuation && gap > Math.max(1.1, space * 0.45) && !/\s$/.test(prev.str) ? ' ' : '';
      prev.str = `${prev.str}${joiner}${item.str}`.replace(/[^\S\n]+/g, ' ').trim();
      prev.width = Math.max(prev.width, item.x + item.width - prev.x);
      prev.height = Math.max(prev.height, item.height);
    } else {
      merged.push({ ...item, str: item.str.trim() });
    }
  }
  return merged;
}

interface Column {
  left: number;
  right: number;
}

function buildColumns(rows: Run[][]): Column[] {
  const seed = rows.reduce((best, row) => (row.length > best.length ? row : best), rows[0] || []);
  const columns = seed.map((run) => ({ left: run.x, right: run.x + run.width }));
  for (const run of rows.flat()) {
    if (isNumericToken(run.str)) {
      const right = run.x + run.width;
      const column = columns.find((entry) => Math.abs(entry.right - right) <= 8);
      if (column) {
        column.left = Math.min(column.left, run.x);
        column.right = Math.max(column.right, right);
        continue;
      }
    }
    const hits = columns.filter((column) => overlap(run, column) > 0).length;
    if (hits === 1) {
      const column = columns.find((entry) => overlap(run, entry) > 0);
      if (column) {
        column.left = Math.min(column.left, run.x);
        column.right = Math.max(column.right, run.x + run.width);
      }
    } else if (hits === 0) {
      columns.push({ left: run.x, right: run.x + run.width });
    }
  }
  columns.sort((a, b) => a.left - b.left);
  return columns.length ? columns : [{ left: 0, right: 1 }];
}

function overlap(run: Run, column: Column): number {
  return Math.max(0, Math.min(run.x + run.width, column.right) - Math.max(run.x, column.left));
}

function parseCell(value: string): string | number {
  const text = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(text) || /^\d{1,2}[./]\d{1,2}[./]\d{2,4}$/.test(text)) return text;
  const compact = text.replace(/\s/g, '').replace(/\u00a0/g, '');
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(compact)) return Number(compact.replace(/,/g, ''));
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(compact)) return Number(compact.replace(/\./g, '').replace(',', '.'));
  if (/^-?\d+,\d+$/.test(compact) && !compact.includes('.')) return Number(compact.replace(',', '.'));
  if (/^-?\d+(\.\d+)?$/.test(compact)) return Number(compact);
  return text;
}

function rowToCells(row: Run[], columns: Column[]): (string | number)[] {
  const cells: (string | number)[] = columns.map(() => '');
  for (const run of [...row].sort((a, b) => a.x - b.x)) {
    let best = 0;
    let bestOverlap = -1;
    columns.forEach((column, index) => {
      const amount = overlap(run, column);
      const rightGap = Math.abs(column.right - (run.x + run.width));
      const score = isNumericToken(run.str) ? (rightGap <= 8 ? 1000 - rightGap : amount) : amount;
      if (score > bestOverlap) {
        bestOverlap = score;
        best = index;
      }
    });
    if (bestOverlap <= 0) {
      best = columns.findIndex((column) => run.x < column.right);
      if (best < 0) best = columns.length - 1;
    } else {
      const tableLeft = columns[0].left;
      const tableRight = columns[columns.length - 1].right;
      const spanned = columns.filter((column) => overlap(run, column) > 0).length;
      if (spanned > 1 && run.width > (tableRight - tableLeft) * 0.45) {
        const first = columns.findIndex((column) => overlap(run, column) > 0);
        if (first >= 0) best = first;
      }
    }
    const value = parseCell(run.str);
    const current = cells[best];
    cells[best] = current === '' ? value : `${current} ${run.str}`.trim();
  }
  return cells;
}

export function pagesToWorkbook(pages: PdfTextItem[][], mergeSheets: boolean): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();
  const merged: (string | number)[][] = [];
  const clustered = pages.map((items) => clusterRows(items));
  const shared = mergeSheets ? buildColumns(clustered.flat()) : null;
  clustered.forEach((rows, index) => {
    const columns = shared || buildColumns(rows);
    const grid = rows.map((row) => rowToCells(row, columns));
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
    const loaded = await import('pdfjs-dist/legacy/build/pdf.js');
    return loaded;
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
  const data = buffer instanceof Uint8Array && buffer.constructor === Uint8Array
    ? buffer
    : new Uint8Array(buffer instanceof ArrayBuffer ? buffer : Uint8Array.from(buffer as Uint8Array));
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
      items.push({
        str: item.str,
        x: transform[4],
        y: transform[5],
        width: item.width,
        height: item.height,
      });
    }
    pages.push(items);
  }
  await pdf.destroy();
  if (pages.every((items) => items.every((item) => !item.str.trim()))) {
    throw new Error('SCAN_NO_TEXT');
  }
  return workbookToXlsxBytes(pagesToWorkbook(pages, Boolean(options.mergeSheets)));
}
