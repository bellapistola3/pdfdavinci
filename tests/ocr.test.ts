import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { createWorker } from 'tesseract.js';

const root = path.join(__dirname, '..');

describe('OCR engine', () => {
  it('recognizes known English and Bulgarian text from a local image', async () => {
    const image = path.join(root, 'tests/fixtures/ocr-sample.png');
    expect(fs.existsSync(image)).toBe(true);
    const worker = await createWorker('bul+eng', 1, {
      langPath: path.join(root, 'public/tesseract/lang'),
      gzip: true,
      cacheMethod: 'none',
    });
    try {
      const result = await worker.recognize(image);
      const text = result.data.text || '';
      console.log('OCR output:\n' + text);
      expect(text.toLowerCase()).toContain('hello');
      expect(text).toMatch(/здравей/i);
    } finally {
      await worker.terminate();
    }
  }, 120000);
});
