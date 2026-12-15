export type DetectedFileType = 'pdf' | 'jpeg' | 'png' | 'webp' | 'zip' | 'unknown';

export function detectFileMagicBytes(buffer: ArrayBuffer): DetectedFileType {
  const bytes = new Uint8Array(buffer, 0, Math.min(buffer.byteLength, 1024));
  if (bytes.length < 4) return 'unknown';

  // %PDF- anywhere in first 1024 bytes
  for (let i = 0; i <= bytes.length - 5; i++) {
    if (
      bytes[i] === 0x25 &&
      bytes[i + 1] === 0x50 &&
      bytes[i + 2] === 0x44 &&
      bytes[i + 3] === 0x46 &&
      bytes[i + 4] === 0x2d
    ) {
      return 'pdf';
    }
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return 'png';
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'webp';
  }

  // ZIP / DOCX: PK\x03\x04
  if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) {
    return 'zip';
  }

  return 'unknown';
}

/**
 * Parses a page range string like "1-3, 5, 8-" into 1-based sorted unique page numbers.
 */
export function parsePageRanges(rangeStr: string, totalPages: number): number[] {
  const trimmed = rangeStr.trim();
  if (!trimmed) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const result = new Set<number>();
  const parts = trimmed.split(',').map((p) => p.trim()).filter(Boolean);

  for (const part of parts) {
    if (part.includes('-')) {
      const [rawStart, rawEnd] = part.split('-').map((s) => s.trim());
      const start = rawStart ? Number(rawStart) : 1;
      const end = rawEnd ? Number(rawEnd) : totalPages;

      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end > totalPages || start > end) {
        throw new Error(`Invalid page range "${part}". Valid pages: 1 to ${totalPages}.`);
      }
      for (let p = start; p <= end; p++) result.add(p);
    } else {
      const num = Number(part);
      if (!Number.isInteger(num) || num < 1 || num > totalPages) {
        throw new Error(`Invalid page number "${part}". Valid pages: 1 to ${totalPages}.`);
      }
      result.add(num);
    }
  }

  return Array.from(result).sort((a, b) => a - b);
}
