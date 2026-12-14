import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const outDir = '/opt/cursor/artifacts';
fs.mkdirSync(outDir, { recursive: true });
const base = 'http://127.0.0.1:4173';

async function dismiss(page) {
  const reject = page.getByTestId('consent-reject');
  await reject.waitFor({ state: 'visible', timeout: 8000 }).catch(() => undefined);
  if (await reject.isVisible().catch(() => false)) await reject.click();
  await page.waitForTimeout(300);
}

const shots = [
  { name: 'home-en-1440', url: '/en/', width: 1440, height: 900 },
  { name: 'home-en-390', url: '/en/', width: 390, height: 844 },
  { name: 'home-bg-1440', url: '/bg/', width: 1440, height: 900 },
  { name: 'home-bg-390', url: '/bg/', width: 390, height: 844 },
  { name: 'merge-en-1440', url: '/en/merge-pdf/', width: 1440, height: 900 },
  { name: 'merge-en-390', url: '/en/merge-pdf/', width: 390, height: 844 },
  { name: 'numbers-bg-1440', url: '/bg/nomerirane-na-stranitsi-v-pdf/', width: 1440, height: 900 },
  { name: 'numbers-bg-390', url: '/bg/nomerirane-na-stranitsi-v-pdf/', width: 390, height: 844 },
];

const browser = await chromium.launch({ channel: 'chrome', headless: true });

for (const shot of shots) {
  const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } });
  await page.goto(base + shot.url, { waitUntil: 'networkidle' });
  await dismiss(page);
  await page.waitForTimeout(shot.width > 400 ? 1200 : 200);
  await page.screenshot({ path: path.join(outDir, `${shot.name}.png`) });
  await page.close();
  console.log(shot.name);
}

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(base + '/en/', { waitUntil: 'networkidle' });
await dismiss(desktop);
await desktop.locator('figure').first().scrollIntoViewIfNeeded();
await desktop.waitForTimeout(1500);
await desktop.screenshot({ path: path.join(outDir, 'home-en-showcase-1440.png') });
await desktop.close();
console.log('home-en-showcase-1440');

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: outDir, size: { width: 1440, height: 900 } },
});
const page = await context.newPage();
await page.goto(base + '/en/', { waitUntil: 'networkidle' });
await dismiss(page);
await page.waitForTimeout(1600);
await page.locator('figure').first().scrollIntoViewIfNeeded();
await page.waitForTimeout(2500);
const video = page.video();
await context.close();
const raw = await video.path();
const target = path.join(outDir, 'home-cinematic-en.webm');
fs.copyFileSync(raw, target);
console.log('video', target, fs.statSync(target).size);
await browser.close();
