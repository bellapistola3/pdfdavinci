/**
 * Decrypt in the browser with @cantoo/pdf-lib (MIT). An empty password opens a
 * file that only has owner restrictions. A real open password is passed through.
 * The result is an unrestricted PDF and the text stays text. Bytes never leave
 * the browser.
 */
export async function decryptPdf(bytes: Uint8Array, password: string): Promise<Uint8Array> {
  const { PDFDocument } = await import('@cantoo/pdf-lib');
  const doc = await PDFDocument.load(bytes, { password });
  const saved = await doc.save({ useObjectStreams: true });
  return saved instanceof Uint8Array ? saved : new Uint8Array(saved);
}
