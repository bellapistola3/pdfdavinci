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

function placeholderKey(shape: string): string | null {
  const ph = shape.match(/<p:ph\b[^>]*\/?>/)?.[0];
  if (!ph) return null;
  return `${attr(ph, 'type') || 'body'}:${attr(ph, 'idx') || ''}`;
}

function shapeText(shape: string): string {
  return [...shape.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXml(m[1])).join('').trim();
}

function xfrmOf(shape: string): string {
  return shape.match(/<a:xfrm[\s\S]*?<\/a:xfrm>/)?.[0] || '';
}

function findPlaceholder(xml: string, key: string): string | null {
  const shapes = xml.match(/<p:sp[\s\S]*?<\/p:sp>/g) || [];
  return shapes.find((shape) => placeholderKey(shape) === key) || null;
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
  const zip = await JSZip.loadAsync(buffer);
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
  const shapes = xml.match(/<p:sp[\s\S]*?<\/p:sp>|<p:pic[\s\S]*?<\/p:pic>/g) || [];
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

    const shapeProps = shape.match(/<p:spPr[\s\S]*?<\/p:spPr>/)?.[0] || '';
    const fill = fillColor(shapeProps, theme);
    if (fill) page.drawRectangle({ x, y, width: w, height: h, color: rgb(fill.r, fill.g, fill.b) });

    const textSource = shapeText(shape)
      ? shape
      : layoutShape && shapeText(layoutShape)
        ? layoutShape
        : masterShape && shapeText(masterShape)
          ? masterShape
          : shape;
    const paragraphs = textSource.match(/<a:p[\s\S]*?<\/a:p>/g) || [];
    let cursor = y + h - 4;
    for (const paragraph of paragraphs) {
      const texts = [...paragraph.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXml(m[1]));
      const text = texts.join('');
      if (!text) continue;
      const runProps = paragraph.match(/<a:rPr\b[^>]*>/)?.[0] || textSource.match(/<a:defRPr\b[^>]*>/)?.[0] || '';
      const sz = Number(attr(runProps, 'sz') || paragraph.match(/sz="(\d+)"/)?.[1] || textSource.match(/sz="(\d+)"/)?.[1] || layoutShape?.match(/sz="(\d+)"/)?.[1] || 1800) / 100;
      const bold = /b="1"/.test(runProps) || /b="1"/.test(paragraph);
      const italic = /i="1"/.test(runProps) || /i="1"/.test(paragraph);
      const color = resolveColor(paragraph, theme) || resolveColor(textSource, theme) || { r: 0.1, g: 0.1, b: 0.12 };
      const size = Math.max(8, Math.min(48, sz));
      const font = pickFont(fonts, bold, italic);
      for (const line of wrap(font, text, size, Math.max(8, w - 8))) {
        cursor -= size + 2;
        if (cursor < y) break;
        page.drawText(line, {
          x: x + 4,
          y: cursor,
          size,
          font,
          color: rgb(color.r, color.g, color.b),
        });
      }
    }
  }
}
