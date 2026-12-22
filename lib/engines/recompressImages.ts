import {
  PDFArray,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFRawStream,
  PDFRef,
  decodePDFRawStream,
} from 'pdf-lib';

export interface RecompressOptions {
  maxEdge: number;
  quality: number;
}

function jpegBlob(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array | null> {
  return new Promise((resolve) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          resolve(null);
          return;
        }
        resolve(new Uint8Array(await blob.arrayBuffer()));
      },
      'image/jpeg',
      quality
    );
  });
}

function filterNames(filter: unknown): string[] {
  if (filter instanceof PDFName) return [filter.toString()];
  if (!(filter instanceof PDFArray)) return [];
  const names: string[] = [];
  for (let i = 0; i < filter.size(); i += 1) {
    const item = filter.lookup(i);
    if (item instanceof PDFName) names.push(item.toString());
  }
  return names;
}

function decodeAscii85(bytes: Uint8Array): Uint8Array {
  let text = '';
  for (const byte of bytes) text += String.fromCharCode(byte);
  text = text.replace(/\s/g, '');
  if (text.startsWith('<~')) text = text.slice(2);
  const end = text.indexOf('~>');
  if (end >= 0) text = text.slice(0, end);
  const out: number[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === 'z') {
      out.push(0, 0, 0, 0);
      i += 1;
      continue;
    }
    const chunk = text.slice(i, i + 5);
    i += chunk.length;
    const padded = chunk.padEnd(5, 'u');
    let value = 0;
    for (const ch of padded) value = value * 85 + (ch.charCodeAt(0) - 33);
    const decoded = [(value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255];
    const keep = Math.max(0, chunk.length - 1);
    for (let k = 0; k < keep; k += 1) out.push(decoded[k] ?? 0);
  }
  return new Uint8Array(out);
}

function decodeAsciiHex(bytes: Uint8Array): Uint8Array {
  let hex = '';
  for (const byte of bytes) {
    const ch = String.fromCharCode(byte);
    if (ch === '>') break;
    if (/[0-9A-Fa-f]/.test(ch)) hex += ch;
  }
  if (hex.length % 2 === 1) hex += '0';
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function inflate(bytes: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([new Uint8Array(bytes)]).stream().pipeThrough(new DecompressionStream('deflate'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function decodeUntilJpeg(contents: Uint8Array, filters: string[]): Promise<Uint8Array | null> {
  let data = contents;
  for (const filter of filters) {
    if (filter.includes('DCTDecode')) return data;
    if (filter.includes('ASCII85Decode')) data = decodeAscii85(data);
    else if (filter.includes('ASCIIHexDecode')) data = decodeAsciiHex(data);
    else if (filter.includes('FlateDecode')) data = await inflate(data);
    else return null;
  }
  return null;
}

function decodeArray(dict: PDFRawStream['dict']): number[] | null {
  const decode = dict.lookup(PDFName.of('Decode'));
  if (!(decode instanceof PDFArray) || decode.size() < 2) return null;
  const values: number[] = [];
  for (let i = 0; i < decode.size(); i += 1) {
    const item = decode.lookup(i);
    if (!(item instanceof PDFNumber)) return null;
    values.push(item.asNumber());
  }
  return values;
}

function applyDecode(image: ImageData, decode: number[] | null) {
  if (!decode) return;
  // A Decode pair of 1 then 0 inverts that channel. JPEG bytes do not include
  // the PDF Decode array, so the inversion has to be baked in before re-encoding.
  const invert = decode[0] === 1 && decode[1] === 0;
  if (!invert) return;
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255 - (data[i] ?? 0);
    data[i + 1] = 255 - (data[i + 1] ?? 0);
    data[i + 2] = 255 - (data[i + 2] ?? 0);
  }
}

async function shrinkRaster(
  source: CanvasImageSource,
  width: number,
  height: number,
  opts: RecompressOptions,
  decode: number[] | null
): Promise<{ bytes: Uint8Array; width: number; height: number } | null> {
  const edge = Math.max(width, height);
  const scale = edge > opts.maxEdge ? opts.maxEdge / edge : 1;
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(source, 0, 0, w, h);
  if (decode) {
    const pixels = ctx.getImageData(0, 0, w, h);
    applyDecode(pixels, decode);
    ctx.putImageData(pixels, 0, 0);
  }
  const bytes = await jpegBlob(canvas, opts.quality);
  canvas.width = 0;
  canvas.height = 0;
  if (!bytes) return null;
  return { bytes, width: w, height: h };
}

async function bitmapFromJpeg(jpeg: Uint8Array): Promise<ImageBitmap | null> {
  const blob = new Blob([new Uint8Array(jpeg)], { type: 'image/jpeg' });
  return createImageBitmap(blob).catch(() => null);
}

function replaceImage(
  doc: PDFDocument,
  ref: PDFRef,
  dict: PDFRawStream['dict'],
  image: { bytes: Uint8Array; width: number; height: number }
) {
  dict.set(PDFName.of('Subtype'), PDFName.of('Image'));
  dict.set(PDFName.of('Filter'), PDFName.of('DCTDecode'));
  dict.set(PDFName.of('Width'), PDFNumber.of(image.width));
  dict.set(PDFName.of('Height'), PDFNumber.of(image.height));
  dict.set(PDFName.of('ColorSpace'), PDFName.of('DeviceRGB'));
  dict.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
  dict.delete(PDFName.of('DecodeParms'));
  dict.delete(PDFName.of('Decode'));
  dict.delete(PDFName.of('Length'));
  doc.context.assign(ref, PDFRawStream.of(dict, image.bytes));
}

async function resizeMask(
  doc: PDFDocument,
  maskRef: PDFRef,
  width: number,
  height: number,
  opts: RecompressOptions
) {
  const mask = doc.context.lookup(maskRef);
  if (!(mask instanceof PDFRawStream)) return;
  const filters = filterNames(mask.dict.lookup(PDFName.of('Filter')));
  let bitmap: ImageBitmap | null = null;
  if (filters.some((name) => name.includes('DCTDecode'))) {
    const jpeg = await decodeUntilJpeg(mask.contents, filters);
    if (jpeg) bitmap = await bitmapFromJpeg(jpeg);
  } else {
    const wObj = mask.dict.lookup(PDFName.of('Width'));
    const hObj = mask.dict.lookup(PDFName.of('Height'));
    if (!(wObj instanceof PDFNumber) || !(hObj instanceof PDFNumber)) return;
    let decoded: Uint8Array;
    try {
      decoded = decodePDFRawStream(mask).decode();
    } catch {
      return;
    }
    const w = wObj.asNumber();
    const h = hObj.asNumber();
    if (decoded.length < w * h) return;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pixels = new Uint8ClampedArray(w * h * 4);
    for (let i = 0, p = 0; i < w * h; i += 1, p += 4) {
      const v = decoded[i] ?? 0;
      pixels[p] = v;
      pixels[p + 1] = v;
      pixels[p + 2] = v;
      pixels[p + 3] = 255;
    }
    ctx.putImageData(new ImageData(pixels, w, h), 0, 0);
    bitmap = await createImageBitmap(canvas);
    canvas.width = 0;
    canvas.height = 0;
  }
  if (!bitmap) return;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    bitmap.close();
    return;
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const gray = ctx.getImageData(0, 0, width, height);
  const samples = new Uint8Array(width * height);
  for (let i = 0, p = 0; i < samples.length; i += 1, p += 4) samples[i] = gray.data[p] ?? 0;
  const dict = mask.dict;
  dict.set(PDFName.of('Width'), PDFNumber.of(width));
  dict.set(PDFName.of('Height'), PDFNumber.of(height));
  dict.set(PDFName.of('ColorSpace'), PDFName.of('DeviceGray'));
  dict.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
  dict.delete(PDFName.of('Filter'));
  dict.delete(PDFName.of('DecodeParms'));
  dict.delete(PDFName.of('Decode'));
  dict.delete(PDFName.of('Length'));
  doc.context.assign(maskRef, PDFRawStream.of(dict, samples));
  void opts;
}

async function pdfJsBitmaps(bytes: Uint8Array): Promise<ImageBitmap[]> {
  const { withBase } = await import('@/lib/basePath');
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = withBase('/pdf.worker.min.js');
  const loading = pdfjs.getDocument({ data: bytes.slice(), isEvalSupported: false });
  const pdf = await loading.promise;
  const bitmaps: ImageBitmap[] = [];
  const seen = new Set<string>();
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const ops = await page.getOperatorList();
    for (let i = 0; i < ops.fnArray.length; i += 1) {
      if (ops.fnArray[i] !== pdfjs.OPS.paintImageXObject) continue;
      const name = ops.argsArray[i]?.[0];
      if (typeof name !== 'string' || seen.has(name)) continue;
      const img = page.objs.has(name)
        ? page.objs.get(name)
        : page.commonObjs.has(name)
          ? page.commonObjs.get(name)
          : null;
      if (img?.bitmap) {
        seen.add(name);
        bitmaps.push(img.bitmap);
      }
    }
  }
  return bitmaps;
}

async function shrinkBitmap(
  bitmap: ImageBitmap,
  opts: RecompressOptions
): Promise<{ bytes: Uint8Array; width: number; height: number; alpha: Uint8Array | null } | null> {
  const edge = Math.max(bitmap.width, bitmap.height);
  const scale = edge > opts.maxEdge ? opts.maxEdge / edge : 1;
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h);
  let alpha: Uint8Array | null = null;
  for (let i = 3; i < pixels.data.length; i += 4) {
    if ((pixels.data[i] ?? 255) < 255) {
      alpha = new Uint8Array(w * h);
      break;
    }
  }
  if (alpha) {
    for (let i = 0, p = 3; i < alpha.length; i += 1, p += 4) alpha[i] = pixels.data[p] ?? 0;
  }
  const flat = document.createElement('canvas');
  flat.width = w;
  flat.height = h;
  const flatCtx = flat.getContext('2d');
  if (!flatCtx) return null;
  flatCtx.fillStyle = '#ffffff';
  flatCtx.fillRect(0, 0, w, h);
  flatCtx.drawImage(canvas, 0, 0);
  const bytes = await jpegBlob(flat, opts.quality);
  canvas.width = 0;
  canvas.height = 0;
  flat.width = 0;
  flat.height = 0;
  if (!bytes) return null;
  return { bytes, width: w, height: h, alpha };
}

async function deflate(bytes: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([new Uint8Array(bytes)]).stream().pipeThrough(new CompressionStream('deflate'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function writeMask(doc: PDFDocument, maskRef: PDFRef, alpha: Uint8Array, width: number, height: number) {
  const mask = doc.context.lookup(maskRef);
  if (!(mask instanceof PDFRawStream)) return;
  const dict = mask.dict;
  dict.set(PDFName.of('Width'), PDFNumber.of(width));
  dict.set(PDFName.of('Height'), PDFNumber.of(height));
  dict.set(PDFName.of('ColorSpace'), PDFName.of('DeviceGray'));
  dict.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
  dict.set(PDFName.of('Filter'), PDFName.of('FlateDecode'));
  dict.delete(PDFName.of('DecodeParms'));
  dict.delete(PDFName.of('Decode'));
  dict.delete(PDFName.of('Length'));
  doc.context.assign(maskRef, PDFRawStream.of(dict, await deflate(alpha)));
}

/**
 * Re-encode embedded images and leave page content streams alone, so text
 * stays selectable. pdf.js decodes the image, including ASCII85 filter arrays,
 * CMYK, grayscale, and soft masks, so the colours stay as the page shows them.
 */
export async function recompressEmbeddedImages(
  bytes: Uint8Array,
  opts: RecompressOptions
): Promise<{ bytes: Uint8Array; images: number }> {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const maskRefs = new Set<string>();
  const targets: Array<{ ref: PDFRef; obj: PDFRawStream }> = [];

  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    const subtype = obj.dict.lookup(PDFName.of('Subtype'));
    if (!(subtype instanceof PDFName) || !subtype.toString().includes('Image')) continue;
    const smask = obj.dict.get(PDFName.of('SMask'));
    if (smask instanceof PDFRef) maskRefs.add(smask.toString());
  }
  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    if (maskRefs.has(ref.toString())) continue;
    const subtype = obj.dict.lookup(PDFName.of('Subtype'));
    if (!(subtype instanceof PDFName) || !subtype.toString().includes('Image')) continue;
    targets.push({ ref, obj });
  }

  let bitmaps: ImageBitmap[] = [];
  try {
    bitmaps = await pdfJsBitmaps(bytes);
  } catch {
    bitmaps = [];
  }

  let images = 0;
  const used = new Set<number>();
  for (const target of targets) {
    const width = target.obj.dict.lookup(PDFName.of('Width'));
    const height = target.obj.dict.lookup(PDFName.of('Height'));
    if (!(width instanceof PDFNumber) || !(height instanceof PDFNumber)) continue;
    const w = width.asNumber();
    const h = height.asNumber();
    const index = bitmaps.findIndex((bitmap, i) => !used.has(i) && bitmap.width === w && bitmap.height === h);
    if (index < 0) continue;
    used.add(index);
    const bitmap = bitmaps[index];
    if (!bitmap) continue;
    const image = await shrinkBitmap(bitmap, opts);
    if (!image || image.bytes.length >= target.obj.contents.length) continue;
    const smask = target.obj.dict.get(PDFName.of('SMask'));
    replaceImage(doc, target.ref, target.obj.dict, image);
    if (smask instanceof PDFRef && image.alpha) {
      await writeMask(doc, smask, image.alpha, image.width, image.height);
    }
    images += 1;
  }

  const saved = await doc.save({ useObjectStreams: true });
  return { bytes: saved, images };
}
