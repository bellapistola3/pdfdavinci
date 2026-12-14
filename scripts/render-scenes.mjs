import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { spawnSync } from 'child_process';

const outDir = path.join(process.cwd(), 'public', 'media');
fs.mkdirSync(outDir, { recursive: true });
const W = 640;
const H = 360;
const FRAMES = 48;

function crc32(data) {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    c ^= data[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
function png(rgba) {
  const raw = Buffer.alloc((W * 4 + 1) * H);
  for (let y = 0; y < H; y++) {
    const row = y * (W * 4 + 1);
    raw[row] = 0;
    rgba.copy(raw, row + 1, y * W * 4, (y + 1) * W * 4);
  }
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 1 })), chunk('IEND', Buffer.alloc(0))]);
}
function set(buf, x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 4;
  buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = a;
}
function rect(buf, x, y, w, h, r, g, b) {
  const x0 = Math.max(0, x | 0);
  const y0 = Math.max(0, y | 0);
  const x1 = Math.min(W, (x + w) | 0);
  const y1 = Math.min(H, (y + h) | 0);
  for (let yy = y0; yy < y1; yy++) {
    for (let xx = x0; xx < x1; xx++) set(buf, xx, yy, r, g, b);
  }
}
function paper(buf, x, y) {
  rect(buf, x + 8, y + 10, 110, 150, 30, 27, 75);
  rect(buf, x, y, 110, 150, 248, 250, 252);
  for (let i = 0; i < 6; i++) rect(buf, x + 14, y + 22 + i * 16, 78, 5, 199, 210, 254);
}
function frame(scene, t) {
  const buf = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) {
    const k = y / H;
    rect(buf, 0, y, W, 1, 30 + k * 20, 27, 75 + k * 40);
  }
  rect(buf, 460, 30, 120, 120, 255, 255, 255);
  for (let i = 0; i < 120; i++) set(buf, 460 + i, 30, 255, 255, 255, 40);
  if (scene === 'merge') {
    const s = Math.sin(t) * 26;
    paper(buf, 150 + s, 90);
    paper(buf, 250, 80);
    paper(buf, 350 - s, 96);
  } else if (scene === 'images') {
    paper(buf, 80, 90);
    for (let i = 0; i < 4; i++) {
      const x = 300 + (i % 2) * 120;
      const y = 70 + Math.floor(i / 2) * 120 + Math.sin(t + i) * 6;
      rect(buf, x, y, 100, 90, i % 2 ? 253 : 191, i % 2 ? 230 : 219, i % 2 ? 138 : 254);
    }
  } else {
    paper(buf, 120, 80);
    rect(buf, 320, 80, 200, 180, 238, 242, 255);
    for (let i = 0; i < 6; i++) {
      const w = 60 + ((Math.sin(t + i) + 1) / 2) * 100;
      rect(buf, 340, 100 + i * 22, w, 6, 49, 46, 129);
    }
  }
  return buf;
}

for (const scene of ['merge', 'images', 'word']) {
  const dir = path.join(outDir, scene);
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < FRAMES; i++) {
    fs.writeFileSync(path.join(dir, `f${String(i).padStart(3, '0')}.png`), png(frame(scene, (i / FRAMES) * Math.PI * 2)));
  }
  const webm = path.join(outDir, `${scene}.webm`);
  const mp4 = path.join(outDir, `${scene}.mp4`);
  const poster = path.join(outDir, `${scene}.webp`);
  const args = ['-y', '-framerate', '16', '-i', path.join(dir, 'f%03d.png')];
  spawnSync('ffmpeg', [...args, '-c:v', 'libaom-av1', '-crf', '40', '-b:v', '0', '-cpu-used', '8', '-an', webm], { stdio: 'inherit' });
  spawnSync('ffmpeg', [...args, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '30', '-movflags', '+faststart', '-an', mp4], { stdio: 'inherit' });
  spawnSync('ffmpeg', ['-y', '-i', path.join(dir, 'f000.png'), '-c:v', 'libwebp', '-quality', '70', poster], { stdio: 'inherit' });
  fs.rmSync(dir, { recursive: true, force: true });
  for (const file of [webm, mp4]) {
    const size = fs.statSync(file).size;
    console.log(path.basename(file), (size / 1024).toFixed(0) + ' KB');
    if (size > 1.5 * 1024 * 1024) throw new Error(file + ' is over 1.5 MB');
  }
}
