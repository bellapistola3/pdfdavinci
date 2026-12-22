import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { TOOL_REGISTRY, getToolUrl } from '../lib/tools/registry';

function redirectMap(): Map<string, string> {
  const text = fs.readFileSync(path.join(__dirname, '..', 'public/_redirects'), 'utf8');
  const map = new Map<string, string>();
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [from, to] = trimmed.split(/\s+/);
    if (from && to) map.set(from, to);
  }
  return map;
}

describe('legacy tool redirects', () => {
  it('sends every registry legacy URL to that tool, with or without a trailing slash', () => {
    const redirects = redirectMap();
    for (const tool of TOOL_REGISTRY) {
      for (const legacy of tool.legacyRedirects) {
        const destination = legacy.startsWith('/bg/') ? getToolUrl('bg', tool) : getToolUrl('en', tool);
        const variants = [legacy, legacy.endsWith('/') ? legacy.slice(0, -1) : `${legacy}/`];
        for (const variant of variants) {
          if (!redirects.has(variant)) {
            if (variant === legacy) throw new Error(`${legacy} is missing from public/_redirects`);
            continue;
          }
          expect(redirects.get(variant), variant).toBe(destination);
        }
      }
    }
  });
});
