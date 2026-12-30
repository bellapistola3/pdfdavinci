import { describe, expect, it } from 'vitest';
import {
  acceptForInput,
  buildMultipartBody,
  driveFileName,
  exportForDriveFile,
  mimeForFileName,
  pickerMimeTypes,
} from '../lib/drive/googleDrive';

describe('Google Drive helpers', () => {
  it('maps each tool input to the same accept list as the file picker', () => {
    expect(acceptForInput('pdf')).toBe('application/pdf,.pdf');
    expect(acceptForInput('images')).toContain('image/jpeg');
    expect(acceptForInput('docx')).toContain('.docx');
    expect(acceptForInput('excel')).toContain('.csv');
    expect(acceptForInput('pptx')).toContain('.pptx');
    expect(acceptForInput('html')).toContain('text/html');
    expect(acceptForInput('pdf_or_image')).toContain('image/png');
  });

  it('offers Google native files only when the tool can export them', () => {
    expect(pickerMimeTypes('pdf')).toContain('application/vnd.google-apps.document');
    expect(pickerMimeTypes('docx')).toContain('application/vnd.google-apps.document');
    expect(pickerMimeTypes('docx')).not.toContain('application/vnd.google-apps.spreadsheet');
    expect(pickerMimeTypes('excel')).toContain('application/vnd.google-apps.spreadsheet');
    expect(pickerMimeTypes('pptx')).toContain('application/vnd.google-apps.presentation');
    expect(pickerMimeTypes('html')).not.toContain('application/vnd.google-apps.document');
    expect(pickerMimeTypes('images')).not.toContain('application/vnd.google-apps.document');
  });

  it('exports native Google files to the format the tool accepts', () => {
    expect(exportForDriveFile('application/vnd.google-apps.document', 'docx')).toEqual({
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      extension: 'docx',
    });
    expect(exportForDriveFile('application/vnd.google-apps.spreadsheet', 'excel')?.extension).toBe('xlsx');
    expect(exportForDriveFile('application/vnd.google-apps.presentation', 'pptx')?.extension).toBe('pptx');
    expect(exportForDriveFile('application/vnd.google-apps.document', 'pdf')?.extension).toBe('pdf');
    expect(exportForDriveFile('application/vnd.google-apps.spreadsheet', 'pdf_or_image')?.mimeType).toBe('application/pdf');
    expect(exportForDriveFile('application/vnd.google-apps.document', 'html')).toBeNull();
    expect(exportForDriveFile('application/pdf', 'pdf')).toBeNull();
  });

  it('keeps a safe download name and adds the export extension', () => {
    expect(driveFileName('folder/Invoice.pdf')).toBe('Invoice.pdf');
    expect(driveFileName('Quarterly report', 'docx')).toBe('Quarterly report.docx');
    expect(driveFileName('Sheet.old', 'xlsx')).toBe('Sheet.xlsx');
    expect(mimeForFileName('pages.zip')).toBe('application/zip');
    expect(mimeForFileName('ocr.docx')).toContain('wordprocessingml');
  });

  it('builds a multipart upload body with metadata and file bytes', () => {
    const bytes = new TextEncoder().encode('PDF');
    const built = buildMultipartBody('result.pdf', 'application/pdf', bytes, 'bound');
    const text = new TextDecoder().decode(built.body);
    expect(built.contentType).toBe('multipart/related; boundary=bound');
    expect(text).toContain('"name":"result.pdf"');
    expect(text).toContain('Content-Type: application/pdf');
    expect(text).toContain('PDF');
    expect(text.startsWith('--bound')).toBe(true);
    expect(text.endsWith('--bound--')).toBe(true);
  });
});
