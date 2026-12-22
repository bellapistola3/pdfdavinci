import { test, expect, type Page } from '@playwright/test';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { PDFDocument } from 'pdf-lib';

const root = path.join(__dirname, '..', 'fixtures');
const file = (name: string) => path.join(root, name);

async function dismiss(page: Page) {
  const reject = page.getByTestId('consent-reject');
  if (await reject.isVisible().catch(() => false)) await reject.click();
}

function pdftotext(pdfPath: string): string {
  return execFileSync('pdftotext', ['-enc', 'UTF-8', pdfPath, '-'], { encoding: 'utf8' });
}

async function compress(page: Page, url: string, fixture: string, level: string, outName: string) {
  await page.goto(url);
  await dismiss(page);
  await page.getByTestId('tool-file-input').setInputFiles(file(fixture));
  await page.getByTestId('compress-level').selectOption(level);
  await page.getByTestId('tool-run').click();
  await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 120000 });
  const summary = await page.getByTestId('tool-result').innerText();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
  const out = path.join(process.cwd(), 'test-results', outName);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await download.saveAs(out);
  return { out, summary, before: fs.statSync(file(fixture)).size, after: fs.statSync(out).size };
}

test.describe('compress generators', () => {
  test.describe.configure({ timeout: 180000 });

  for (const fixture of ['reportlab-ascii85.pdf', 'img2pdf-photo.pdf', 'form-xobject.pdf']) {
    test(`${fixture} shrinks more at Recommended and keeps text`, async ({ page }) => {
      const light = await compress(page, '/en/compress-pdf/', fixture, 'light', `${fixture}-light.pdf`);
      const recommended = await compress(page, '/en/compress-pdf/', fixture, 'recommended', `${fixture}-rec.pdf`);
      expect(light.after).toBeLessThan(light.before);
      expect(recommended.after).toBeLessThan(light.after);
      expect(light.summary).toContain('→');
      expect(recommended.summary).toContain('→');
      const pages = (await PDFDocument.load(fs.readFileSync(recommended.out))).getPageCount();
      expect(pages).toBe((await PDFDocument.load(fs.readFileSync(file(fixture)))).getPageCount());
      const text = pdftotext(recommended.out);
      expect(text).toContain('Hello, world!');
      expect(text).toMatch(/Здравей/);
      expect(pdftotext(light.out)).toContain('Hello, world!');
    });
  }

  test('Bulgarian compress keeps reportlab text and says when a file is not smaller', async ({ page }) => {
    const recommended = await compress(page, '/bg/kompresirane-na-pdf/', 'reportlab-cmyk.pdf', 'recommended', 'bg-cmyk.pdf');
    expect(recommended.after).toBeLessThan(recommended.before);
    expect(pdftotext(recommended.out)).toContain('Здравей');

    await page.goto('/bg/kompresirane-na-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('qa-text-20p.pdf'));
    await page.getByTestId('compress-level').selectOption('light');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const summary = await page.getByTestId('tool-result').innerText();
    expect(summary).toMatch(/→|Не стана по-малък/);
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
    const out = path.join(process.cwd(), 'test-results', 'bg-text-light.pdf');
    await download.saveAs(out);
    expect(pdftotext(out)).toContain('Здравей');
  });

  test('grayscale, CMYK and soft-mask fixtures stay readable after Recommended', async ({ page }) => {
    for (const fixture of ['reportlab-gray.pdf', 'img2pdf-gray.pdf', 'reportlab-cmyk.pdf', 'img2pdf-cmyk.pdf', 'reportlab-softmask.pdf', 'flate-image.pdf', 'rotated-image.pdf']) {
      const result = await compress(page, '/en/compress-pdf/', fixture, 'recommended', `${fixture}-color.pdf`);
      expect(result.after).toBeLessThan(result.before);
      expect((await PDFDocument.load(fs.readFileSync(result.out))).getPageCount()).toBe(1);
      expect(pdftotext(result.out)).toMatch(/Hello, world!|Здравей/);
    }
  });
});
