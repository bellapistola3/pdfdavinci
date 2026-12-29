import fontkit from '@pdf-lib/fontkit';
import JSZip from 'jszip';
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import * as XLSX from 'xlsx';

const A4 = { portrait: [595.28, 841.89] as const, landscape: [841.89, 595.28] as const };
const MARGIN = 36;
const FONT_SIZE = 9;
const ROW_H = 16;
const PAD = 3;

export interface ExcelToPdfOptions {
  fontBytes: ArrayBuffer | Uint8Array;
  boldFontBytes?: ArrayBuffer | Uint8Array;
  sheetName?: string;
  orientation?: 'portrait' | 'landscape';
}

interface CellStyle {
  bold: boolean;
  fill: { r: number; g: number; b: number } | null;
  align: 'left' | 'center' | 'right';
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

function parseRgb(value: string | undefined): { r: number; g: number; b: number } | null {
  if (!value) return null;
  const hex = value.length === 8 ? value.slice(2) : value;
  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) return null;
  const n = parseInt(hex, 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}

function fillFromCell(cell: XLSX.CellObject | undefined): { r: number; g: number; b: number } | null {
  const style = cell?.s as { patternType?: string; fgColor?: { rgb?: string } } | undefined;
  if (!style || style.patternType !== 'solid') return null;
  return parseRgb(style.fgColor?.rgb);
}

async function styleIndexes(buffer: ArrayBuffer | Uint8Array, sheetIndex: number): Promise<Record<string, number>> {
  const map: Record<string, number> = {};
  try {
    const zip = await JSZip.loadAsync(buffer);
    const xml = await zip.file(`xl/worksheets/sheet${sheetIndex + 1}.xml`)?.async('string');
    if (!xml) return map;
    for (const match of xml.matchAll(/<c\b([^>]*)>/g)) {
      const tag = match[1];
      const ref = tag.match(/\br="([^"]+)"/)?.[1];
      const style = tag.match(/\bs="(\d+)"/)?.[1];
      if (ref && style) map[ref] = Number(style);
    }
  } catch {
    return map;
  }
  return map;
}

function styleFor(
  workbook: XLSX.WorkBook,
  sheet: XLSX.WorkSheet,
  row: number,
  col: number,
  indexes: Record<string, number>
): CellStyle {
  const addr = XLSX.utils.encode_cell({ r: row, c: col });
  const cell = sheet[addr] as XLSX.CellObject | undefined;
  const styles = (workbook as XLSX.WorkBook & {
    Styles?: { CellXf?: Array<{ fontId?: number; alignment?: { horizontal?: string } }>; Fonts?: Array<{ bold?: boolean | number }> };
  }).Styles;
  const xf = styles?.CellXf?.[indexes[addr] ?? -1];
  const font = xf?.fontId != null ? styles?.Fonts?.[xf.fontId] : undefined;
  const horizontal = xf?.alignment?.horizontal;
  return {
    bold: Boolean(font?.bold),
    fill: fillFromCell(cell),
    align: horizontal === 'center' || horizontal === 'right' ? horizontal : 'left',
  };
}

function mergeAt(sheet: XLSX.WorkSheet, row: number, col: number): { rowSpan: number; colSpan: number; origin: boolean } {
  const merges = sheet['!merges'] || [];
  for (const merge of merges) {
    if (row >= merge.s.r && row <= merge.e.r && col >= merge.s.c && col <= merge.e.c) {
      return {
        rowSpan: merge.e.r - merge.s.r + 1,
        colSpan: merge.e.c - merge.s.c + 1,
        origin: row === merge.s.r && col === merge.s.c,
      };
    }
  }
  return { rowSpan: 1, colSpan: 1, origin: true };
}

function fit(font: PDFFont, text: string, size: number, maxWidth: number): string {
  if (font.widthOfTextAtSize(text, size) <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && font.widthOfTextAtSize(`${out}…`, size) > maxWidth) out = out.slice(0, -1);
  return `${out}…`;
}

/**
 * Read a workbook in the browser and draw each selected sheet as a paginated
 * table. Merged ranges, including merges that span rows, are drawn as one cell.
 * Bold, fill and alignment are kept when SheetJS exposes the style tables.
 */
export async function excelBufferToPdf(buffer: ArrayBuffer | Uint8Array, options: ExcelToPdfOptions): Promise<Uint8Array> {
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: true, cellStyles: true });
  const names = options.sheetName && options.sheetName !== 'all'
    ? workbook.SheetNames.filter((name) => name === options.sheetName)
    : workbook.SheetNames;
  if (names.length === 0) throw new Error('No sheet was found in this workbook.');

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(options.fontBytes, { subset: true });
  const boldFont = await doc.embedFont(options.boldFontBytes || options.fontBytes, { subset: true });
  const [pageW, pageH] = A4[options.orientation === 'landscape' ? 'landscape' : 'portrait'];
  const usable = pageW - MARGIN * 2;

  for (const name of names) {
    const sheetIndex = workbook.SheetNames.indexOf(name);
    const sheet = workbook.Sheets[name];
    const indexes = await styleIndexes(buffer, sheetIndex);
    const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
    const colCount = Math.max(1, range.e.c - range.s.c + 1);
    const widths = Array.from({ length: colCount }, () => 48);
    for (let r = range.s.r; r <= range.e.r; r += 1) {
      for (let c = range.s.c; c <= range.e.c; c += 1) {
        const text = cellText(sheet, r, c);
        const face = styleFor(workbook, sheet, r, c, indexes).bold ? boldFont : font;
        const w = Math.min(160, Math.max(36, face.widthOfTextAtSize(text.slice(0, 40), FONT_SIZE) + PAD * 2));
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
      let rowSpanHere = 1;
      for (let c = range.s.c; c <= range.e.c; c += 1) {
        const merge = mergeAt(sheet, r, c);
        if (merge.origin) rowSpanHere = Math.max(rowSpanHere, merge.rowSpan);
      }
      const blockH = ROW_H * rowSpanHere;
      if (y - blockH < MARGIN) {
        page = doc.addPage([pageW, pageH]);
        y = pageH - MARGIN;
        drawHeader();
      }
      let x = MARGIN;
      for (let c = range.s.c; c <= range.e.c; c += 1) {
        const merge = mergeAt(sheet, r, c);
        const width = colW.slice(c - range.s.c, c - range.s.c + merge.colSpan).reduce((a, b) => a + b, 0) || colW[c - range.s.c];
        if (merge.origin) {
          const style = styleFor(workbook, sheet, r, c, indexes);
          const height = ROW_H * merge.rowSpan;
          page.drawRectangle({
            x,
            y: y - height,
            width,
            height,
            color: style.fill ? rgb(style.fill.r, style.fill.g, style.fill.b) : undefined,
            borderColor: rgb(0.75, 0.78, 0.82),
            borderWidth: 0.4,
          });
          const face = style.bold ? boldFont : font;
          const text = fit(face, cellText(sheet, r, c), FONT_SIZE, Math.max(8, width - PAD * 2));
          if (text) {
            const textW = face.widthOfTextAtSize(text, FONT_SIZE);
            const tx = style.align === 'center' ? x + (width - textW) / 2 : style.align === 'right' ? x + width - PAD - textW : x + PAD;
            page.drawText(text, {
              x: Math.max(x + PAD, tx),
              y: y - height / 2 - 3,
              size: FONT_SIZE,
              font: face,
              color: rgb(0.1, 0.12, 0.16),
            });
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
