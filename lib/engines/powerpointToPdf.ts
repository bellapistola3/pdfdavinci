import fontkit from '@pdf-lib/fontkit';
import JSZip from 'jszip';
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';

const EMU_PER_PT = 12700;

export interface PptxFonts {
  regular: ArrayBuffer | Uint8Array;
  bold: ArrayBuffer | Uint8Array;
  italic?: ArrayBuffer | Uint8Array;
  boldItalic?: ArrayBuffer | Uint8Array;
}

type Rgb = { r: number; g: number; b: number };

interface Theme {
  scheme: Record<string, Rgb>;
  map: Record<string, string>;
}

function decodeXml(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function attr(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`));
  return match ? match[1] : null;
}

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex, 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}

function applyLum(color: Rgb, xml: string): Rgb {
  const lumMod = xml.match(/<a:lumMod[^>]*val="(\d+)"/);
  const lumOff = xml.match(/<a:lumOff[^>]*val="(\d+)"/);
  if (!lumMod && !lumOff) return color;
  const mod = lumMod ? Number(lumMod[1]) / 100000 : 1;
  const off = lumOff ? Number(lumOff[1]) / 100000 : 0;
  return { r: clamp(color.r * mod + off), g: clamp(color.g * mod + off), b: clamp(color.b * mod + off) };
}

function resolveColor(xml: string, theme: Theme): Rgb | null {
  const srgb = xml.match(/<a:srgbClr[^>]*val="([0-9A-Fa-f]{6})"[^>]*>[\s\S]*?<\/a:srgbClr>|<a:srgbClr[^>]*val="([0-9A-Fa-f]{6})"[^/]*\/>/);
  if (srgb) return applyLum(hexToRgb(srgb[1] || srgb[2]), srgb[0]);
  const scheme = xml.match(/<a:schemeClr[^>]*val="([^"]+)"[^>]*>[\s\S]*?<\/a:schemeClr>|<a:schemeClr[^>]*val="([^"]+)"[^/]*\/>/);
  if (scheme) {
    const raw = scheme[1] || scheme[2];
    const mapped = theme.map[raw] || raw;
    const base = theme.scheme[mapped] || theme.scheme[raw];
    if (base) return applyLum(base, scheme[0]);
  }
  const sys = xml.match(/<a:sysClr[^>]*lastClr="([0-9A-Fa-f]{6})"/);
  if (sys) return hexToRgb(sys[1]);
  return null;
}

function fillColor(xml: string, theme: Theme): Rgb | null {
  const solid = xml.match(/<a:solidFill>[\s\S]*?<\/a:solidFill>/)?.[0];
  if (solid) return resolveColor(solid, theme);
  const grad = xml.match(/<a:gradFill[\s\S]*?<\/a:gradFill>/)?.[0];
  if (grad) {
    const first = grad.match(/<a:gs\b[\s\S]*?<\/a:gs>/)?.[0] || grad;
    return resolveColor(first, theme);
  }
  return null;
}

function emu(value: string | null, fallback = 0): number {
  const n = value ? Number(value) : fallback;
  return Number.isFinite(n) ? n / EMU_PER_PT : fallback / EMU_PER_PT;
}

function wrap(font: PDFFont, text: string, size: number, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= maxWidth) current = next;
    else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

function resolveTarget(fromPath: string, target: string): string {
  if (target.startsWith('/')) return target.slice(1);
  const parts = fromPath.split('/').slice(0, -1);
  for (const piece of target.split('/')) {
    if (piece === '..') parts.pop();
    else if (piece && piece !== '.') parts.push(piece);
  }
  return parts.join('/');
}

async function relsMap(zip: JSZip, ownerPath: string): Promise<Record<string, string>> {
  const slash = ownerPath.lastIndexOf('/');
  const relPath = `${ownerPath.slice(0, slash)}/_rels/${ownerPath.slice(slash + 1)}.rels`;
  const xml = await zip.file(relPath)?.async('string');
  const map: Record<string, string> = {};
  if (!xml) return map;
  for (const match of xml.matchAll(/Id="([^"]+)"[^>]*Target="([^"]+)"|Target="([^"]+)"[^>]*Id="([^"]+)"/g)) {
    const id = match[1] || match[4];
    const target = match[2] || match[3];
    if (id && target) map[id] = resolveTarget(ownerPath, target);
  }
  return map;
}

function parseTheme(xml: string): Record<string, Rgb> {
  const scheme: Record<string, Rgb> = {};
  const block = xml.match(/<a:clrScheme[\s\S]*?<\/a:clrScheme>/)?.[0] || xml;
  for (const name of ['dk1', 'lt1', 'dk2', 'lt2', 'accent1', 'accent2', 'accent3', 'accent4', 'accent5', 'accent6', 'hlink', 'folHlink']) {
    const chunk = block.match(new RegExp(`<a:${name}>[\\s\\S]*?</a:${name}>`))?.[0] || '';
    const srgb = chunk.match(/srgbClr[^>]*val="([0-9A-Fa-f]{6})"/);
    const sys = chunk.match(/lastClr="([0-9A-Fa-f]{6})"/);
    if (srgb) scheme[name] = hexToRgb(srgb[1]);
    else if (sys) scheme[name] = hexToRgb(sys[1]);
  }
  return scheme;
}

function parseClrMap(xml: string): Record<string, string> {
  const tag = xml.match(/<p:clrMap\b[^>]*>/)?.[0] || '';
  const map: Record<string, string> = {
    bg1: 'lt1',
    tx1: 'dk1',
    bg2: 'lt2',
    tx2: 'dk2',
  };
  for (const key of ['bg1', 'tx1', 'bg2', 'tx2', 'accent1', 'accent2', 'accent3', 'accent4', 'accent5', 'accent6', 'hlink', 'folHlink']) {
    const value = attr(tag, key);
    if (value) map[key] = value;
  }
  return map;
}

function normalizePhType(type: string | null): string {
  if (!type || type === 'ctrTitle') return type === 'ctrTitle' ? 'title' : 'body';
  return type;
}

function placeholderKey(shape: string): string | null {
  const ph = shape.match(/<p:ph\b[^>]*\/?>/)?.[0];
  if (!ph) return null;
  return `${normalizePhType(attr(ph, 'type'))}:${attr(ph, 'idx') || ''}`;
}

function shapeText(shape: string): string {
  return [...shape.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXml(m[1])).join('').trim();
}

function xfrmOf(shape: string): string {
  return shape.match(/<a:xfrm[\s\S]*?<\/a:xfrm>/)?.[0] || shape.match(/<p:xfrm[\s\S]*?<\/p:xfrm>/)?.[0] || '';
}

function findPlaceholder(xml: string, key: string): string | null {
  const shapes = xml.match(/<p:sp(?:\s[^>]*)?>[\s\S]*?<\/p:sp>/g) || [];
  return shapes.find((shape) => placeholderKey(shape) === key) || null;
}

interface LevelStyle {
  sz?: string;
  bold?: boolean;
  italic?: boolean;
  align?: string;
  color?: Rgb | null;
}

function levelsFrom(xml: string, theme: Theme): LevelStyle[] {
  const levels: LevelStyle[] = [];
  for (let level = 1; level <= 9; level += 1) {
    const block = xml.match(new RegExp(`<a:lvl${level}pPr\\b[\\s\\S]*?</a:lvl${level}pPr>`))?.[0] || '';
    if (!block) continue;
    const def = block.match(/<a:defRPr\b[^>]*\/?>/)?.[0] || '';
    levels[level - 1] = {
      sz: attr(def, 'sz') || undefined,
      bold: attr(def, 'b') === '1',
      italic: attr(def, 'i') === '1',
      align: attr(block.match(/<a:lvl\d+pPr\b[^>]*>/)?.[0] || '', 'algn') || undefined,
      color: resolveColor(block, theme),
    };
  }
  return levels;
}

function placeholderStyle(key: string | null, layoutShape: string | null, masterXml: string, theme: Theme): { levels: LevelStyle[] } {
  const type = key?.split(':')[0] || '';
  const masterBlock = type === 'title'
    ? masterXml.match(/<p:titleStyle[\s\S]*?<\/p:titleStyle>/)?.[0] || ''
    : type === 'body' || type === 'subTitle'
      ? masterXml.match(/<p:bodyStyle[\s\S]*?<\/p:bodyStyle>/)?.[0] || ''
      : masterXml.match(/<p:otherStyle[\s\S]*?<\/p:otherStyle>/)?.[0] || '';
  const layoutBlock = layoutShape?.match(/<a:lstStyle[\s\S]*?<\/a:lstStyle>/)?.[0] || '';
  const masterLevels = levelsFrom(masterBlock, theme);
  const layoutLevels = levelsFrom(layoutBlock, theme);
  const levels = masterLevels.map((level, index) => {
    const over = layoutLevels[index];
    if (!over) return level;
    return {
      sz: over.sz || level.sz,
      bold: over.bold || level.bold,
      italic: over.italic || level.italic,
      align: over.align || level.align,
      color: over.color || level.color,
    };
  });
  for (let i = 0; i < layoutLevels.length; i += 1) {
    if (!levels[i]) levels[i] = layoutLevels[i];
  }
  return { levels: levels.length ? levels : [{ sz: '1800' }] };
}

interface BulletProps {
  kind: 'none' | 'char' | 'auto' | '';
  char: string;
  color: Rgb | null;
  sizePct: number;
  marL: number | null;
  indent: number | null;
}

function levelBlock(xml: string, level: number): string {
  if (!xml) return '';
  return xml.match(new RegExp(`<a:lvl${level}pPr\\b[\\s\\S]*?</a:lvl${level}pPr>`))?.[0] || '';
}

function bulletFrom(xml: string, theme: Theme): BulletProps | null {
  if (!xml) return null;
  const marL = xml.match(/\bmarL="(-?\d+)"/)?.[1];
  const indent = xml.match(/\bindent="(-?\d+)"/)?.[1];
  const base = {
    color: resolveColor(xml.match(/<a:buClr>[\s\S]*?<\/a:buClr>/)?.[0] || '', theme),
    sizePct: Number(xml.match(/<a:buSzPct\b[^>]*val="(\d+)"/)?.[1] || 100000) / 100000,
    marL: marL ? Number(marL) / EMU_PER_PT : null,
    indent: indent ? Number(indent) / EMU_PER_PT : null,
  };
  if (/<a:buNone\b/.test(xml)) return { kind: 'none', char: '', ...base };
  const char = xml.match(/<a:buChar\b[^>]*char="([^"]+)"/)?.[1];
  if (char) return { kind: 'char', char: decodeXml(char), ...base };
  if (/<a:buAutoNum\b/.test(xml)) return { kind: 'auto', char: '', ...base };
  if (base.marL != null || base.indent != null) return { kind: '', char: '', ...base };
  return null;
}

function resolveBullet(
  paragraph: string,
  level: number,
  layoutShape: string | null,
  masterShape: string | null,
  masterXml: string,
  placeholderType: string,
  theme: Theme
): BulletProps {
  const pPr = paragraph.match(/<a:pPr\b[\s\S]*?<\/a:pPr>|<a:pPr\b[^>]*\/>/)?.[0] || '';
  const layoutStyle = layoutShape?.match(/<a:lstStyle[\s\S]*?<\/a:lstStyle>/)?.[0] || '';
  const masterStyle = masterShape?.match(/<a:lstStyle[\s\S]*?<\/a:lstStyle>/)?.[0] || '';
  const txStyle = placeholderType === 'title'
    ? masterXml.match(/<p:titleStyle[\s\S]*?<\/p:titleStyle>/)?.[0] || ''
    : placeholderType === 'body' || placeholderType === 'subTitle'
      ? masterXml.match(/<p:bodyStyle[\s\S]*?<\/p:bodyStyle>/)?.[0] || ''
      : masterXml.match(/<p:otherStyle[\s\S]*?<\/p:otherStyle>/)?.[0] || '';
  const chain = [pPr, levelBlock(layoutStyle, level), levelBlock(masterStyle, level), levelBlock(txStyle, level)];
  const resolved: BulletProps = { kind: '', char: '', color: null, sizePct: 1, marL: null, indent: null };
  for (const block of chain) {
    const props = bulletFrom(block, theme);
    if (!props) continue;
    if (!resolved.kind && props.kind) {
      resolved.kind = props.kind;
      resolved.char = props.char;
    }
    if (!resolved.color && props.color) resolved.color = props.color;
    if (resolved.sizePct === 1 && props.sizePct !== 1) resolved.sizePct = props.sizePct;
    if (resolved.marL == null && props.marL != null) resolved.marL = props.marL;
    if (resolved.indent == null && props.indent != null) resolved.indent = props.indent;
  }
  return resolved;
}

function drawTable(
  page: PDFPage,
  fonts: { regular: PDFFont; bold: PDFFont; italic: PDFFont; boldItalic: PDFFont },
  shape: string,
  x: number,
  y: number,
  w: number,
  h: number,
  theme: Theme
) {
  const cols = [...shape.matchAll(/<a:gridCol\b[^>]*w="(\d+)"/g)].map((match) => Number(match[1]) / 12700);
  const rows = shape.match(/<a:tr\b[\s\S]*?<\/a:tr>/g) || [];
  if (!cols.length || !rows.length) return;
  const colSum = cols.reduce((a, b) => a + b, 0) || w;
  const scale = w / colSum;
  const rowHeights = rows.map((row) => Number(row.match(/<a:tr\b[^>]*h="(\d+)"/)?.[1] || 0) / 12700);
  const rowSum = rowHeights.reduce((a, b) => a + b, 0) || h;
  const rowScale = h / rowSum;
  let top = y + h;
  rows.forEach((row, rowIndex) => {
    const rowH = (rowHeights[rowIndex] || rowSum / rows.length) * rowScale;
    top -= rowH;
    let left = x;
    const cells = row.match(/<a:tc\b[\s\S]*?<\/a:tc>/g) || [];
    cells.forEach((cell, colIndex) => {
      const cellW = (cols[colIndex] || colSum / cells.length) * scale;
      const styleId = shape.match(/<a:tableStyleId>([^<]+)<\/a:tableStyleId>/)?.[1] || '';
      const mediumAccent = styleId.includes('5C22544A-7EE6-4342-B048-85BDC9FD1C3A') || !fillColor(cell, theme);
      const accent = theme.scheme.accent1 || { r: 0.27, g: 0.45, b: 0.77 };
      const band = { r: accent.r * 0.25 + 0.75, g: accent.g * 0.25 + 0.75, b: accent.b * 0.25 + 0.75 };
      const header = mediumAccent && rowIndex === 0;
      const fill = fillColor(cell, theme) || (header ? accent : mediumAccent && rowIndex % 2 === 0 ? band : { r: 1, g: 1, b: 1 });
      page.drawRectangle({
        x: left,
        y: top,
        width: cellW,
        height: rowH,
        color: rgb(fill.r, fill.g, fill.b),
        borderColor: rgb(0.2, 0.24, 0.3),
        borderWidth: 0.6,
      });
      const text = [...cell.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)].map((match) => decodeXml(match[1])).join('');
      if (text) {
        const size = Math.max(10, Math.min(18, rowH - 8));
        page.drawText(text.slice(0, 80), {
          x: left + 4,
          y: top + Math.max(3, (rowH - size) / 2),
          size,
          font: header ? fonts.bold : fonts.regular,
          color: header ? rgb(1, 1, 1) : rgb(0.1, 0.12, 0.16),
        });
      }
      left += cellW;
    });
  });
}

function pickFont(fonts: { regular: PDFFont; bold: PDFFont; italic: PDFFont; boldItalic: PDFFont }, bold: boolean, italic: boolean): PDFFont {
  if (bold && italic) return fonts.boldItalic;
  if (bold) return fonts.bold;
  if (italic) return fonts.italic;
  return fonts.regular;
}

/**
 * Draw a .pptx as PDF pages. Text, pictures, solid fills, theme colours and
 * simple linear gradients (first stop) are kept. Placeholder text and position
 * can come from the slide layout or master. Animations, charts, SmartArt and .ppt are not.
 */
export async function pptxBufferToPdf(buffer: ArrayBuffer | Uint8Array, fontBytes: PptxFonts | ArrayBuffer | Uint8Array): Promise<Uint8Array> {
  const fontsIn: PptxFonts = fontBytes instanceof ArrayBuffer || fontBytes instanceof Uint8Array
    ? { regular: fontBytes, bold: fontBytes }
    : fontBytes;
  const raw = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  if (raw.byteLength === 0) throw new Error('EMPTY_FILE');
  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(raw);
  } catch {
    throw new Error('DAMAGED_PPTX');
  }
  const presentation = await zip.file('ppt/presentation.xml')?.async('string');
  if (!presentation) throw new Error('This file is not a readable .pptx presentation.');
  const sizeTag = presentation.match(/<p:sldSz[^>]*>/)?.[0] || '';
  const slideW = emu(attr(sizeTag, 'cx'), 12192000);
  const slideH = emu(attr(sizeTag, 'cy'), 6858000);
  const slideIds = [...presentation.matchAll(/<p:sldId[^>]*r:id="([^"]+)"/g)].map((m) => m[1]);
  const presRels = await relsMap(zip, 'ppt/presentation.xml');
  if (slideIds.length === 0) throw new Error('This presentation has no slides.');

  const themeXml = (await zip.file('ppt/theme/theme1.xml')?.async('string')) || '';
  const theme: Theme = { scheme: parseTheme(themeXml), map: parseClrMap('') };

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const fonts = {
    regular: await doc.embedFont(fontsIn.regular, { subset: true }),
    bold: await doc.embedFont(fontsIn.bold, { subset: true }),
    italic: await doc.embedFont(fontsIn.italic || fontsIn.regular, { subset: true }),
    boldItalic: await doc.embedFont(fontsIn.boldItalic || fontsIn.bold, { subset: true }),
  };

  for (const id of slideIds) {
    const slidePath = presRels[id];
    if (!slidePath) continue;
    const xml = await zip.file(slidePath)?.async('string');
    if (!xml) continue;
    const slideRels = await relsMap(zip, slidePath);
    const layoutPath = Object.values(slideRels).find((target) => target.includes('slideLayout'));
    const layoutXml = layoutPath ? (await zip.file(layoutPath)?.async('string')) || '' : '';
    const layoutRels = layoutPath ? await relsMap(zip, layoutPath) : {};
    const masterPath = Object.values(layoutRels).find((target) => target.includes('slideMaster'));
    const masterXml = masterPath ? (await zip.file(masterPath)?.async('string')) || '' : '';
    if (masterXml) theme.map = parseClrMap(masterXml);
    const masterRels = masterPath ? await relsMap(zip, masterPath) : {};
    const themePath = Object.values(masterRels).find((target) => target.includes('theme'));
    if (themePath) {
      const loaded = await zip.file(themePath)?.async('string');
      if (loaded) theme.scheme = parseTheme(loaded);
    }

    const page = doc.addPage([slideW, slideH]);
    const bgXml = xml.match(/<p:bg[\s\S]*?<\/p:bg>/)?.[0]
      || layoutXml.match(/<p:bg[\s\S]*?<\/p:bg>/)?.[0]
      || masterXml.match(/<p:bg[\s\S]*?<\/p:bg>/)?.[0]
      || '';
    const bg = fillColor(bgXml, theme) || resolveColor(bgXml, theme) || { r: 1, g: 1, b: 1 };
    page.drawRectangle({ x: 0, y: 0, width: slideW, height: slideH, color: rgb(bg.r, bg.g, bg.b) });
    await drawSlide(page, doc, fonts, zip, xml, slideRels, slideH, theme, layoutXml, masterXml);
  }

  if (doc.getPageCount() === 0) throw new Error('No slides could be drawn from this presentation.');
  return doc.save();
}

async function drawSlide(
  page: PDFPage,
  doc: PDFDocument,
  fonts: { regular: PDFFont; bold: PDFFont; italic: PDFFont; boldItalic: PDFFont },
  zip: JSZip,
  xml: string,
  rels: Record<string, string>,
  slideH: number,
  theme: Theme,
  layoutXml: string,
  masterXml: string
) {
  const shapes = xml.match(/<p:sp(?:\s[^>]*)?>[\s\S]*?<\/p:sp>|<p:pic[\s\S]*?<\/p:pic>|<p:graphicFrame[\s\S]*?<\/p:graphicFrame>|<p:cxnSp[\s\S]*?<\/p:cxnSp>/g) || [];
  for (const shape of shapes) {
    const key = placeholderKey(shape);
    const layoutShape = key ? findPlaceholder(layoutXml, key) : null;
    const masterShape = key ? findPlaceholder(masterXml, key) : null;
    const box = xfrmOf(shape) || (layoutShape ? xfrmOf(layoutShape) : '') || (masterShape ? xfrmOf(masterShape) : '');
    const off = box.match(/<a:off[^>]*>/)?.[0] || '';
    const ext = box.match(/<a:ext[^>]*>/)?.[0] || '';
    const x = emu(attr(off, 'x'));
    const yTop = emu(attr(off, 'y'));
    const w = Math.max(4, emu(attr(ext, 'cx'), 914400));
    const h = Math.max(4, emu(attr(ext, 'cy'), 457200));
    const y = slideH - yTop - h;

    if (shape.startsWith('<p:pic')) {
      const embed = shape.match(/r:embed="([^"]+)"/)?.[1];
      const media = embed ? rels[embed] : null;
      const file = media ? zip.file(media) : null;
      if (!file) continue;
      const bytes = await file.async('uint8array');
      try {
        const image = media?.toLowerCase().endsWith('.png') ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
        page.drawImage(image, { x, y, width: w, height: h });
      } catch {
        // Unsupported image encodings are skipped rather than failing the slide.
      }
      continue;
    }

    if (shape.startsWith('<p:graphicFrame')) {
      drawTable(page, fonts, shape, x, y, w, h, theme);
      continue;
    }

    const shapeProps = shape.match(/<p:spPr[\s\S]*?<\/p:spPr>/)?.[0] || shape.match(/<p:cxnSp[\s\S]*$/)?.[0] || '';
    const styleFill = shape.match(/<a:fillRef\b[\s\S]*?<\/a:fillRef>/)?.[0] || '';
    const fill = fillColor(shapeProps, theme) || resolveColor(styleFill, theme);
    const geom = shapeProps.match(/prstGeom[^>]*prst="([^"]+)"/)?.[1] || 'rect';
    if (shape.startsWith('<p:cxnSp') || geom === 'line') {
      page.drawLine({ start: { x, y: y + h }, end: { x: x + w, y }, thickness: 1.25, color: rgb(0.15, 0.18, 0.22) });
      continue;
    }
    if (fill && geom === 'ellipse') {
      page.drawEllipse({ x: x + w / 2, y: y + h / 2, xScale: w / 2, yScale: h / 2, color: rgb(fill.r, fill.g, fill.b) });
    } else if (fill && geom === 'roundRect') {
      const radius = Math.min(12, w / 6, h / 6);
      page.drawRectangle({ x: x + radius, y, width: Math.max(1, w - radius * 2), height: h, color: rgb(fill.r, fill.g, fill.b) });
      page.drawRectangle({ x, y: y + radius, width: w, height: Math.max(1, h - radius * 2), color: rgb(fill.r, fill.g, fill.b) });
      page.drawEllipse({ x: x + radius, y: y + radius, xScale: radius, yScale: radius, color: rgb(fill.r, fill.g, fill.b) });
      page.drawEllipse({ x: x + w - radius, y: y + radius, xScale: radius, yScale: radius, color: rgb(fill.r, fill.g, fill.b) });
      page.drawEllipse({ x: x + radius, y: y + h - radius, xScale: radius, yScale: radius, color: rgb(fill.r, fill.g, fill.b) });
      page.drawEllipse({ x: x + w - radius, y: y + h - radius, xScale: radius, yScale: radius, color: rgb(fill.r, fill.g, fill.b) });
    } else if (fill) {
      page.drawRectangle({ x, y, width: w, height: h, color: rgb(fill.r, fill.g, fill.b) });
    }

    const textSource = shapeText(shape)
      ? shape
      : layoutShape && shapeText(layoutShape)
        ? layoutShape
        : masterShape && shapeText(masterShape)
          ? masterShape
          : shape;
    const style = placeholderStyle(key, layoutShape, masterXml, theme);
    const paragraphs = textSource.match(/<a:p(?:\s[^>]*)?>[\s\S]*?<\/a:p>/g) || [];
    const lines: { text: string; size: number; font: PDFFont; color: Rgb; align: string; indent: number }[] = [];
    for (const paragraph of paragraphs) {
      const texts = [...paragraph.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXml(m[1]));
      const text = texts.join('');
      if (!text) continue;
      const runProps = paragraph.match(/<a:rPr\b[^>]*\/?>/)?.[0] || '';
      const defProps = paragraph.match(/<a:defRPr\b[^>]*\/?>/)?.[0] || '';
      const level = Number(paragraph.match(/<a:pPr\b[^>]*\blvl="(\d+)"/)?.[1] || 0) + 1;
      const levelStyle = style.levels[Math.min(level, style.levels.length) - 1] || style.levels[0];
      const sz = Number(attr(runProps, 'sz') || attr(defProps, 'sz') || levelStyle?.sz || 1800) / 100;
      const bold = attr(runProps, 'b') === '1' || attr(defProps, 'b') === '1' || levelStyle?.bold === true;
      const italic = attr(runProps, 'i') === '1' || attr(defProps, 'i') === '1' || levelStyle?.italic === true;
      const shapeFont = shape.match(/<a:fontRef\b[\s\S]*?<\/a:fontRef>/)?.[0] || '';
      const color = resolveColor(runProps, theme) || resolveColor(defProps, theme) || resolveColor(paragraph, theme) || (fill ? resolveColor(shapeFont, theme) : null) || levelStyle?.color || { r: 0.1, g: 0.1, b: 0.12 };
      const size = Math.max(8, Math.min(72, sz));
      const font = pickFont(fonts, bold, italic);
      const align = paragraph.match(/<a:pPr\b[^>]*\balgn="([^"]+)"/)?.[1] || levelStyle?.align || (key ? 'l' : 'ctr');
      const bullet = resolveBullet(paragraph, level, layoutShape, masterShape, masterXml, key?.split(':')[0] || '', theme);
      const showBullet = bullet.kind === 'char' || bullet.kind === 'auto';
      const marL = bullet.marL ?? (showBullet ? 18 + (level - 1) * 14 : 0);
      const hanging = bullet.indent ?? (showBullet ? -12 : 0);
      const indent = Math.max(0, marL);
      const mark = bullet.kind === 'char' ? bullet.char : bullet.kind === 'auto' ? `${level}.` : '';
      const labeled = mark ? `${mark} ${text}` : text;
      for (const line of wrap(font, labeled, size, Math.max(8, w - 10 - indent))) {
        lines.push({ text: line, size, font, color, align, indent: Math.max(0, indent + hanging) });
      }
    }
    const textHeight = lines.reduce((sum, line) => sum + line.size + 3, 0);
    const anchor = textSource.match(/<a:bodyPr\b[^>]*\banchor="([^"]+)"/)?.[1]
      || layoutShape?.match(/<a:bodyPr\b[^>]*\banchor="([^"]+)"/)?.[1]
      || (key ? 't' : 'ctr');
    let cursor = anchor === 'ctr' ? y + (h + textHeight) / 2 : anchor === 'b' ? y + textHeight + 4 : y + h - 4;
    for (const line of lines) {
      cursor -= line.size + 3;
      if (cursor < y - 2) break;
      const textW = line.font.widthOfTextAtSize(line.text, line.size);
      const tx = line.align === 'ctr' ? x + Math.max(4, (w - textW) / 2) : line.align === 'r' ? x + w - 4 - textW : x + 4 + line.indent;
      page.drawText(line.text, {
        x: tx,
        y: cursor,
        size: line.size,
        font: line.font,
        color: rgb(line.color.r, line.color.g, line.color.b),
      });
    }
  }
}
