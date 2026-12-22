import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';
import { TOOL_REGISTRY } from '../../lib/tools/registry';
import { readJpegDpi, readJpegSize } from '../../lib/engines/imageDpi';

const root = path.join(__dirname, '..', 'fixtures');
const file = (name: string) => path.join(root, name);

async function dismiss(page: import('@playwright/test').Page) {
  const reject = page.getByTestId('consent-reject');
  if (await reject.isVisible().catch(() => false)) await reject.click();
}

async function run(
  page: import('@playwright/test').Page,
  url: string,
  files: string[],
  setup?: () => Promise<void>
) {
  await page.goto(url);
  await dismiss(page);
  await expect(page.locator('html')).toHaveAttribute('lang', url.startsWith('/bg') ? 'bg' : 'en');
  await page.getByTestId('tool-file-input').setInputFiles(files);
  await expect(page.getByTestId('tool-run')).toBeVisible();
  if (setup) await setup();
  await page.getByTestId('tool-run').click();
  await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 180000 });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByTestId('tool-download').click(),
  ]);
  const out = path.join(process.cwd(), 'test-results', `${url.replace(/[^\w]+/g, '_')}-${download.suggestedFilename()}`);
  await download.saveAs(out);
  return out;
}

async function pdfPages(p: string) {
  const doc = await PDFDocument.load(fs.readFileSync(p));
  return doc;
}

async function pdfText(p: string) {
  const pdfjs = require('pdfjs-dist/legacy/build/pdf.js') as typeof import('pdfjs-dist');
  const data = new Uint8Array(fs.readFileSync(p));
  const doc = await pdfjs.getDocument({ data, isEvalSupported: false } as Parameters<typeof pdfjs.getDocument>[0]).promise;
  const parts: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    parts.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '));
  }
  return parts.join('\n');
}

test.describe('tools', () => {
  test.describe.configure({ timeout: 180000 });

  for (const tool of TOOL_REGISTRY) {
    for (const lang of ['en', 'bg'] as const) {
      test(`${tool.id} ${lang}`, async ({ page }) => {
        const url = `/${lang}/${tool.slugs[lang]}/`;
        if (tool.id === 'merge-pdf') {
          const out = await run(page, url, [file('sample-en-5p.pdf'), file('sample-mixed-3p.pdf')]);
          expect((await pdfPages(out)).getPageCount()).toBe(8);
        } else if (tool.id === 'split-pdf') {
          const out = await run(page, url, [file('sample-en-5p.pdf')], async () => {
            await page.getByTestId('page-range').fill('1-2');
          });
          expect((await pdfPages(out)).getPageCount()).toBe(2);
        } else if (tool.id === 'organize-pdf') {
          const out = await run(page, url, [file('reorder-2p.pdf')], async () => {
            await page.getByTestId('page-up-1').click();
          });
          const doc = await pdfPages(out);
          expect(doc.getPage(0).getSize().width).toBeCloseTo(320, 0);
        } else if (tool.id === 'delete-pdf-pages') {
          const out = await run(page, url, [file('reorder-2p.pdf')], async () => {
            await page.getByTestId('page-delete-1').check();
          });
          const doc = await pdfPages(out);
          expect(doc.getPageCount()).toBe(1);
          expect(doc.getPage(0).getSize().width).toBeCloseTo(320, 0);
        } else if (tool.id === 'extract-pdf-pages') {
          await page.goto(url);
          await dismiss(page);
          await page.getByTestId('tool-file-input').setInputFiles(file('reorder-2p.pdf'));
          await page.getByTestId('tool-run').click();
          await expect(page.getByTestId('tool-error')).toContainText(lang === 'bg' ? 'диапазон' : 'page range');
          await expect(page.getByTestId('tool-download')).toHaveCount(0);
          const out = await run(page, url, [file('reorder-2p.pdf')], async () => {
            await page.getByTestId('page-range').fill('2');
          });
          const doc = await pdfPages(out);
          expect(doc.getPageCount()).toBe(1);
          expect(doc.getPage(0).getSize().width).toBeCloseTo(320, 0);
        } else if (tool.id === 'rotate-pdf') {
          const out = await run(page, url, [file('sample-en-5p.pdf')]);
          const doc = await pdfPages(out);
          expect(doc.getPageCount()).toBe(5);
          expect(doc.getPage(0).getRotation().angle).toBe(90);
        } else if (tool.id === 'compress-pdf') {
          const out = await run(page, url, [file('sample-en-5p.pdf')]);
          expect((await pdfPages(out)).getPageCount()).toBe(5);
        } else if (tool.id === 'pdf-to-jpg' || tool.id === 'pdf-to-png') {
          const dpi = tool.id === 'pdf-to-jpg' ? '72' : '72';
          const out = await run(page, url, [file('sample-en-5p.pdf')], async () => {
            await page.getByTestId('dpi').selectOption(dpi);
            if (tool.id === 'pdf-to-png') await page.getByTestId('image-format').selectOption('png');
          });
          const zip = await JSZip.loadAsync(fs.readFileSync(out));
          const names = Object.keys(zip.files).filter((name) => !zip.files[name].dir);
          expect(names.length).toBeGreaterThan(0);
          const entry = names.find((name) => name.endsWith(tool.id === 'pdf-to-png' ? '.png' : '.jpg'));
          expect(entry).toBeTruthy();
          const bytes = await zip.files[entry!].async('uint8array');
          if (tool.id === 'pdf-to-jpg') {
            const size = readJpegSize(bytes);
            expect(size?.width).toBeGreaterThan(500);
            expect(size?.width).toBeLessThan(700);
            expect(readJpegDpi(bytes)).toBe(72);
          } else {
            expect(bytes[0]).toBe(137);
          }
        } else if (tool.id === 'pdf-to-word') {
          const out = await run(page, url, [file('sample-en-5p.pdf')]);
          const zip = await JSZip.loadAsync(fs.readFileSync(out));
          const xml = await zip.file('word/document.xml')!.async('string');
          expect(xml).toContain('Hello');
          expect(xml).not.toContain('Generated locally');
        } else if (tool.id === 'pdf-to-text') {
          const out = await run(page, url, [file('sample-en-5p.pdf')]);
          const text = fs.readFileSync(out, 'utf8');
          expect(text).toContain('Hello, world!');
          expect(text).not.toMatch(/Hello\s+,/);
        } else if (tool.id === 'word-to-pdf') {
          const out = await run(page, url, [file('qa-hello.docx')]);
          const text = await pdfText(out);
          expect(text).toContain('Hello');
          expect((await pdfPages(out)).getPageCount()).toBeGreaterThan(0);
        } else if (tool.id === 'jpg-to-pdf') {
          const out = await run(page, url, [file('sample-image.png')]);
          expect((await pdfPages(out)).getPageCount()).toBe(1);
        } else if (tool.id === 'unlock-pdf') {
          const out = await run(page, url, [file('sample-locked.pdf')], async () => {
            await page.getByTestId('password-input').fill('secret123');
          });
          const doc = await pdfPages(out);
          expect(doc.getPageCount()).toBe(5);
        } else if (tool.id === 'add-page-numbers') {
          const out = await run(page, url, [file('sample-en-5p.pdf')]);
          const doc = await pdfPages(out);
          expect(doc.getPageCount()).toBe(5);
          const text = await pdfText(out);
          expect(text).toMatch(lang === 'bg' ? /Страница 1 от/ : /Page 1 of/);
        } else if (tool.id === 'add-watermark') {
          const out = await run(page, url, [file('sample-en-5p.pdf')], async () => {
            await page.getByTestId('watermark-text').fill('DRAFT');
          });
          expect((await pdfPages(out)).getPageCount()).toBe(5);
          expect(await pdfText(out)).toContain('DRAFT');
        } else if (tool.id === 'sign-pdf') {
          const out = await run(page, url, [file('sample-en-5p.pdf')], async () => {
            await page.getByTestId('sign-text').fill('A. Petrova');
          });
          expect((await pdfPages(out)).getPageCount()).toBe(5);
          expect(await pdfText(out)).toContain('A. Petrova');
        } else if (tool.id === 'crop-pdf') {
          const before = await PDFDocument.load(fs.readFileSync(file('sample-en-5p.pdf')));
          const width = before.getPage(0).getCropBox().width;
          const out = await run(page, url, [file('sample-en-5p.pdf')], async () => {
            await page.getByTestId('crop-margin').fill('10');
          });
          const after = await pdfPages(out);
          expect(after.getPage(0).getCropBox().width).toBeLessThan(width - 20);
        } else if (tool.id === 'flatten-pdf' || tool.id === 'remove-metadata' || tool.id === 'grayscale-pdf') {
          const out = await run(page, url, [tool.id === 'remove-metadata' ? file('meta-title.pdf') : file('sample-en-5p.pdf')]);
          const doc = await pdfPages(out);
          expect(doc.getPageCount()).toBe(5);
          if (tool.id === 'remove-metadata') expect(doc.getTitle() || '').toBe('');
        } else {
          throw new Error(`No e2e case for ${tool.id}`);
        }
      });
    }
  }
});
