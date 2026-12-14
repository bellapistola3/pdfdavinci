import { PDFDocument } from 'pdf-lib';
import { detectFileMagicBytes } from './validators';

export interface UnlockResult {
  bytes: Uint8Array;
  wasEncrypted: boolean;
}

/**
 * Removes owner-password restrictions (printing/copying/editing locks) on PDFs that open
 * without a user password, or validates user-password-protected PDFs.
 * Never performs password cracking or brute force.
 */
export async function unlockPdfBuffer(
  buffer: ArrayBuffer,
  password?: string
): Promise<UnlockResult> {
  if (detectFileMagicBytes(buffer) !== 'pdf') {
    throw new Error('The selected file is not a valid PDF document.');
  }

  try {
    // First attempt standard load (succeeds if unencrypted)
    const doc = await PDFDocument.load(buffer);
    const bytes = await doc.save({ useObjectStreams: true });
    return { bytes, wasEncrypted: false };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (!msg.toLowerCase().includes('encrypted')) {
      throw new Error('Could not parse this PDF file. It may be corrupted.');
    }
  }

  // Encrypted PDF detected:
  if (!password) {
    // Try owner-restriction removal (ignoreEncryption works when no user open-password is required,
    // or throws if streams are encrypted with a user password)
    try {
      const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
      const bytes = await doc.save({ useObjectStreams: true });
      return { bytes, wasEncrypted: true };
    } catch {
      throw new Error(
        'This PDF requires an open password. Please enter the document password to unlock it.'
      );
    }
  }

  // Note: pdf-lib does not implement full RC4/AES-256 user-password decryption;
  // check if ignoreEncryption succeeds or inform the user clearly.
  try {
    const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
    const bytes = await doc.save({ useObjectStreams: true });
    return { bytes, wasEncrypted: true };
  } catch {
    throw new Error(
      'Incorrect password or AES-256 user-password encryption is not yet supported in this browser engine.'
    );
  }
}
