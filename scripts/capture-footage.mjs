import { chromium } from '@playwright/test';
import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const fixtures = path.join(process.cwd(), 'tests', 'fixtures');
const outDir = path.join(process.cwd(), 'public', 'media');
const rawDir = path.join(process.cwd(), 'tmp-footage');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(rawDir, { recursive: true });

const scenes = [
  {
    id: 'merge',
    url: '/en/merge-pdf/',
    files: ['sample-en-5p.pdf', 'sample-mixed-3p.pdf'],
  },
  {
    id: 'images',
    url: '/en/pdf-to-jpg/',
    files: ['sample-en-5p.pdf'],
  },
  {
    id: 'word',
    url: '/en/pdf-to-word/',
    files: ['sample-en-5p.pdf'],
  },
];

function run(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: 'inherit' });
  if (result.status !== 0) throw new Error(`${cmd} failed for ${args[args.length - 1]}`);
}

async function record(scene) {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const dir = path.join(rawDir, scene.id);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir, size: { width: 1280, height: 720 } },
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(base + scene.url, { waitUntil: 'networkidle' });
  const reject = page.getByTestId('consent-reject');
  if (await reject.isVisible({ timeout: 4000 }).catch(() => false)) await reject.click();
  await page.getByTestId('tool-file-input').setInputFiles(scene.files.map((name) => path.join(fixtures, name)));
  await page.getByTestId('tool-run').waitFor();
  await page.waitForTimeout(1100);
  await page.getByTestId('tool-run').click();
  await page.getByTestId('tool-download').waitFor({ timeout: 120000 });
  await page.waitForTimeout(2400);
  const video = page.video();
  await context.close();
  await browser.close();
  return video.path();
}

function encode(raw, id) {
  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', raw], { encoding: 'utf8' });
  const duration = Number.parseFloat(probe.stdout || '8') || 8;
  const start = Math.max(0, duration - 8).toFixed(2);
  const webm = path.join(outDir, `${id}.webm`);
  const mp4 = path.join(outDir, `${id}.mp4`);
  const poster = path.join(outDir, `${id}.webp`);
  const vf = 'scale=960:540:flags=lanczos,fps=24';
  const input = ['-y', '-ss', start, '-t', '8', '-i', raw, '-an', '-vf', vf];
  run('ffmpeg', [...input, '-c:v', 'libaom-av1', '-crf', '36', '-b:v', '0', '-cpu-used', '8', '-row-mt', '1', webm]);
  run('ffmpeg', [...input, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'main', '-crf', '28', '-preset', 'veryfast', '-movflags', '+faststart', mp4]);
  run('ffmpeg', ['-y', '-sseof', '-0.35', '-i', raw, '-frames:v', '1', '-vf', 'scale=960:540:flags=lanczos', '-c:v', 'libwebp', '-quality', '68', poster]);
  for (const file of [webm, mp4]) {
    const size = fs.statSync(file).size;
    console.log(id, path.basename(file), `${Math.round(size / 1024)} KB`);
    if (size > 1.5 * 1024 * 1024) throw new Error(`${file} is over 1.5 MB`);
  }
  console.log(id, 'poster', `${Math.round(fs.statSync(poster).size / 1024)} KB`);
}

for (const scene of scenes) {
  console.log('recording', scene.id);
  const raw = await record(scene);
  encode(raw, scene.id);
}
fs.rmSync(rawDir, { recursive: true, force: true });
console.log('footage ready');
