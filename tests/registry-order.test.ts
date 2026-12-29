import { describe, expect, it } from 'vitest';
import { TOOL_REGISTRY, getReadyTools } from '../lib/tools/registry';

const EXPECTED = [
  'compress-pdf',
  'merge-pdf',
  'split-pdf',
  'pdf-to-word',
  'word-to-pdf',
  'jpg-to-pdf',
  'ocr-pdf',
  'excel-to-pdf',
  'pdf-to-excel',
  'powerpoint-to-pdf',
  'html-to-pdf',
  'pdf-to-jpg',
  'sign-pdf',
  'unlock-pdf',
  'rotate-pdf',
  'delete-pdf-pages',
  'organize-pdf',
  'extract-pdf-pages',
  'pdf-to-png',
  'pdf-to-text',
  'add-page-numbers',
  'add-watermark',
  'crop-pdf',
  'flatten-pdf',
  'remove-metadata',
  'grayscale-pdf',
];

describe('tool registry order', () => {
  it('lists the most-used tools first without renaming ids or slugs', () => {
    expect(getReadyTools().map((tool) => tool.id)).toEqual(EXPECTED);
    expect(TOOL_REGISTRY).toHaveLength(26);
    expect(TOOL_REGISTRY.find((tool) => tool.id === 'compress-pdf')?.slugs).toEqual({
      en: 'compress-pdf',
      bg: 'kompresirane-na-pdf',
    });
    expect(TOOL_REGISTRY.find((tool) => tool.id === 'add-page-numbers')?.slugs.en).toBe('add-page-numbers-to-pdf');
    expect(TOOL_REGISTRY.find((tool) => tool.id === 'add-watermark')?.slugs.en).toBe('add-watermark-to-pdf');
  });
});
