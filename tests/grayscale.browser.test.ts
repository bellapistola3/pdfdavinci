import { describe, expect, it } from 'vitest';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';
import { PDFDocument, rgb } from 'pdf-lib';

describe('Grayscale PDF in the browser', () => {
  it('turns a coloured page into pixels where red, green and blue match', async () => {
    const doc = await PDFDocument.create();
    const pagePdf = doc.addPage([200, 200]);
    pagePdf.drawRectangle({ x: 20, y: 20, width: 120, height: 120, color: rgb(158 / 255, 72 / 255, 100 / 255) });
    const source = Buffer.from(await doc.save()).toString('base64');

    const server = await createServer({
      configFile: false,
      root: process.cwd(),
      publicDir: 'public',
      server: { port: 5201, strictPort: true },
      resolve: { alias: { '@': process.cwd() } },
    });
    await server.listen();
    const base = server.resolvedUrls?.local[0] || 'http://127.0.0.1:5201/';
    const browser = await chromium.launch({ channel: 'chrome' });
    try {
      const page = await browser.newPage();
      const harness = new URL('tests/fixtures/html-to-pdf-harness.html', base).href;
      await page.goto(harness, { waitUntil: 'networkidle' });
      await page.addScriptTag({ content: 'window.process = { env: {} };' });
      await page.addScriptTag({
        type: 'module',
        content: `window.runGray = async (b64) => {
          const engine = await import('/lib/pdfEngine.ts');
          const raw = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
          const file = new File([raw], 'colour.pdf', { type: 'application/pdf' });
          const rendered = await engine.processPdfInRam(file, 1, 0.82, undefined, { dpi: 150, grayscale: true });
          const image = new Image();
          image.src = rendered.pages[0].dataUrl;
          await image.decode();
          const canvas = document.createElement('canvas');
          canvas.width = image.width;
          canvas.height = image.height;
          const ctx = canvas.getContext('2d');
          if (!ctx) return { mismatch: -1, colored: 0, width: 0 };
          ctx.drawImage(image, 0, 0);
          const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          let mismatch = 0;
          let colored = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
            if (Math.abs(r - g) > 2 || Math.abs(g - b) > 2 || Math.abs(r - b) > 2) mismatch += 1;
            if (r < 250 || g < 250 || b < 250) colored += 1;
          }
          return { mismatch, colored, width: canvas.width };
        };`,
      });
      try {
        await page.waitForFunction(() => typeof (window as unknown as { runGray?: unknown }).runGray === 'function', undefined, { timeout: 8000 });
      } catch {
        await page.goto(harness, { waitUntil: 'networkidle' });
        await page.addScriptTag({ content: 'window.process = { env: {} };' });
        await page.addScriptTag({
          type: 'module',
          content: `window.runGray = async (b64) => {
            const engine = await import('/lib/pdfEngine.ts');
            const raw = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
            const file = new File([raw], 'colour.pdf', { type: 'application/pdf' });
            const rendered = await engine.processPdfInRam(file, 1, 0.82, undefined, { dpi: 150, grayscale: true });
            const image = new Image();
            image.src = rendered.pages[0].dataUrl;
            await image.decode();
            const canvas = document.createElement('canvas');
            canvas.width = image.width;
            canvas.height = image.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) return { mismatch: -1, colored: 0, width: 0 };
            ctx.drawImage(image, 0, 0);
            const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let mismatch = 0;
            let colored = 0;
            for (let i = 0; i < pixels.length; i += 4) {
              const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
              if (Math.abs(r - g) > 2 || Math.abs(g - b) > 2 || Math.abs(r - b) > 2) mismatch += 1;
              if (r < 250 || g < 250 || b < 250) colored += 1;
            }
            return { mismatch, colored, width: canvas.width };
          };`,
        });
        await page.waitForFunction(() => typeof (window as unknown as { runGray?: unknown }).runGray === 'function');
      }
      const sample = await page.evaluate(async (b64) => {
        return (window as unknown as { runGray: (value: string) => Promise<{ mismatch: number; colored: number; width: number }> }).runGray(b64);
      }, source);
      console.log('Grayscale sample:', JSON.stringify(sample));
      expect(sample.colored).toBeGreaterThan(100);
      expect(sample.mismatch).toBe(0);
      expect(sample.width).toBeGreaterThan(300);
    } finally {
      await browser.close();
      await server.close();
    }
  }, 60000);
});
