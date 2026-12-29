import fontkit from '@pdf-lib/fontkit';
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import * as XLSX from 'xlsx';

const A4 = { portrait: [595.28, 841.89] as const, landscape: [841.89, 595.28] as const };
const MARGIN = 36;
const FONT_SIZE = 9;
const ROW_H = 16;
const PAD = 3;

export interface ExcelToPdfOptions {
  fontBytes: ArrayBuffer | Uint8Array;
  sheetName?: string;
  orientation?: 'portrait' | 'landscape';
}

function cellText(sheet: XLSX.WorkSheet, row: number, col: number): string {
  const addr = XLSX.utils.encode_cell({ r: row, c: col });
  const cell = sheet[addr] as XLSX.CellObject | undefined;
  if (!cell) return '';
  if (cell.w) return String(cell.w);
  if (cell.t === 'd' && cell.v instanceof Date) return cell.v.toISOString().slice(0, 10);
  if (cell.v == null) return '';
  return String(cell.v);
}

function mergeCover(sheet: XLSX.WorkSheet, row: number, col: number): { span: number; skip: boolean } {
  const merges = sheet['!merges'] || [];
  for (const merge of merges) {
    if (row >= merge.s.r && row <= merge.e.r && col >= merge.s.c && col <= merge.e.c) {
      if (row === merge.s.r && col === merge.s.c) return { span: merge.e.c - merge.s.c + 1, skip: false };
      return { span: 1, skip: true };
    }
  }
  return { span: 1, skip: false };
}

function fit(font: PDFFont, text: string, size: number, maxWidth: number): string {
  if (font.widthOfTextAtSize(text, size) <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && font.widthOfTextAtSize(`${out}…`, size) > maxWidth) out = out.slice(0, -1);
  return `${out}…`;
}

/**
 * Read a workbook in the browser and draw each selected sheet as a paginated
 * table. Formulas are shown as their last calculated value when the file stores one.
 */
export async function excelBufferToPdf(buffer: ArrayBuffer | Uint8Array, options: ExcelToPdfOptions): Promise<Uint8Array> {
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: true });
  const names = options.sheetName && options.sheetName !== 'all'
    ? workbook.SheetNames.filter((name) => name === options.sheetName)
    : workbook.SheetNames;
  if (names.length === 0) throw new Error('No sheet was found in this workbook.');

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(options.fontBytes, { subset: true });
  const [pageW, pageH] = A4[options.orientation === 'landscape' ? 'landscape' : 'portrait'];
  const usable = pageW - MARGIN * 2;

  for (const name of names) {
    const sheet = workbook.Sheets[name];
    const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
    const colCount = Math.max(1, range.e.c - range.s.c + 1);
    const widths = Array.from({ length: colCount }, () => 48);
    for (let r = range.s.r; r <= range.e.r; r += 1) {
      for (let c = range.s.c; c <= range.e.c; c += 1) {
        const text = cellText(sheet, r, c);
        const w = Math.min(160, Math.max(36, font.widthOfTextAtSize(text.slice(0, 40), FONT_SIZE) + PAD * 2));
        widths[c - range.s.c] = Math.max(widths[c - range.s.c], w);
      }
    }
    const sum = widths.reduce((a, b) => a + b, 0);
    const scale = sum > usable ? usable / sum : 1;
    const colW = widths.map((w) => w * scale);

    let page: PDFPage = doc.addPage([pageW, pageH]);
    let y = pageH - MARGIN;
    const drawHeader = () => {
      page.drawText(fit(font, name, 11, usable), { x: MARGIN, y: y - 12, size: 11, font, color: rgb(0.1, 0.12, 0.18) });
      y -= 22;
    };
    drawHeader();

    for (let r = range.s.r; r <= range.e.r; r += 1) {
      if (y - ROW_H < MARGIN) {
        page = doc.addPage([pageW, pageH]);
        y = pageH - MARGIN;
        drawHeader();
      }
      let x = MARGIN;
      for (let c = range.s.c; c <= range.e.c; c += 1) {
        const merge = mergeCover(sheet, r, c);
        const width = colW.slice(c - range.s.c, c - range.s.c + merge.span).reduce((a, b) => a + b, 0) || colW[c - range.s.c];
        if (!merge.skip) {
          page.drawRectangle({
            x,
            y: y - ROW_H,
            width,
            height: ROW_H,
            borderColor: rgb(0.75, 0.78, 0.82),
            borderWidth: 0.4,
          });
          const text = fit(font, cellText(sheet, r, c), FONT_SIZE, Math.max(8, width - PAD * 2));
          if (text) {
            page.drawText(text, { x: x + PAD, y: y - ROW_H + 4, size: FONT_SIZE, font, color: rgb(0.1, 0.12, 0.16) });
          }
        }
        x += colW[c - range.s.c];
      }
      y -= ROW_H;
    }
  }

  return doc.save();
}

export function listExcelSheetNames(buffer: ArrayBuffer | Uint8Array): string[] {
  const workbook = XLSX.read(buffer, { type: 'array', bookSheets: true });
  return workbook.SheetNames;
}
