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

function imageCount(pdfPath: string): number {
  const script = `
from pypdf import PdfReader
r = PdfReader(${JSON.stringify(pdfPath)})
n = 0
for page in r.pages:
    resources = page.get('/Resources')
    if resources is None:
        continue
    resources = resources.get_object()
    xobjects = resources.get('/XObject')
    if xobjects is None:
        continue
    for obj in xobjects.get_object().values():
        obj = obj.get_object()
        if obj.get('/Subtype') == '/Image':
            n += 1
print(n)
`;
  return Number(execFileSync('python3', ['-c', script], { encoding: 'utf8' }).trim());
}

async function download(page: Page, name: string) {
  const [item] = await Promise.all([page.waitForEvent('download'), page.getByTestId('tool-download').click()]);
  const out = path.join(process.cwd(), 'test-results', name);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await item.saveAs(out);
  return out;
}

test.describe('qa round 2', () => {
  test.describe.configure({ timeout: 240000 });

  test('word to pdf keeps Bulgarian text, a table and an image', async ({ page }) => {
    await page.goto('/en/word-to-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('qa-bg.docx'));
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const out = await download(page, 'qa-bg-word.pdf');
    const text = pdftotext(out);
    expect(text).toContain('Здравей');
    expect(text).toContain('София');
    expect(text).not.toContain('?');
    expect(imageCount(out)).toBeGreaterThanOrEqual(1);
  });

  test('recommended compression shrinks the photo PDF and keeps text selectable', async ({ page }) => {
    await page.goto('/en/compress-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('qa-text-20p.pdf'));
    await page.getByTestId('compress-level').selectOption('recommended');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const textOut = await download(page, 'qa-text-compressed.pdf');
    const text = pdftotext(textOut);
    expect(text).toContain('Hello, world!');
    expect(text).toContain('Здравей');
    expect(text.length).toBeGreaterThan(40);

    await page.goto('/en/compress-pdf/');
    await dismiss(page);
    const before = fs.statSync(file('qa-photo-10p.pdf')).size;
    await page.getByTestId('tool-file-input').setInputFiles(file('qa-photo-10p.pdf'));
    await page.getByTestId('compress-level').selectOption('recommended');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 240000 });
    const summary = await page.getByTestId('tool-result').innerText();
    const photoOut = await download(page, 'qa-photo-compressed.pdf');
    const after = fs.statSync(photoOut).size;
    expect(summary).toContain('→');
    expect(after).toBeLessThan(before * 0.7);
    expect((await PDFDocument.load(fs.readFileSync(photoOut))).getPageCount()).toBe(10);
    expect(pdftotext(photoOut)).toContain('Photo page 1');
  });

  test('light compression keeps text selectable', async ({ page }) => {
    await page.goto('/en/compress-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('qa-text-20p.pdf'));
    await page.getByTestId('compress-level').selectOption('light');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const out = await download(page, 'qa-text-light.pdf');
    expect(pdftotext(out)).toContain('Hello, world!');
  });

  test('owner-restriction PDFs open with no password and unlock keeps text', async ({ page }) => {
    for (const name of ['owner-rc4.pdf', 'owner-aes.pdf']) {
      await page.goto('/en/unlock-pdf/');
      await dismiss(page);
      await page.getByTestId('tool-file-input').setInputFiles(file(name));
      await expect(page.getByTestId('password-input')).toHaveValue('');
      await page.getByTestId('tool-run').click();
      await expect(page.getByTestId('tool-error')).toHaveCount(0);
      await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 120000 });
      const out = await download(page, `unlocked-${name}`);
      const text = pdftotext(out);
      expect(text).toContain('Hello, world!');
      await PDFDocument.load(fs.readFileSync(out));
    }
  });

  test('a real password still yields the original text', async ({ page }) => {
    await page.goto('/bg/pdf-v-tekst/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-locked.pdf'));
    await page.getByTestId('password-input').fill('secret123');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 120000 });
    const textOut = await download(page, 'locked-text.txt');
    const text = fs.readFileSync(textOut, 'utf8');
    expect(text).toContain('Hello, world!');
    expect(text).not.toContain('No embedded text layer');

    await page.goto('/en/pdf-to-word/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-locked.pdf'));
    await page.getByTestId('password-input').fill('secret123');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 120000 });
    const docx = await download(page, 'locked-word.docx');
    const xml = execFileSync('unzip', ['-p', docx, 'word/document.xml'], { encoding: 'utf8' });
    expect(xml).toContain('Hello');
    expect(xml).not.toContain('No embedded text layer');
  });

  test('split shows a clear error for a reversed range and a missing page', async ({ page }) => {
    await page.goto('/en/split-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-en-5p.pdf'));
    await page.getByTestId('page-range').fill('4-2');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-error')).toContainText('not valid');
    await expect(page.getByTestId('tool-download')).toHaveCount(0);

    await page.goto('/bg/razdelyane-na-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-en-5p.pdf'));
    await page.getByTestId('page-range').fill('9');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-error')).toContainText('Невалиден диапазон');
    await expect(page.getByTestId('tool-download')).toHaveCount(0);
  });

  test('Bulgarian pages use Bulgarian cookie copy and a short banner', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/bg/');
    const banner = page.getByRole('dialog');
    await expect(banner).toContainText('Приеми всички');
    await expect(banner).toContainText('Откажи незадължителните');
    await expect(banner).not.toContainText('Accept All');
    await expect(banner).not.toContainText('Cookie & Privacy Preferences');
    const box = await banner.boundingBox();
    expect(box?.height ?? 999).toBeLessThan(130);

    await page.goto('/bg/otklyuchvane-na-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-locked.pdf'));
    await page.getByTestId('password-input').fill('wrong-password');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-error')).toContainText('Тази парола не отвори');
  });

  test('guide hreflang points at the matching Bulgarian article', async ({ page }) => {
    const pairs = [
      ['/en/guides/which-dpi/', 'koi-dpi'],
      ['/en/guides/pdf-to-word/', 'pdf-v-word'],
      ['/en/guides/pdf-to-text/', 'pdf-v-tekst'],
      ['/en/guides/word-to-pdf-on-your-computer/', 'word-v-pdf-na-kompiutara'],
    ] as const;
    for (const [url, slug] of pairs) {
      await page.goto(url);
      const href = await page.locator('link[rel="alternate"][hreflang="bg"]').getAttribute('href');
      expect(href).toContain(`/bg/ruchovodstva/${slug}/`);
      expect(href).not.toContain('bezopasno-li-e');
    }
  });

  test('root build asset paths resolve at the site root', async ({ page }) => {
    for (const asset of ['/favicon.ico', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/og-cover.png']) {
      const response = await page.request.get(asset);
      expect(response.status(), asset).toBe(200);
    }
    const manifest = await (await page.request.get('/manifest.webmanifest')).json();
    expect(manifest.start_url).toBe('/en/');
    expect(JSON.stringify(manifest.icons)).not.toContain('pdfdavinci');
    await page.goto('/en/');
    const html = await page.content();
    expect(html).toContain('/favicon.ico');
    expect(html).not.toContain('/pdfdavinci/favicon.ico');
    expect(html).toContain('/og-cover.png');
  });

  test('edit tools keep text for a normal PDF and a password PDF', async ({ page }) => {
    const cases = [
      { path: '/en/sign-pdf/', setup: async () => page.getByTestId('sign-text').fill('А. Петрова') },
      { path: '/en/crop-pdf/', setup: async () => page.getByTestId('crop-margin').fill('8') },
      { path: '/en/flatten-pdf/', setup: async () => undefined },
      { path: '/en/remove-pdf-metadata/', setup: async () => undefined },
    ];
    for (const item of cases) {
      await page.goto(item.path);
      await dismiss(page);
      await page.getByTestId('tool-file-input').setInputFiles(file('qa-text-20p.pdf'));
      await item.setup();
      await page.getByTestId('tool-run').click();
      await expect(page.getByTestId('tool-download')).toBeVisible();
      const out = await download(page, `edit-${path.basename(item.path)}.pdf`);
      const text = pdftotext(out);
      expect(text).toContain('Hello, world!');
      if (item.path.includes('sign')) expect(text).toContain('Петрова');

      await page.goto(item.path);
      await dismiss(page);
      await page.getByTestId('tool-file-input').setInputFiles(file('sample-locked.pdf'));
      await page.getByTestId('password-input').fill('secret123');
      await item.setup();
      await page.getByTestId('tool-run').click();
      await expect(page.getByTestId('tool-error')).toHaveCount(0);
      await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 120000 });
      const locked = await download(page, `edit-locked-${path.basename(item.path)}.pdf`);
      expect(pdftotext(locked)).toContain('Hello, world!');
    }

    await page.goto('/en/grayscale-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-en-5p.pdf'));
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible();
    const gray = await download(page, 'gray.pdf');
    expect((await PDFDocument.load(fs.readFileSync(gray))).getPageCount()).toBe(5);

    await page.goto('/en/grayscale-pdf/');
    await dismiss(page);
    await page.getByTestId('tool-file-input').setInputFiles(file('sample-locked.pdf'));
    await page.getByTestId('password-input').fill('secret123');
    await page.getByTestId('tool-run').click();
    await expect(page.getByTestId('tool-download')).toBeVisible({ timeout: 120000 });
    const grayLocked = await download(page, 'gray-locked.pdf');
    expect((await PDFDocument.load(fs.readFileSync(grayLocked))).getPageCount()).toBe(5);
  });
});
