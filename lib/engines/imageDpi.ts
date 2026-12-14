function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data[i];
    for (let bit = 0; bit < 8; bit++) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out[4] = type.charCodeAt(0);
  out[5] = type.charCodeAt(1);
  out[6] = type.charCodeAt(2);
  out[7] = type.charCodeAt(3);
  out.set(data, 8);
  const crcInput = out.subarray(4, 8 + data.length);
  view.setUint32(8 + data.length, crc32(crcInput));
  return out;
}

/** Inserts or replaces a JFIF APP0 segment so viewers read the chosen DPI. */
export function stampJpegDpi(jpeg: Uint8Array, dpi: number): Uint8Array {
  if (jpeg.length < 4 || jpeg[0] !== 0xff || jpeg[1] !== 0xd8) return jpeg;
  const density = Math.max(1, Math.min(65535, Math.round(dpi)));
  const app0 = new Uint8Array(18);
  app0[0] = 0xff;
  app0[1] = 0xe0;
  app0[2] = 0x00;
  app0[3] = 16;
  app0.set([0x4a, 0x46, 0x49, 0x46, 0x00, 1, 2, 1], 4);
  app0[12] = (density >> 8) & 0xff;
  app0[13] = density & 0xff;
  app0[14] = (density >> 8) & 0xff;
  app0[15] = density & 0xff;

  let rest = jpeg.subarray(2);
  if (rest[0] === 0xff && rest[1] === 0xe0 && rest.length >= 4) {
    const len = (rest[2] << 8) | rest[3];
    rest = rest.subarray(2 + len);
  }
  const out = new Uint8Array(2 + app0.length + rest.length);
  out[0] = 0xff;
  out[1] = 0xd8;
  out.set(app0, 2);
  out.set(rest, 2 + app0.length);
  return out;
}

/** Inserts a pHYs chunk (pixels per metre) after IHDR. */
export function stampPngDpi(png: Uint8Array, dpi: number): Uint8Array {
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  for (let i = 0; i < sig.length; i++) {
    if (png[i] !== sig[i]) return png;
  }
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  const ihdrLen = view.getUint32(8);
  const insertAt = 8 + 8 + ihdrLen + 4;
  const ppm = Math.max(1, Math.round(dpi / 0.0254));
  const data = new Uint8Array(9);
  new DataView(data.buffer).setUint32(0, ppm);
  new DataView(data.buffer).setUint32(4, ppm);
  data[8] = 1;
  const chunk = pngChunk('pHYs', data);
  const out = new Uint8Array(png.length + chunk.length);
  out.set(png.subarray(0, insertAt), 0);
  out.set(chunk, insertAt);
  out.set(png.subarray(insertAt), insertAt + chunk.length);
  return out;
}

export function readJpegSize(jpeg: Uint8Array): { width: number; height: number } | null {
  if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < jpeg.length) {
    if (jpeg[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = jpeg[offset + 1];
    if (marker === 0xd8 || marker === 0xd9) {
      offset += 2;
      continue;
    }
    const len = (jpeg[offset + 2] << 8) | jpeg[offset + 3];
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof) {
      return {
        height: (jpeg[offset + 5] << 8) | jpeg[offset + 6],
        width: (jpeg[offset + 7] << 8) | jpeg[offset + 8],
      };
    }
    offset += 2 + len;
  }
  return null;
}

export function readJpegDpi(jpeg: Uint8Array): number | null {
  if (jpeg.length < 20 || jpeg[2] !== 0xff || jpeg[3] !== 0xe0) return null;
  // JFIF units at offset 2+11 = 13, density at 14
  if (jpeg[13] !== 1) return null;
  return (jpeg[14] << 8) | jpeg[15];
}
