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
      const range = doc.createRange();
      range.selectNodeContents(node);
      for (const rect of [...range.getClientRects()]) {
        if (rect.width < 1 || rect.height < 1) continue;
        pieces.push({ text: text.replace(/\s+/g, ' ').trim(), x: rect.left, y: rect.top, width: rect.width, height: rect.height });
      }
    }
    node = walker.nextNode();
  }
  return pieces;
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
  iframe.srcdoc = sanitizeHtml(html);
  const frameDoc = await waitForFrame(iframe);
  const skippedImages = countSkippedImages(frameDoc);
  const textPieces = collectText(frameDoc);
  const scrollHeight = Math.max(frameDoc.documentElement.scrollHeight, frameDoc.body.scrollHeight, cssPageHeight);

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
  });
  iframe.remove();

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(fontBytes, { subset: true });
  const pageSlice = cssPageHeight * scale;
  const pageCount = Math.max(1, Math.ceil(canvas.height / pageSlice));

  for (let index = 0; index < pageCount; index += 1) {
    const slice = document.createElement('canvas');
    slice.width = canvas.width;
    slice.height = Math.min(pageSlice, canvas.height - index * pageSlice);
    const ctx = slice.getContext('2d');
    if (!ctx) throw new Error('The page image could not be drawn.');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, slice.width, slice.height);
    ctx.drawImage(canvas, 0, index * pageSlice, canvas.width, slice.height, 0, 0, canvas.width, slice.height);
    const png = slice.toDataURL('image/png');
    const bytes = Uint8Array.from(atob(png.split(',')[1] || ''), (ch) => ch.charCodeAt(0));
    const image = await doc.embedPng(bytes);
    const page = doc.addPage([PAGE_W, PAGE_H]);
    const drawH = (slice.height / scale) * (contentW / cssWidth);
    page.drawImage(image, { x: margin, y: PAGE_H - margin - drawH, width: contentW, height: drawH });

    const pageTop = index * cssPageHeight;
    const pageBottom = pageTop + cssPageHeight;
    for (const piece of textPieces) {
      if (piece.y + piece.height < pageTop || piece.y > pageBottom) continue;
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
