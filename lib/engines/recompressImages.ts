import {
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

async function shrinkRaster(
  source: CanvasImageSource,
  width: number,
  height: number,
  opts: RecompressOptions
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
  const bytes = await jpegBlob(canvas, opts.quality);
  canvas.width = 0;
  canvas.height = 0;
  if (!bytes) return null;
  return { bytes, width: w, height: h };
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
  dict.delete(PDFName.of('SMask'));
  dict.delete(PDFName.of('Length'));
  doc.context.assign(ref, PDFRawStream.of(dict, image.bytes));
}

/**
 * Re-encode embedded images and leave page content streams alone, so text
 * stays selectable. Images that are not JPEG or 8-bit RGB are skipped.
 */
export async function recompressEmbeddedImages(
  bytes: Uint8Array,
  opts: RecompressOptions
): Promise<{ bytes: Uint8Array; images: number }> {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  let images = 0;

  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    const subtype = obj.dict.lookup(PDFName.of('Subtype'));
    if (!(subtype instanceof PDFName) || !subtype.toString().includes('Image')) continue;
    const filter = obj.dict.lookup(PDFName.of('Filter'));
    let image: { bytes: Uint8Array; width: number; height: number } | null = null;

    const filterName = filter instanceof PDFName ? filter.toString() : '';
    if (filterName.includes('DCTDecode')) {
      const blob = new Blob([new Uint8Array(obj.contents)], { type: 'image/jpeg' });
      const bitmap = await createImageBitmap(blob).catch(() => null);
      if (!bitmap) continue;
      image = await shrinkRaster(bitmap, bitmap.width, bitmap.height, opts);
      bitmap.close();
      if (!image || image.bytes.length >= obj.contents.length) continue;
    } else if (filterName.includes('FlateDecode')) {
      const width = obj.dict.lookup(PDFName.of('Width'));
      const height = obj.dict.lookup(PDFName.of('Height'));
      const color = obj.dict.lookup(PDFName.of('ColorSpace'));
      const bits = obj.dict.lookup(PDFName.of('BitsPerComponent'));
      if (!(width instanceof PDFNumber) || !(height instanceof PDFNumber)) continue;
      if (!(color instanceof PDFName) || !color.toString().includes('DeviceRGB')) continue;
      if (!(bits instanceof PDFNumber) || bits.asNumber() !== 8) continue;
      let decoded: Uint8Array;
      try {
        decoded = decodePDFRawStream(obj).decode();
      } catch {
        continue;
      }
      const w = width.asNumber();
      const h = height.asNumber();
      if (decoded.length < w * h * 3) continue;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) continue;
      const pixels = new Uint8ClampedArray(w * h * 4);
      for (let i = 0, p = 0; i < w * h; i += 1, p += 4) {
        pixels[p] = decoded[i * 3] ?? 0;
        pixels[p + 1] = decoded[i * 3 + 1] ?? 0;
        pixels[p + 2] = decoded[i * 3 + 2] ?? 0;
        pixels[p + 3] = 255;
      }
      ctx.putImageData(new ImageData(pixels, w, h), 0, 0);
      image = await shrinkRaster(canvas, w, h, opts);
      canvas.width = 0;
      canvas.height = 0;
      if (!image) continue;
    } else {
      continue;
    }

    replaceImage(doc, ref, obj.dict, image);
    images += 1;
  }

  const saved = await doc.save({ useObjectStreams: true });
  return { bytes: saved, images };
}
