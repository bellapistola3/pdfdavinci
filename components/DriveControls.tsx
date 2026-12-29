'use client';

import React, { useState } from 'react';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import {
  downloadDriveSelection,
  driveErrorMessage,
  googleDriveEnabled,
  pickDriveFiles,
  saveBlobToDrive,
} from '@/lib/drive/googleDrive';

function DriveIcon() {
  return (
    <svg viewBox="0 0 87.3 78" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path fill="#0066da" d="M6.6 66.85 25.3 34.5h36.7L43.4 66.85z" />
      <path fill="#00ac47" d="M43.65 0 25.3 34.5 6.6 66.85 0 55.4 24.95 12.2z" />
      <path fill="#ea4335" d="M73.55 76.8H29.8l13.6-23.55h36.7l7.2 12.45z" />
      <path fill="#00832d" d="M43.65 0h18.7L87.3 43.2 73.55 66.85 43.65 15.1z" />
      <path fill="#2684fc" d="M62.35 0 87.3 43.2H50.6L25.3 0z" />
      <path fill="#ffba00" d="M6.6 66.85 0 55.4l18.7-32.4 13.2 22.85z" />
    </svg>
  );
}

export function DriveOpenButton({
  lang,
  input,
  multiple,
  onFiles,
  onError,
}: {
  lang: SupportedLang;
  input: ToolRegistryEntry['input'];
  multiple: boolean;
  onFiles: (files: FileList) => void;
  onError: (message: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  if (!googleDriveEnabled()) return null;

  const open = async () => {
    setBusy(true);
    onError('');
    try {
      const docs = await pickDriveFiles(input, multiple);
      if (!docs) {
        onError(driveErrorMessage('CANCEL', lang));
        return;
      }
      const files = await downloadDriveSelection(docs, input);
      const transfer = new DataTransfer();
      files.forEach((file) => transfer.items.add(file));
      onFiles(transfer.files);
    } catch (error) {
      const code = error instanceof Error ? error.message : 'AUTH';
      onError(driveErrorMessage(code, lang));
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      data-testid="drive-open"
      onClick={() => void open()}
      disabled={busy}
      className="ui-btn-secondary mt-3 max-w-full px-3 text-sm"
    >
      <DriveIcon />
      <span>{busy ? (lang === 'bg' ? 'Отваряне от Google Drive…' : 'Opening Google Drive…') : lang === 'bg' ? 'От Google Drive' : 'From Google Drive'}</span>
    </button>
  );
}

export function DriveSaveButton({
  lang,
  blob,
  fileName,
}: {
  lang: SupportedLang;
  blob: Blob;
  fileName: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [link, setLink] = useState('');
  if (!googleDriveEnabled()) return null;

  const save = async () => {
    setBusy(true);
    setError('');
    setLink('');
    try {
      const saved = await saveBlobToDrive(blob, fileName);
      setLink(saved.webViewLink);
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : 'SAVE';
      setError(driveErrorMessage(code, lang));
    } finally {
      setBusy(false);
    }
  };

  return (
    <span className="inline-flex max-w-full flex-col items-center gap-1">
      <button
        type="button"
        data-testid="drive-save"
        onClick={() => void save()}
        disabled={busy}
        className="ui-btn-secondary max-w-full px-3 text-sm"
      >
        <DriveIcon />
        <span>{busy ? (lang === 'bg' ? 'Запазване…' : 'Saving…') : lang === 'bg' ? 'Запази в Google Drive' : 'Save to Google Drive'}</span>
      </button>
      {link && (
        <span className="text-xs font-semibold text-emerald-900">
          {lang === 'bg' ? 'Запазено в Google Drive' : 'Saved to Google Drive'}{' '}
          <a className="font-bold underline" href={link} target="_blank" rel="noreferrer">
            {lang === 'bg' ? 'Отвори в Drive' : 'Open in Drive'}
          </a>
        </span>
      )}
      {error && <span className="text-xs font-semibold text-red-800">{error}</span>}
    </span>
  );
}
