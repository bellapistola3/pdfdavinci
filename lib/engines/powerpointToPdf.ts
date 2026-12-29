import fontkit from '@pdf-lib/fontkit';
import JSZip from 'jszip';
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';

const EMU_PER_PT = 12700;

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

function hexColor(xml: string): { r: number; g: number; b: number } | null {
  const srgb = xml.match(/<a:srgbClr[^>]*val="([0-9A-Fa-f]{6})"/);
  if (srgb) {
    const n = parseInt(srgb[1], 16);
    return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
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

async function relsMap(zip: JSZip, slidePath: string): Promise<Record<string, string>> {
  const relPath = slidePath.replace('ppt/slides/', 'ppt/slides/_rels/') + '.rels';
  const xml = await zip.file(relPath)?.async('string');
  const map: Record<string, string> = {};
  if (!xml) return map;
  for (const match of xml.matchAll(/Id="([^"]+)"[^>]*Target="([^"]+)"/g)) {
    map[match[1]] = match[2].replace(/^\.\.\//, 'ppt/');
  }
  return map;
}

/**
 * Draw a .pptx as PDF pages. Text, pictures, solid fills and slide size are kept.
 * Animations, transitions, charts, SmartArt and older .ppt files are not.
 */
export async function pptxBufferToPdf(buffer: ArrayBuffer | Uint8Array, fontBytes: ArrayBuffer | Uint8Array): Promise<Uint8Array> {
  const zip = await JSZip.loadAsync(buffer);
  const presentation = await zip.file('ppt/presentation.xml')?.async('string');
  if (!presentation) throw new Error('This file is not a readable .pptx presentation.');
  const sizeTag = presentation.match(/<p:sldSz[^>]*>/)?.[0] || '';
  const slideW = emu(attr(sizeTag, 'cx'), 12192000);
  const slideH = emu(attr(sizeTag, 'cy'), 6858000);
  const slideIds = [...presentation.matchAll(/<p:sldId[^>]*r:id="([^"]+)"/g)].map((m) => m[1]);
  const presRels = await zip.file('ppt/_rels/presentation.xml.rels')?.async('string');
  if (!presRels || slideIds.length === 0) throw new Error('This presentation has no slides.');

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(fontBytes, { subset: true });

  for (const id of slideIds) {
    const target = presRels.match(new RegExp(`Id="${id}"[^>]*Target="([^"]+)"`))?.[1];
    if (!target) continue;
    const slidePath = target.startsWith('ppt/') ? target : `ppt/${target.replace(/^\.\//, '')}`;
    const xml = await zip.file(slidePath)?.async('string');
    if (!xml) continue;
    const page = doc.addPage([slideW, slideH]);
    const bg = hexColor(xml.match(/<p:bg[\s\S]*?<\/p:bg>/)?.[0] || '') || { r: 1, g: 1, b: 1 };
    page.drawRectangle({ x: 0, y: 0, width: slideW, height: slideH, color: rgb(bg.r, bg.g, bg.b) });
    const rels = await relsMap(zip, slidePath);
    await drawSlide(page, doc, font, zip, xml, rels, slideH);
  }

  if (doc.getPageCount() === 0) throw new Error('No slides could be drawn from this presentation.');
  return doc.save();
}

async function drawSlide(
  page: PDFPage,
  doc: PDFDocument,
  font: PDFFont,
  zip: JSZip,
  xml: string,
  rels: Record<string, string>,
  slideH: number
) {
  const shapes = xml.match(/<p:sp[\s\S]*?<\/p:sp>|<p:pic[\s\S]*?<\/p:pic>/g) || [];
  for (const shape of shapes) {
    const off = shape.match(/<a:off[^>]*>/)?.[0] || '';
    const ext = shape.match(/<a:ext[^>]*>/)?.[0] || '';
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
    const fill = hexColor(shapeProps.match(/<a:solidFill>[\s\S]*?<\/a:solidFill>/)?.[0] || '');
    if (fill) page.drawRectangle({ x, y, width: w, height: h, color: rgb(fill.r, fill.g, fill.b) });

    const paragraphs = shape.match(/<a:p[\s\S]*?<\/a:p>/g) || [];
    let cursor = y + h - 4;
    for (const paragraph of paragraphs) {
      const texts = [...paragraph.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXml(m[1]));
      const text = texts.join('');
      if (!text) continue;
      const sz = Number(paragraph.match(/sz="(\d+)"/)?.[1] || shape.match(/sz="(\d+)"/)?.[1] || 1800) / 100;
      const bold = /b="1"/.test(paragraph) || /b="1"/.test(shape);
      const color = hexColor(paragraph) || hexColor(shape) || { r: 0.1, g: 0.1, b: 0.12 };
      const size = Math.max(8, Math.min(48, sz));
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
        if (bold) {
          page.drawText(line, { x: x + 4.3, y: cursor, size, font, color: rgb(color.r, color.g, color.b) });
        }
      }
    }
  }
}
