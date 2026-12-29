import { describe, expect, it } from 'vitest';
import { articleWordCount } from '../lib/content/toolArticles';

const IDS = ['excel-to-pdf', 'pdf-to-excel', 'powerpoint-to-pdf', 'html-to-pdf'];

describe('new tool articles', () => {
  it('keeps each new English and Bulgarian article at 600 words or more', () => {
    for (const id of IDS) {
      for (const lang of ['en', 'bg'] as const) {
        const count = articleWordCount(lang, id);
        console.log(`${id} ${lang}: ${count} words`);
        expect(count).toBeGreaterThanOrEqual(600);
      }
    }
  });
});
