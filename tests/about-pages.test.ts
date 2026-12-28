import { describe, expect, it } from 'vitest';
import { aboutPlainText, getAboutPage } from '../lib/content/aboutPages';

describe('about pages', () => {
  it('keeps 450–650 words and names DimoFF Solution without the old operator line', () => {
    for (const lang of ['en', 'bg'] as const) {
      const text = aboutPlainText(lang);
      const words = text.trim().split(/\s+/).length;
      expect(words).toBeGreaterThanOrEqual(450);
      expect(words).toBeLessThanOrEqual(650);
      expect(text).toContain('DimoFF Solution');
      expect(text.toLowerCase()).not.toContain('individual');
      expect(text).not.toContain('ЕИК');
      expect(text).not.toContain('физическо лице');
    }
    expect(getAboutPage('en').kicker).toContain('est. 2025');
    expect(getAboutPage('bg').kicker).toContain('2025');
  });
});
