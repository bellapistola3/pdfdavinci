import { describe, expect, it } from 'vitest';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const HTML = `<!doctype html><html><head><style>
  h1 { color: #b91c1c; }
  table { border-collapse: collapse; }
  td { border: 1px solid #0f766e; background: #ecfdf5; padding: 6px; }
</style></head><body>
  <h1>Здравей свят</h1>
  <table><tr><td>Фактура</td><td>42</td></tr></table>
</body></html>`;

async function pdfText(bytes: Uint8Array): Promise<string> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.js');
  const pdf = await pdfjs.getDocument({ data: bytes, useSystemFonts: true }).promise;
  const parts: string[] = [];
  for (let i = 1; i <= pdf.numPages; i += 1) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    parts.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '));
  }
  await pdf.destroy();
  return parts.join('\n');
}

describe('HTML to PDF in the browser', () => {
  it('keeps a styled table, a coloured heading and Cyrillic, and the page image is not blank', async () => {
    const server = await createServer({
      configFile: false,
      root: process.cwd(),
      publicDir: 'public',
      server: { port: 5199, strictPort: true },
      resolve: { alias: { '@': process.cwd() } },
    });
    await server.listen();
    const base = server.resolvedUrls?.local[0] || 'http://127.0.0.1:5199/';
    const browser = await chromium.launch({ channel: 'chrome' });
    try {
      const page = await browser.newPage();
      await page.goto(new URL('tests/fixtures/html-to-pdf-harness.html', base).href, { waitUntil: 'networkidle' });
      const encoded = await page.evaluate(async (html) => {
        const run = (window as unknown as { runHtmlToPdf: (value: string) => Promise<string> }).runHtmlToPdf;
        return run(html);
      }, HTML);
      const bytes = Uint8Array.from(Buffer.from(encoded, 'base64'));
      const text = await pdfText(bytes);
      console.log('HTML to PDF text:\n' + text);
      expect(text).toContain('Здравей свят');
      expect(text).toContain('Фактура');
      expect(text).toContain('42');

      await page.addScriptTag({ url: new URL('node_modules/pdfjs-dist/build/pdf.js', base).href });
      const painted = await page.evaluate(async (b64) => {
        const pdfjs = (window as unknown as { pdfjsLib: { GlobalWorkerOptions: { workerSrc: string }; getDocument: (opts: { data: Uint8Array }) => { promise: Promise<{ getPage: (n: number) => Promise<{ getViewport: (o: { scale: number }) => { width: number; height: number }; render: (o: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => { promise: Promise<void> } }> }> } } }).pdfjsLib;
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
        const raw = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
        const pdf = await pdfjs.getDocument({ data: raw }).promise;
        const pdfPage = await pdf.getPage(1);
        const viewport = pdfPage.getViewport({ scale: 1 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return 0;
        await pdfPage.render({ canvasContext: ctx, viewport }).promise;
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let colored = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          if (pixels[i] < 250 || pixels[i + 1] < 250 || pixels[i + 2] < 250) colored += 1;
        }
        return colored;
      }, encoded);
      console.log('HTML to PDF non-white pixels:', painted);
      expect(painted).toBeGreaterThan(200);
    } finally {
      await browser.close();
      await server.close();
    }
  }, 60000);
});
