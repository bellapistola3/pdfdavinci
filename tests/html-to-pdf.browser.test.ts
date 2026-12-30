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

      const qaHtml = await fetch(new URL('tests/fixtures/qa-page.html', base)).then((response) => response.text());
      const qaEncoded = await page.evaluate(async (html) => {
        const run = (window as unknown as { runHtmlToPdf: (value: string) => Promise<string> }).runHtmlToPdf;
        return run(html);
      }, qaHtml);
      const qaText = await pdfText(Uint8Array.from(Buffer.from(qaEncoded, 'base64')));
      console.log('QA HTML to PDF text:\n' + qaText);
      expect(qaText).toContain('Фактура преглед');
      expect(qaText).toContain('Благодарим ви!');
      expect(qaText).toContain('Thank you for your business.');
      expect(qaText).toContain('Ябълки');

      const ink = await page.evaluate(async (b64) => {
        const pdfjs = (window as unknown as { pdfjsLib: { GlobalWorkerOptions: { workerSrc: string }; getDocument: (opts: { data: Uint8Array }) => { promise: Promise<{ getPage: (n: number) => Promise<{ getViewport: (o: { scale: number }) => { width: number; height: number }; render: (o: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => { promise: Promise<void> } }> }> } } }).pdfjsLib;
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
        const raw = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
        const pdf = await pdfjs.getDocument({ data: raw }).promise;
        const pdfPage = await pdf.getPage(1);
        const viewport = pdfPage.getViewport({ scale: 2 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return { heading: 0, thanks: 0 };
        await pdfPage.render({ canvasContext: ctx, viewport }).promise;
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let heading = 0;
        let thanks = 0;
        let greenMinX = canvas.width;
        let greenMaxX = 0;
        let greenMinY = canvas.height;
        let greenMaxY = 0;
        for (let y = 0; y < canvas.height; y += 1) {
          for (let x = 0; x < canvas.width; x += 1) {
            const i = (y * canvas.width + x) * 4;
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];
            if (r > 150 && r < 220 && g < 90 && b < 80) heading += 1;
            if (g > 90 && g > r + 20 && g > b + 10 && r < 80) {
              greenMinX = Math.min(greenMinX, x);
              greenMaxX = Math.max(greenMaxX, x);
              greenMinY = Math.min(greenMinY, y);
              greenMaxY = Math.max(greenMaxY, y);
            }
          }
        }
        if (greenMaxX > greenMinX && greenMaxY > greenMinY) {
          for (let y = greenMinY + 4; y < greenMaxY - 4; y += 1) {
            for (let x = greenMinX + 4; x < greenMaxX - 4; x += 1) {
              const i = (y * canvas.width + x) * 4;
              if (pixels[i] < 80 && pixels[i + 1] < 80 && pixels[i + 2] < 80) thanks += 1;
            }
          }
        }
        return { heading, thanks };
      }, qaEncoded);

      const emptyError = await page.evaluate(async () => {
        try {
          await (window as unknown as { runHtmlToPdf: (value: string) => Promise<string> }).runHtmlToPdf('   ');
          return '';
        } catch (err) {
          return err instanceof Error ? err.message : String(err);
        }
      });
      expect(emptyError).toBe('EMPTY_FILE');
      console.log('QA HTML ink pixels:', JSON.stringify(ink));
      expect(ink.heading).toBeGreaterThan(80);
      expect(ink.thanks).toBeGreaterThan(40);
      expect(qaText.split('Фактура преглед').length - 1).toBe(1);
      expect(qaText.split('Благодарим ви!').length - 1).toBe(1);

      const longHtml = `<!doctype html><html><body>${Array.from({ length: 40 }, (_, i) => `<p>Line ${i + 1} stays whole TOKEN${i + 1}.</p>`).join('')}</body></html>`;
      const longEncoded = await page.evaluate(async (html) => {
        return (window as unknown as { runHtmlToPdf: (value: string) => Promise<string> }).runHtmlToPdf(html);
      }, longHtml);
      const longText = await pdfText(Uint8Array.from(Buffer.from(longEncoded, 'base64')));
      expect(longText.split('TOKEN30').length - 1).toBe(1);
      expect(longText).toContain('TOKEN40');
    } finally {
      await browser.close();
      await server.close();
    }
  }, 60000);
});
