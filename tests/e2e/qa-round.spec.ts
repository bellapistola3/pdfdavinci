import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';
import { readJpegSize, readJpegDpi } from '../../lib/engines/imageDpi';

const root = path.join(__dirname, '..', 'fixtures');
const file = (name: string) => path.join(root, name);

async function dismiss(page: import('@playwright/test').Page) {
  const reject = page.getByTestId('consent-reject');
  if (await reject.isVisible().catch(() => false)) await reject.click();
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

test.describe('qa round', () => {
  test.describe.configure({ timeout: 180000 });

  test('legacy tool urls render their own tool', async ({ page }) => {
    const cases = [
      ['/pages/merge-pdf-online/', 'Merge PDF'],
      ['/pages/split-pdf-online/', 'Split PDF'],
      ['/pages/compress-pdf-online/', 'Compress PDF'],
      ['/pages/unlock-pdf-online/', 'Unlock a PDF'],
      ['/pages/word-to-pdf-converter/', 'Word to PDF'],
      ['/bg/obedinqvane-na-pdf/', 'Обединяване'],
      ['/bg/namalqne-na-razmer-na-pdf/', 'Компресиране'],
    ] as const;
    for (const [url, heading] of cases) {
      await page.goto(url);
      await dismiss(page);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
      await expect(page.getByTestId('tool-select')).toBeVisible();
      await expect(page.getByRole('heading', { level: 1 })).not.toContainText('PDF to JPG');
    }
  });

  test('merge reorder and password field', async ({ page }) => {
    await page.goto('/en/merge-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles([file('sample-en-5p.pdf'), file('reorder-2p.pdf')]);
    await expect(page.getByTestId('password-input')).toBeVisible();
    await page.getByRole('button', { name: 'Move up' }).nth(1).click();
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const out = path.join(process.cwd(), 'test-results', 'qa-merge.pdf');
    await download.saveAs(out);
    const doc = await PDFDocument.load(fs.readFileSync(out));
    expect(doc.getPageCount()).toBe(7);
    expect(doc.getPage(1).getSize().width).toBeCloseTo(320, 0);
  });

  test('split writes PDFs by range and per page', async ({ page }) => {
    await page.goto('/en/split-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-en-5p.pdf'));
    await page.getByTestId('page-range').fill('1-2');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const [rangeDl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const rangePath = path.join(process.cwd(), 'test-results', 'qa-split-range.pdf');
    await rangeDl.saveAs(rangePath);
    expect((await PDFDocument.load(fs.readFileSync(rangePath))).getPageCount()).toBe(2);

    await page.goto('/en/split-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-en-5p.pdf'));
    await page.getByTestId('split-mode').selectOption('all_pages');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const [zipDl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const zipPath = path.join(process.cwd(), 'test-results', 'qa-split.zip');
    await zipDl.saveAs(zipPath);
    const zip = await JSZip.loadAsync(fs.readFileSync(zipPath));
    const names = Object.keys(zip.files).filter((name) => name.endsWith('.pdf'));
    expect(names.length).toBe(5);
    const first = await zip.files[names[0]].async('uint8array');
    expect((await PDFDocument.load(first)).getPageCount()).toBe(1);
  });

  test('compress reports size and stays a PDF', async ({ page }) => {
    await page.goto('/en/compress-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('qa-20mb.pdf'));
    await page.getByTestId('compress-level').selectOption('recommended');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 180000 });
    const summary = await page.getByTestId('tool-result').innerText();
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const out = path.join(process.cwd(), 'test-results', 'qa-compressed.pdf');
    await download.saveAs(out);
    const size = fs.statSync(out).size;
    if (summary.includes('Not smaller') || summary.includes('Не стана по-малък')) {
      expect(size).toBeGreaterThan(1024);
    } else {
      expect(size).toBeLessThan(fs.statSync(file('qa-20mb.pdf')).size);
    }
    expect((await PDFDocument.load(fs.readFileSync(out))).getPageCount()).toBe(1);
    expect(summary).toMatch(/→|Not smaller|Не стана по-малък/);
    expect(download.suggestedFilename()).toMatch(/\.pdf$/);
  });

  test('unlock removes the password', async ({ page }) => {
    await page.goto('/en/unlock-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-locked.pdf'));
    await page.getByTestId('password-input').fill('secret123');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const out = path.join(process.cwd(), 'test-results', 'qa-unlocked.pdf');
    await download.saveAs(out);
    const doc = await PDFDocument.load(fs.readFileSync(out));
    expect(doc.getPageCount()).toBe(5);
  });

  test('word to pdf and pdf to word keep the text', async ({ page }) => {
    await page.goto('/en/word-to-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('qa-hello.docx'));
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const [pdfDl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const pdfOut = path.join(process.cwd(), 'test-results', 'qa-from-docx.pdf');
    await pdfDl.saveAs(pdfOut);
    expect(await pdfText(pdfOut)).toContain('Hello');

    await page.goto('/en/pdf-to-word/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-en-5p.pdf'));
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const [docDl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const docOut = path.join(process.cwd(), 'test-results', 'qa-out.docx');
    await docDl.saveAs(docOut);
    const zip = await JSZip.loadAsync(fs.readFileSync(docOut));
    const xml = await zip.file('word/document.xml')!.async('string');
    expect(xml).toContain('Hello');
    expect(docDl.suggestedFilename()).toMatch(/\.docx$/);
  });

  test('300 DPI jpg matches the stated A4 size', async ({ page }) => {
    await page.goto('/en/pdf-to-jpg/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-en-5p.pdf'));
    await page.getByTestId('dpi').selectOption('300');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 180000 });
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const out = path.join(process.cwd(), 'test-results', 'qa-300.zip');
    await download.saveAs(out);
    const zip = await JSZip.loadAsync(fs.readFileSync(out));
    const name = Object.keys(zip.files).find((entry) => entry.endsWith('.jpg'));
    expect(name).toBeTruthy();
    const bytes = await zip.files[name!].async('uint8array');
    const size = readJpegSize(bytes);
    expect(size?.width).toBeGreaterThan(2400);
    expect(size?.height).toBeGreaterThan(3400);
    expect(readJpegDpi(bytes)).toBe(300);
  });

  test('home has no studio mock and language links match the page', async ({ page }, info) => {
    await page.goto('/en/');
    await dismiss(page);
    await expect(page.locator('body')).not.toContainText('Interactive Studio Preview');
    await page.goto('/en/merge-pdf/');
    await dismiss(page);
    const bg = await page.locator('a[hreflang="bg"]').getAttribute('href');
    expect(bg).toContain('/bg/');
    if (info.project.name === 'mobile') {
      await expect(page.getByRole('button', { name: /menu/i })).toBeVisible();
      await page.getByRole('button', { name: /menu/i }).click();
      await expect(page.getByRole('link', { name: 'All tools' })).toBeVisible();
    }
    await page.goto('/bg/obedinyavane-na-pdf/');
    await dismiss(page);
    await expect(page.locator('html')).toHaveAttribute('lang', 'bg');
    const en = await page.locator('a[hreflang="en"]').getAttribute('href');
    expect(en).toContain('/en/');
  });

  test('contact form is on the page', async ({ page }) => {
    await page.goto('/en/contact/');
    await dismiss(page);
    await expect(page.getByTestId('contact-form')).toBeVisible();
    await expect(page.getByRole('link', { name: 'office@pdfdavinci.com' }).first()).toBeVisible();
    await expect(page.locator('a[href="mailto:support@pdfdavinci.com"]').first()).toBeVisible();
    await page.goto('/bg/kontakti/');
    await dismiss(page);
    await expect(page.locator('a[href="mailto:support@pdfdavinci.com"]').first()).toBeVisible();
    await expect(page.locator('a[href="mailto:office@pdfdavinci.com"]').first()).toBeVisible();
    await page.goto('/favicon.ico');
    expect(page.url()).toContain('favicon.ico');
  });
});
