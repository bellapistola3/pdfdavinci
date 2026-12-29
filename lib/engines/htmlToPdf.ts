import fontkit from '@pdf-lib/fontkit';
import { PDFDocument, rgb } from 'pdf-lib';

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const CSS_PX_PER_IN = 96;

export interface HtmlToPdfResult {
  bytes: Uint8Array;
  skippedImages: number;
}

function sanitizeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
}

function isolatedDocument(html: string): string {
  const clean = sanitizeHtml(html);
  const reset = `<style id="pdfdavinci-html-reset">
    html, body { margin: 0; padding: 0; background: #fff; color: #111; line-height: normal; }
    img, svg, video { display: inline-block; max-width: 100%; vertical-align: baseline; }
  </style>`;
  if (/<html[\s>]/i.test(clean)) {
    if (/<head[\s>]/i.test(clean)) return clean.replace(/<head([^>]*)>/i, `<head$1>${reset}`);
    return clean.replace(/<html([^>]*)>/i, `<html$1><head>${reset}</head>`);
  }
  return `<!doctype html><html><head><meta charset="utf-8">${reset}</head><body>${clean}</body></html>`;
}

function countSkippedImages(doc: Document): number {
  return [...doc.images].filter((img) => {
    const src = img.getAttribute('src') || '';
    if (!src || src.startsWith('data:')) return img.naturalWidth === 0 && src.length > 0;
    return img.naturalWidth === 0;
  }).length;
}

async function waitForFrame(iframe: HTMLIFrameElement): Promise<Document> {
  await new Promise<void>((resolve) => {
    iframe.onload = () => resolve();
    window.setTimeout(() => resolve(), 2500);
  });
  const doc = iframe.contentDocument;
  if (!doc) throw new Error('The HTML preview frame did not load.');
  const images = [...doc.images];
  await Promise.all(
    images.map(
      (img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            })
    )
  );
  if (doc.fonts?.ready) await doc.fonts.ready;
  return doc;
}

interface TextPiece {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

function collectText(doc: Document): TextPiece[] {
  const pieces: TextPiece[] = [];
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const text = node.textContent || '';
    if (text.trim()) {
      let line = '';
      let lineRect: DOMRect | null = null;
      for (let i = 0; i < text.length; i += 1) {
        const range = doc.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        if (rect.width < 0.2 && rect.height < 0.2) {
          line += text[i];
          continue;
        }
        if (lineRect && Math.abs(rect.top - lineRect.top) > 2) {
          if (line.trim()) pieces.push({ text: line.replace(/\s+/g, ' ').trim(), x: lineRect.left, y: lineRect.top, width: lineRect.width, height: lineRect.height });
          line = text[i];
          lineRect = rect;
        } else {
          line += text[i];
          if (!lineRect) lineRect = rect;
          else lineRect = new DOMRect(lineRect.left, lineRect.top, Math.max(lineRect.right, rect.right) - lineRect.left, Math.max(lineRect.height, rect.height));
        }
      }
      if (line.trim() && lineRect) pieces.push({ text: line.replace(/\s+/g, ' ').trim(), x: lineRect.left, y: lineRect.top, width: lineRect.width, height: lineRect.height });
    }
    node = walker.nextNode();
  }
  return pieces;
}

function assertHtmlInput(html: string): void {
  if (!html || !html.trim()) throw new Error('EMPTY_FILE');
  const sample = html.slice(0, 4000);
  if (sample.includes('\0')) throw new Error('DAMAGED_HTML');
  let controls = 0;
  for (let i = 0; i < sample.length; i += 1) {
    const code = sample.charCodeAt(i);
    if (code < 32 && code !== 9 && code !== 10 && code !== 13) controls += 1;
  }
  if (controls > 0 || sample.includes('\uFFFD')) {
    throw new Error('DAMAGED_HTML');
  }
}

function pageBreaks(canvas: HTMLCanvasElement, pageSlice: number): number[] {
  const breaks = [0];
  const ctx = canvas.getContext('2d');
  if (!ctx) return breaks;
  while (breaks[breaks.length - 1] + pageSlice < canvas.height - 2) {
    const start = breaks[breaks.length - 1];
    const target = Math.min(canvas.height, start + pageSlice);
    let chosen = target;
    const windowPx = Math.min(48, Math.floor(pageSlice * 0.12));
    for (let y = target; y > target - windowPx && y > start + 8; y -= 1) {
      const row = ctx.getImageData(0, y, canvas.width, 1).data;
      let ink = 0;
      for (let i = 0; i < row.length; i += 16) {
        if (row[i] < 245 || row[i + 1] < 245 || row[i + 2] < 245) ink += 1;
      }
      if (ink < 3) {
        chosen = y;
        break;
      }
    }
    if (chosen <= start) chosen = target;
    breaks.push(chosen);
  }
  return breaks;
}

/**
 * Render sanitized HTML in a sandboxed iframe, capture the layout as A4 page
 * images, and place an invisible selectable text layer over each page.
 */
export async function htmlToPdf(
  html: string,
  fontBytes: ArrayBuffer | Uint8Array,
  marginMm = 15
): Promise<HtmlToPdfResult> {
  if (typeof document === 'undefined') {
    throw new Error('HTML to PDF needs a browser so the page layout can be drawn.');
  }
  assertHtmlInput(html);
  const margin = Math.max(8, Math.min(30, marginMm)) * 2.83465;
  const contentW = PAGE_W - margin * 2;
  const contentH = PAGE_H - margin * 2;
  const cssWidth = Math.round((contentW / 72) * CSS_PX_PER_IN);
  const cssPageHeight = Math.round((contentH / 72) * CSS_PX_PER_IN);

  const iframe = document.createElement('iframe');
  iframe.setAttribute('sandbox', 'allow-same-origin');
  iframe.setAttribute('title', 'HTML preview');
  iframe.style.cssText = `position:fixed;left:-12000px;top:0;width:${cssWidth}px;height:${cssPageHeight}px;border:0;background:#fff;`;
  document.body.appendChild(iframe);
  iframe.srcdoc = isolatedDocument(html);
  const frameDoc = await waitForFrame(iframe);
  const skippedImages = countSkippedImages(frameDoc);
  const textPieces = collectText(frameDoc);
  const scrollHeight = Math.max(frameDoc.documentElement.scrollHeight, frameDoc.body.scrollHeight, cssPageHeight);
  iframe.style.height = `${scrollHeight}px`;

  const html2canvas = (await import('html2canvas')).default;
  const scale = 2;
  const canvas = await html2canvas(frameDoc.body, {
    scale,
    backgroundColor: '#ffffff',
    useCORS: true,
    width: cssWidth,
    height: scrollHeight,
    windowWidth: cssWidth,
    windowHeight: scrollHeight,
    scrollX: 0,
    scrollY: 0,
    foreignObjectRendering: true,
    onclone: (cloned) => {
      const root = cloned.documentElement;
      const body = cloned.body;
      if (root) {
        root.style.lineHeight = 'normal';
        root.style.background = '#fff';
      }
      if (body) {
        body.style.lineHeight = 'normal';
        body.style.margin = '0';
        body.style.background = '#fff';
      }
      cloned.querySelectorAll('img').forEach((img) => {
        (img as HTMLElement).style.display = 'inline-block';
      });
    },
  });
  iframe.remove();

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(fontBytes, { subset: true });
  const pageSlice = cssPageHeight * scale;
  const breaks = pageBreaks(canvas, pageSlice);
  const pageCount = breaks.length;

  for (let index = 0; index < pageCount; index += 1) {
    const sliceTop = breaks[index];
    const sliceBottom = index + 1 < breaks.length ? breaks[index + 1] : canvas.height;
    const slice = document.createElement('canvas');
    slice.width = canvas.width;
    slice.height = Math.max(1, sliceBottom - sliceTop);
    const ctx = slice.getContext('2d');
    if (!ctx) throw new Error('The page image could not be drawn.');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, slice.width, slice.height);
    ctx.drawImage(canvas, 0, sliceTop, canvas.width, slice.height, 0, 0, canvas.width, slice.height);
    const png = slice.toDataURL('image/png');
    const bytes = Uint8Array.from(atob(png.split(',')[1] || ''), (ch) => ch.charCodeAt(0));
    const image = await doc.embedPng(bytes);
    const page = doc.addPage([PAGE_W, PAGE_H]);
    const drawH = (slice.height / scale) * (contentW / cssWidth);
    page.drawImage(image, { x: margin, y: PAGE_H - margin - drawH, width: contentW, height: drawH });

    const pageTop = sliceTop / scale;
    const pageBottom = sliceBottom / scale;
    for (const piece of textPieces) {
      const mid = piece.y + piece.height / 2;
      if (mid < pageTop || mid >= pageBottom) continue;
      const x = margin + (piece.x / cssWidth) * contentW;
      const top = piece.y - pageTop;
      const y = PAGE_H - margin - ((top + piece.height * 0.8) / cssPageHeight) * contentH;
      const size = Math.max(6, (piece.height / cssPageHeight) * contentH * 0.8);
      try {
        page.drawText(piece.text, {
          x,
          y,
          size,
          font,
          color: rgb(0, 0, 0),
          opacity: 0,
          maxWidth: Math.max(8, (piece.width / cssWidth) * contentW),
        });
      } catch {
        // A glyph the embedded font cannot draw is left to the page image.
      }
    }
  }

  return { bytes: await doc.save(), skippedImages };
}

export function htmlDocumentFromInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) throw new Error('Paste HTML or choose an .html file.');
  return trimmed;
}
