import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const root = path.join(__dirname, '..');

function metaPolicy(): string {
  const layout = fs.readFileSync(path.join(root, 'app/layout.tsx'), 'utf8');
  const match = layout.match(/httpEquiv="Content-Security-Policy"\s+content="([^"]+)"/);
  if (!match) throw new Error('layout.tsx has no Content-Security-Policy meta tag');
  return match[1];
}

function headerPolicy(): string {
  const headers = fs.readFileSync(path.join(root, 'public/_headers'), 'utf8');
  const match = headers.match(/Content-Security-Policy:\s*(.+)/);
  if (!match) throw new Error('public/_headers has no Content-Security-Policy');
  return match[1].trim();
}

describe('Content-Security-Policy', () => {
  it('keeps public/_headers aligned with the layout meta policy', () => {
    const meta = metaPolicy();
    expect(meta).toContain("'unsafe-inline'");
    expect(headerPolicy()).toBe(`${meta} frame-ancestors 'self'; upgrade-insecure-requests;`);
  });
});
