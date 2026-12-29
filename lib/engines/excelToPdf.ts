import fontkit from '@pdf-lib/fontkit';
import JSZip from 'jszip';
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import * as XLSX from 'xlsx';

const A4 = { portrait: [595.28, 841.89] as const, landscape: [841.89, 595.28] as const };
const MARGIN = 36;
const FONT_SIZE = 9;
const MIN_FONT = 6;
const ROW_H = 16;
const PAD = 3;
const MIN_COL = 28;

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
  wrap: boolean;
}

function bytesOf(buffer: ArrayBuffer | Uint8Array): Uint8Array {
  return buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
}

function assertWorkbookBytes(buffer: ArrayBuffer | Uint8Array): void {
  const bytes = bytesOf(buffer);
  if (bytes.byteLength === 0) throw new Error('EMPTY_FILE');
  const zip = bytes[0] === 0x50 && bytes[1] === 0x4b;
  const ole = bytes[0] === 0xd0 && bytes[1] === 0xcf;
  const text = [...bytes.slice(0, 64)].every((b) => b === 9 || b === 10 || b === 13 || (b >= 32 && b !== 127));
  if (!zip && !ole && !text) throw new Error('DAMAGED_EXCEL');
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

function isNumericOrDate(text: string): boolean {
  return /^-?\d+(?:[.,]\d+)?$/.test(text.trim()) || /^\d{4}-\d{2}-\d{2}/.test(text.trim());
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
    Styles?: { CellXf?: Array<{ fontId?: number; alignment?: { horizontal?: string; wrapText?: boolean | string } }>; Fonts?: Array<{ bold?: boolean | number }> };
  }).Styles;
  const xf = styles?.CellXf?.[indexes[addr] ?? -1];
  const font = xf?.fontId != null ? styles?.Fonts?.[xf.fontId] : undefined;
  const horizontal = xf?.alignment?.horizontal;
  const wrap = xf?.alignment?.wrapText === true || xf?.alignment?.wrapText === '1';
  return {
    bold: Boolean(font?.bold),
    fill: fillFromCell(cell),
    align: horizontal === 'center' || horizontal === 'right' ? horizontal : 'left',
    wrap,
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

function wrapLines(font: PDFFont, text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split(/\n/)) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = '';
    for (const word of words) {
      const next = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) <= maxWidth) current = next;
      else {
        if (current) lines.push(current);
        if (font.widthOfTextAtSize(word, size) <= maxWidth) current = word;
        else {
          let chunk = '';
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, size) <= maxWidth) chunk += ch;
            else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) lines.push(current);
  }
  return lines.length ? lines : [''];
}

function fitSize(font: PDFFont, text: string, width: number): number {
  let size = FONT_SIZE;
  while (size > MIN_FONT && font.widthOfTextAtSize(text, size) > width) size -= 0.5;
  return size;
}

function columnGroups(widths: number[], usable: number): number[][] {
  const groups: number[][] = [];
  let current: number[] = [];
  let used = 0;
  widths.forEach((width, index) => {
    const next = Math.min(width, usable);
    if (current.length && used + next > usable) {
      groups.push(current);
      current = index > 0 ? [0] : [];
      used = current.length ? Math.min(widths[0], usable) : 0;
      if (current.includes(index)) return;
    }
    current.push(index);
    used += next;
  });
  if (current.length) groups.push(current);
  return groups.length ? groups : [[0]];
}

/**
 * Draw workbook sheets as paginated tables. Text wraps, numbers and dates stay
 * complete, and wide tables continue on extra pages instead of being cut to ellipses.
 */
export async function excelBufferToPdf(buffer: ArrayBuffer | Uint8Array, options: ExcelToPdfOptions): Promise<Uint8Array> {
  assertWorkbookBytes(buffer);
  let workbook: XLSX.WorkBook;
  try {
    workbook = XLSX.read(buffer, { type: 'array', cellDates: true, cellStyles: true });
  } catch {
    throw new Error('DAMAGED_EXCEL');
  }
  const names = options.sheetName && options.sheetName !== 'all'
    ? workbook.SheetNames.filter((name) => name === options.sheetName)
    : workbook.SheetNames;
  if (names.length === 0) throw new Error('DAMAGED_EXCEL');

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(options.fontBytes, { subset: true });
  const boldFont = await doc.embedFont(options.boldFontBytes || options.fontBytes, { subset: true });
  const [pageW, pageH] = A4[options.orientation === 'landscape' ? 'landscape' : 'portrait'];
  const usable = pageW - MARGIN * 2;
  let drewCell = false;

  for (const name of names) {
    const sheetIndex = workbook.SheetNames.indexOf(name);
    const sheet = workbook.Sheets[name];
    if (!sheet || !sheet['!ref']) continue;
    const indexes = await styleIndexes(buffer, sheetIndex);
    const range = XLSX.utils.decode_range(sheet['!ref']);
    const colCount = Math.max(1, range.e.c - range.s.c + 1);
    const widths = Array.from({ length: colCount }, (_, i) => {
      const col = sheet['!cols']?.[range.s.c + i];
      const fromSheet = col?.wch ? col.wch * 6 : col?.width ? col.width * 6 : 0;
      return Math.max(MIN_COL, fromSheet || 48);
    });
    for (let r = range.s.r; r <= range.e.r; r += 1) {
      for (let c = range.s.c; c <= range.e.c; c += 1) {
        const text = cellText(sheet, r, c);
        if (!text) continue;
        drewCell = true;
        const face = styleFor(workbook, sheet, r, c, indexes).bold ? boldFont : font;
        const needed = Math.min(220, face.widthOfTextAtSize(text.slice(0, 80), FONT_SIZE) + PAD * 2);
        widths[c - range.s.c] = Math.max(widths[c - range.s.c], Math.min(needed, 160));
      }
    }
    const groups = columnGroups(widths, usable);

    for (const group of groups) {
      const raw = group.map((index) => widths[index]);
      const sum = raw.reduce((a, b) => a + b, 0);
      const scale = sum > usable ? usable / sum : 1;
      const colW = raw.map((width) => Math.max(MIN_COL * Math.min(1, scale), width * scale));

      let page: PDFPage = doc.addPage([pageW, pageH]);
      let y = pageH - MARGIN;
      const drawHeader = () => {
        page.drawText(name, { x: MARGIN, y: y - 12, size: 11, font, color: rgb(0.1, 0.12, 0.18) });
        y -= 22;
      };
      drawHeader();

      for (let r = range.s.r; r <= range.e.r; r += 1) {
        const layouts = group.map((colIndex, groupIndex) => {
          const c = range.s.c + colIndex;
          const merge = mergeAt(sheet, r, c);
          if (!merge.origin && merge.rowSpan + merge.colSpan > 2) return null;
          const style = styleFor(workbook, sheet, r, c, indexes);
          const face = style.bold ? boldFont : font;
          const text = cellText(sheet, r, c);
          const width = colW[groupIndex];
          const inner = Math.max(8, width - PAD * 2);
          if (!text) return { face, text, width, style, size: FONT_SIZE, lines: [''], height: ROW_H };
          if (isNumericOrDate(text) && !style.wrap) {
            const size = fitSize(face, text, inner);
            return { face, text, width, style, size, lines: [text], height: Math.max(ROW_H, size + 6) };
          }
          const lines = wrapLines(face, text, FONT_SIZE, inner);
          return { face, text, width, style, size: FONT_SIZE, lines, height: Math.max(ROW_H, lines.length * (FONT_SIZE + 3) + 4) };
        });
        const rowH = Math.max(ROW_H, ...layouts.map((item) => item?.height || ROW_H));
        if (y - rowH < MARGIN) {
          page = doc.addPage([pageW, pageH]);
          y = pageH - MARGIN;
          drawHeader();
        }
        let x = MARGIN;
        layouts.forEach((layout) => {
          if (!layout) return;
          page.drawRectangle({
            x,
            y: y - rowH,
            width: layout.width,
            height: rowH,
            color: layout.style.fill ? rgb(layout.style.fill.r, layout.style.fill.g, layout.style.fill.b) : undefined,
            borderColor: rgb(0.75, 0.78, 0.82),
            borderWidth: 0.4,
          });
          let lineY = y - layout.size - 3;
          for (const line of layout.lines) {
            if (!line) {
              lineY -= layout.size + 3;
              continue;
            }
            const textW = layout.face.widthOfTextAtSize(line, layout.size);
            const tx = layout.style.align === 'center'
              ? x + (layout.width - textW) / 2
              : layout.style.align === 'right'
                ? x + layout.width - PAD - textW
                : x + PAD;
            page.drawText(line, {
              x: Math.max(x + 1, tx),
              y: lineY,
              size: layout.size,
              font: layout.face,
              color: rgb(0.1, 0.12, 0.16),
            });
            lineY -= layout.size + 3;
          }
          x += layout.width;
        });
        y -= rowH;
      }
    }
  }

  if (!drewCell) throw new Error('EMPTY_SHEET');
  return doc.save();
}

export function listExcelSheetNames(buffer: ArrayBuffer | Uint8Array): string[] {
  assertWorkbookBytes(buffer);
  try {
    const workbook = XLSX.read(buffer, { type: 'array', bookSheets: true });
    return workbook.SheetNames;
  } catch {
    throw new Error('DAMAGED_EXCEL');
  }
}
