import fontkit from '@pdf-lib/fontkit';
import mammoth from 'mammoth';
import { PDFDocument, rgb } from 'pdf-lib';
import { withBase } from '@/lib/basePath';

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 48;

async function embedFontBytes(): Promise<ArrayBuffer> {
  const response = await fetch(withBase('/standard_fonts/LiberationSans-Regular.ttf'));
  if (!response.ok) throw new Error('The Unicode font for Word to PDF did not load.');
  return response.arrayBuffer();
}

function decodeDataImage(src: string): { bytes: Uint8Array; kind: 'png' | 'jpg' } | null {
  const match = src.match(/^data:image\/(png|jpeg|jpg);base64,(.+)$/i);
  if (!match) return null;
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return { bytes, kind: match[1].toLowerCase() === 'png' ? 'png' : 'jpg' };
}

/**
 * Turn a .docx into a PDF in the browser. Text, including Cyrillic, is drawn
 * with Liberation Sans. Pictures and table cells from the document are kept.
 */
export async function docxArrayBufferToPdf(buffer: ArrayBuffer): Promise<Uint8Array> {
  const html = await mammoth.convertToHtml(
    { arrayBuffer: buffer },
    {
      convertImage: mammoth.images.imgElement((image) =>
        image.read('base64').then((data) => ({ src: `data:${image.contentType};base64,${data}` }))
      ),
    }
  );

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(await embedFontBytes(), { subset: true });
  const color = rgb(0.1, 0.12, 0.16);

  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;

  const ensure = (needed: number) => {
    if (y - needed >= MARGIN) return;
    page = doc.addPage([PAGE_W, PAGE_H]);
    y = PAGE_H - MARGIN;
  };

  const writeLine = (text: string, size: number) => {
    const line = text.trim();
    if (!line) return;
    ensure(size + 5);
    page.drawText(line, { x: MARGIN, y: y - size, size, font, color });
    y -= size + 5;
  };

  const writeWrapped = (text: string, size: number) => {
    const maxW = PAGE_W - MARGIN * 2;
    const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    if (words.length === 0) return;
    let line = '';
    for (const word of words) {
      const trial = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(trial, size) > maxW && line) {
        writeLine(line, size);
        line = word;
      } else {
        line = trial;
      }
    }
    writeLine(line, size);
  };

  const drawImage = async (src: string) => {
    const decoded = decodeDataImage(src);
    if (!decoded) return;
    const image =
      decoded.kind === 'png' ? await doc.embedPng(decoded.bytes) : await doc.embedJpg(decoded.bytes);
    const maxW = PAGE_W - MARGIN * 2;
    const maxH = 360;
    const scale = Math.min(1, maxW / image.width, maxH / image.height);
    const w = image.width * scale;
    const h = image.height * scale;
    ensure(h + 10);
    page.drawImage(image, { x: MARGIN, y: y - h, width: w, height: h });
    y -= h + 10;
  };

  const walk = async (node: Element) => {
    const tag = node.tagName;
    if (tag === 'IMG') {
      await drawImage(node.getAttribute('src') || '');
      return;
    }
    if (tag === 'TABLE') {
      const rows = [...node.querySelectorAll('tr')];
      for (const row of rows) {
        const cells = [...row.querySelectorAll('th,td')].map((cell) => (cell.textContent || '').replace(/\s+/g, ' ').trim());
        writeWrapped(cells.join('  |  '), 11);
      }
      y -= 6;
      return;
    }
    const nested = node.querySelector('img, table');
    if (nested) {
      for (const child of [...node.children]) await walk(child);
      return;
    }
    const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    const size = /^H[1-3]$/.test(tag) ? 16 : 12;
    writeWrapped(text, size);
    y -= 4;
  };

  const tree = new DOMParser().parseFromString(html.value || '', 'text/html');
  const blocks = [...tree.body.children];
  if (blocks.length === 0) {
    const plain = await mammoth.extractRawText({ arrayBuffer: buffer });
    writeWrapped(plain.value || '', 12);
  } else {
    for (const block of blocks) await walk(block);
  }

  if (doc.getPageCount() === 0) doc.addPage([PAGE_W, PAGE_H]);
  return doc.save({ useObjectStreams: true });
}
