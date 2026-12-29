import fontkit from '@pdf-lib/fontkit';
import { PDFDocument, rgb, type PDFFont } from 'pdf-lib';

const PAGE_W = 595.28;
const PAGE_H = 841.89;

export interface HtmlToPdfResult {
  bytes: Uint8Array;
  skippedImages: number;
}

function decode(value: string): string {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function stripTags(html: string): string {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|h[1-6]|li|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim()
  );
}

function wrap(font: PDFFont, text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split('\n')) {
    if (!paragraph.trim()) {
      lines.push('');
      continue;
    }
    const words = paragraph.split(/\s+/);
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
  }
  return lines;
}

async function imageFromSrc(src: string): Promise<{ bytes: Uint8Array; kind: 'png' | 'jpg' } | null> {
  if (src.startsWith('data:image/png;base64,')) {
    const binary = atob(src.slice('data:image/png;base64,'.length));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return { bytes, kind: 'png' };
  }
  if (/^data:image\/jpe?g;base64,/i.test(src)) {
    const binary = atob(src.split(',')[1] || '');
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return { bytes, kind: 'jpg' };
  }
  if (typeof fetch !== 'function') return null;
  try {
    const response = await fetch(src, { mode: 'cors' });
    if (!response.ok) return null;
    const type = response.headers.get('content-type') || '';
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (type.includes('png') || src.toLowerCase().includes('.png')) return { bytes, kind: 'png' };
    if (type.includes('jpeg') || type.includes('jpg') || /\.jpe?g/i.test(src)) return { bytes, kind: 'jpg' };
  } catch {
    return null;
  }
  return null;
}

async function renderInSandbox(html: string): Promise<string> {
  if (typeof document === 'undefined') return html;
  const iframe = document.createElement('iframe');
  iframe.setAttribute('sandbox', 'allow-same-origin');
  iframe.setAttribute('title', 'HTML preview');
  iframe.style.cssText = 'position:fixed;left:-12000px;top:0;width:794px;height:1123px;border:0;';
  document.body.appendChild(iframe);
  const loaded = new Promise<void>((resolve) => {
    iframe.onload = () => resolve();
    window.setTimeout(() => resolve(), 2500);
  });
  iframe.srcdoc = html;
  await loaded;
  const serialized = iframe.contentDocument?.documentElement?.outerHTML || html;
  iframe.remove();
  return serialized;
}

/**
 * Turn HTML into a paginated A4 PDF with selectable text.
 * In the browser the markup is first placed in a sandboxed iframe.
 * Remote images load only when the other site allows the browser to read them.
 */
export async function htmlToPdf(
  html: string,
  fontBytes: ArrayBuffer | Uint8Array,
  marginMm = 15
): Promise<HtmlToPdfResult> {
  const rendered = await renderInSandbox(html);
  html = rendered;
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(fontBytes, { subset: true });
  const margin = Math.max(8, Math.min(30, marginMm)) * 2.83465;
  const maxWidth = PAGE_W - margin * 2;
  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - margin;
  let skippedImages = 0;

  const images = [...html.matchAll(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi)];
  for (const image of images) {
    const loaded = await imageFromSrc(image[1]);
    if (!loaded) {
      skippedImages += 1;
      continue;
    }
    try {
      const embedded = loaded.kind === 'png' ? await doc.embedPng(loaded.bytes) : await doc.embedJpg(loaded.bytes);
      const scale = Math.min(1, maxWidth / embedded.width, 220 / embedded.height);
      const w = embedded.width * scale;
      const h = embedded.height * scale;
      if (y - h < margin) {
        page = doc.addPage([PAGE_W, PAGE_H]);
        y = PAGE_H - margin;
      }
      page.drawImage(embedded, { x: margin, y: y - h, width: w, height: h });
      y -= h + 10;
    } catch {
      skippedImages += 1;
    }
  }

  const text = stripTags(html);
  for (const line of wrap(font, text || ' ', 11, maxWidth)) {
    if (y < margin + 14) {
      page = doc.addPage([PAGE_W, PAGE_H]);
      y = PAGE_H - margin;
    }
    if (line) page.drawText(line, { x: margin, y: y - 11, size: 11, font, color: rgb(0.1, 0.12, 0.16) });
    y -= 15;
  }

  return { bytes: await doc.save(), skippedImages };
}

export function htmlDocumentFromInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) throw new Error('Paste HTML or choose an .html file.');
  return trimmed;
}
