import type { ToolRegistryEntry } from '@/lib/tools/registry';

export const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
export const DRIVE_RESUMABLE_AFTER = 5 * 1024 * 1024;

const DEFAULT_CLIENT_ID = '729160999521-4kd6h3qhkshrl92gete43782c52splgd.apps.googleusercontent.com';
const DEFAULT_API_KEY = 'AIzaSyBnsSmD_Zn2eJfZqv5vymHx0IRLZGBxSa4';
const DEFAULT_APP_ID = '729160999521';

const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
const GOOGLE_DOC = 'application/vnd.google-apps.document';
const GOOGLE_SHEET = 'application/vnd.google-apps.spreadsheet';
const GOOGLE_SLIDES = 'application/vnd.google-apps.presentation';

export type ToolInput = ToolRegistryEntry['input'];

export interface DriveExport {
  mimeType: string;
  extension: string;
}

export function googleDriveConfig(): { clientId: string; apiKey: string; appId: string } {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
  const appId = process.env.NEXT_PUBLIC_GOOGLE_APP_ID;
  return {
    clientId: clientId === undefined ? DEFAULT_CLIENT_ID : clientId.trim(),
    apiKey: apiKey === undefined || apiKey.trim() === '' ? DEFAULT_API_KEY : apiKey.trim(),
    appId: appId === undefined || appId.trim() === '' ? DEFAULT_APP_ID : appId.trim(),
  };
}

export function googleDriveEnabled(): boolean {
  return googleDriveConfig().clientId.length > 0;
}

export function acceptForInput(input: ToolInput): string {
  if (input === 'pdf_or_image') return 'application/pdf,.pdf,image/jpeg,image/png,.jpg,.jpeg,.png';
  if (input === 'images') return 'image/jpeg,image/png,.jpg,.jpeg,.png';
  if (input === 'docx') return `.docx,${DOCX}`;
  if (input === 'excel') return `.xlsx,.xls,.csv,${XLSX},application/vnd.ms-excel,text/csv`;
  if (input === 'pptx') return `.pptx,${PPTX}`;
  if (input === 'html') return '.html,.htm,text/html';
  return 'application/pdf,.pdf';
}

export function pickerMimeTypes(input: ToolInput): string {
  const native: string[] = [];
  if (input === 'pdf' || input === 'pdf_or_image') native.push(GOOGLE_DOC, GOOGLE_SHEET, GOOGLE_SLIDES);
  if (input === 'docx') native.push(GOOGLE_DOC);
  if (input === 'excel') native.push(GOOGLE_SHEET);
  if (input === 'pptx') native.push(GOOGLE_SLIDES);
  const files = acceptForInput(input)
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.includes('/'));
  return [...files, ...native].join(',');
}

export function exportForDriveFile(mimeType: string, input: ToolInput): DriveExport | null {
  if (mimeType === GOOGLE_DOC && input === 'docx') return { mimeType: DOCX, extension: 'docx' };
  if (mimeType === GOOGLE_SHEET && input === 'excel') return { mimeType: XLSX, extension: 'xlsx' };
  if (mimeType === GOOGLE_SLIDES && input === 'pptx') return { mimeType: PPTX, extension: 'pptx' };
  if (
    (mimeType === GOOGLE_DOC || mimeType === GOOGLE_SHEET || mimeType === GOOGLE_SLIDES) &&
    (input === 'pdf' || input === 'pdf_or_image')
  ) {
    return { mimeType: 'application/pdf', extension: 'pdf' };
  }
  return null;
}

export function driveFileName(originalName: string, extension?: string): string {
  const base = originalName.replace(/^.*[\\/]/, '').trim() || 'drive-file';
  if (!extension) return base;
  const stripped = base.replace(/\.[^.]+$/, '');
  return `${stripped || 'drive-file'}.${extension}`;
}

export function mimeForFileName(fileName: string, fallback = 'application/octet-stream'): string {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.zip')) return 'application/zip';
  if (lower.endsWith('.txt')) return 'text/plain';
  if (lower.endsWith('.docx')) return DOCX;
  if (lower.endsWith('.xlsx')) return XLSX;
  if (lower.endsWith('.pptx')) return PPTX;
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return 'text/html';
  if (lower.endsWith('.csv')) return 'text/csv';
  if (lower.endsWith('.doc')) return 'application/msword';
  return fallback;
}

export function buildMultipartBody(
  fileName: string,
  mimeType: string,
  bytes: Uint8Array,
  boundary = 'pdfdavinci_drive_boundary'
): { contentType: string; body: Uint8Array } {
  const encoder = new TextEncoder();
  const metadata = JSON.stringify({ name: fileName });
  const head = encoder.encode(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`
  );
  const tail = encoder.encode(`\r\n--${boundary}--`);
  const body = new Uint8Array(head.length + bytes.length + tail.length);
  body.set(head, 0);
  body.set(bytes, head.length);
  body.set(tail, head.length + bytes.length);
  return { contentType: `multipart/related; boundary=${boundary}`, body };
}

type TokenResponse = { access_token?: string; expires_in?: number; error?: string };
type PickerDoc = { id: string; name?: string; mimeType?: string };

let memoryToken = '';
let memoryTokenUntil = 0;
let gisLoader: Promise<void> | null = null;
let pickerLoader: Promise<void> | null = null;

function loadScript(src: string): Promise<void> {
  const existing = document.querySelector(`script[src="${src}"]`);
  if (existing) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('SCRIPT'));
    document.head.appendChild(script);
  });
}

async function loadGis(): Promise<void> {
  if (!gisLoader) gisLoader = loadScript('https://accounts.google.com/gsi/client');
  await gisLoader;
}

async function loadPicker(): Promise<void> {
  if (!pickerLoader) {
    pickerLoader = loadScript('https://apis.google.com/js/api.js').then(
      () =>
        new Promise<void>((resolve, reject) => {
          const gapi = (window as unknown as { gapi?: { load: (name: string, cb: () => void) => void } }).gapi;
          if (!gapi) {
            reject(new Error('SCRIPT'));
            return;
          }
          gapi.load('picker', () => resolve());
        })
    );
  }
  await pickerLoader;
}

export async function getDriveToken(): Promise<string> {
  if (memoryToken && Date.now() < memoryTokenUntil - 30_000) return memoryToken;
  await loadGis();
  const clientId = googleDriveConfig().clientId;
  return new Promise((resolve, reject) => {
    const google = (window as unknown as {
      google?: {
        accounts?: {
          oauth2?: {
            initTokenClient: (config: {
              client_id: string;
              scope: string;
              callback: (response: TokenResponse) => void;
              error_callback?: (error: { type?: string }) => void;
            }) => { requestAccessToken: (opts?: { prompt?: string }) => void };
          };
        };
      };
    }).google;
    const oauth = google?.accounts?.oauth2;
    if (!oauth) {
      reject(new Error('SCRIPT'));
      return;
    }
    const client = oauth.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPE,
      callback: (response) => {
        if (response.error || !response.access_token) {
          reject(new Error(response.error === 'access_denied' ? 'CANCEL' : 'AUTH'));
          return;
        }
        memoryToken = response.access_token;
        memoryTokenUntil = Date.now() + (response.expires_in || 3600) * 1000;
        resolve(memoryToken);
      },
      error_callback: (error) => {
        if (error?.type === 'popup_failed_to_open') reject(new Error('POPUP'));
        else if (error?.type === 'popup_closed') reject(new Error('CANCEL'));
        else reject(new Error('AUTH'));
      },
    });
    client.requestAccessToken({ prompt: memoryToken ? '' : 'consent' });
  });
}

export async function pickDriveFiles(input: ToolInput, multiple: boolean): Promise<PickerDoc[] | null> {
  const token = await getDriveToken();
  await loadPicker();
  const config = googleDriveConfig();
  const pickerApi = (window as unknown as {
    google?: {
      picker?: {
        Action: { PICKED: string; CANCEL: string };
        Feature: { MULTISELECT_ENABLED: string };
        ViewId: { DOCS: string };
        DocsView: new (viewId: string) => {
          setIncludeFolders: (value: boolean) => unknown;
          setMimeTypes: (value: string) => unknown;
          setSelectFolderEnabled: (value: boolean) => unknown;
        };
        PickerBuilder: new () => {
          setAppId: (value: string) => unknown;
          setOAuthToken: (value: string) => unknown;
          setDeveloperKey: (value: string) => unknown;
          addView: (view: unknown) => unknown;
          enableFeature: (feature: string) => unknown;
          setCallback: (cb: (data: { action: string; docs?: PickerDoc[] }) => void) => unknown;
          build: () => { setVisible: (value: boolean) => void };
        };
      };
    };
  }).google?.picker;
  if (!pickerApi) throw new Error('SCRIPT');

  return new Promise((resolve, reject) => {
    try {
      const view = new pickerApi.DocsView(pickerApi.ViewId.DOCS);
      view.setIncludeFolders(true);
      view.setSelectFolderEnabled(false);
      view.setMimeTypes(pickerMimeTypes(input));
      const builder = new pickerApi.PickerBuilder();
      builder.setAppId(config.appId);
      builder.setOAuthToken(token);
      builder.setDeveloperKey(config.apiKey);
      builder.addView(view);
      if (multiple) builder.enableFeature(pickerApi.Feature.MULTISELECT_ENABLED);
      builder.setCallback((data) => {
        if (data.action === pickerApi.Action.CANCEL) {
          resolve(null);
          return;
        }
        if (data.action === pickerApi.Action.PICKED) resolve(data.docs || []);
      });
      builder.build().setVisible(true);
    } catch (error) {
      reject(error instanceof Error ? error : new Error('PICKER'));
    }
  });
}

async function driveFetch(url: string, token: string): Promise<Response> {
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) throw new Error('DOWNLOAD');
  return response;
}

export async function downloadDriveSelection(docs: PickerDoc[], input: ToolInput): Promise<File[]> {
  const token = await getDriveToken();
  const files: File[] = [];
  for (const doc of docs) {
    const metaResponse = await driveFetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(doc.id)}?fields=id,name,mimeType`,
      token
    );
    const meta = (await metaResponse.json()) as { name?: string; mimeType?: string };
    const mimeType = meta.mimeType || doc.mimeType || '';
    const originalName = meta.name || doc.name || 'drive-file';
    const exported = exportForDriveFile(mimeType, input);
    if (mimeType.startsWith('application/vnd.google-apps.') && !exported) throw new Error('UNSUPPORTED');
    const url = exported
      ? `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(doc.id)}/export?mimeType=${encodeURIComponent(exported.mimeType)}`
      : `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(doc.id)}?alt=media`;
    const response = await driveFetch(url, token);
    const blob = await response.blob();
    const name = driveFileName(originalName, exported?.extension);
    const type = exported?.mimeType || blob.type || mimeForFileName(name);
    files.push(new File([blob], name, { type }));
  }
  return files;
}

export async function saveBlobToDrive(blob: Blob, fileName: string): Promise<{ webViewLink: string }> {
  const token = await getDriveToken();
  const mimeType = blob.type || mimeForFileName(fileName);
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let fileId = '';
  if (bytes.byteLength > DRIVE_RESUMABLE_AFTER) {
    const start = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,webViewLink', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json; charset=UTF-8',
        'X-Upload-Content-Type': mimeType,
        'X-Upload-Content-Length': String(bytes.byteLength),
      },
      body: JSON.stringify({ name: fileName }),
    });
    if (!start.ok) throw new Error('SAVE');
    const location = start.headers.get('Location');
    if (!location) throw new Error('SAVE');
    const uploaded = await fetch(location, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': mimeType },
      body: new Blob([new Uint8Array(bytes)]),
    });
    if (!uploaded.ok) throw new Error('SAVE');
    const saved = (await uploaded.json()) as { id?: string; webViewLink?: string };
    fileId = saved.id || '';
    if (saved.webViewLink) return { webViewLink: saved.webViewLink };
  } else {
    const multipart = buildMultipartBody(fileName, mimeType, bytes);
    const uploaded = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': multipart.contentType,
      },
      body: new Blob([new Uint8Array(multipart.body)]),
    });
    if (!uploaded.ok) throw new Error('SAVE');
    const saved = (await uploaded.json()) as { id?: string; webViewLink?: string };
    fileId = saved.id || '';
    if (saved.webViewLink) return { webViewLink: saved.webViewLink };
  }
  if (!fileId) throw new Error('SAVE');
  const meta = await driveFetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=webViewLink`,
    token
  );
  const saved = (await meta.json()) as { webViewLink?: string };
  if (!saved.webViewLink) throw new Error('SAVE');
  return { webViewLink: saved.webViewLink };
}

export function driveErrorMessage(code: string, lang: 'en' | 'bg'): string {
  const table: Record<string, { en: string; bg: string }> = {
    POPUP: {
      en: 'The Google sign-in window was blocked. Allow pop-ups for this site and try again.',
      bg: 'Прозорецът за вход в Google е блокиран. Разреши изскачащи прозорци за този сайт и опитай отново.',
    },
    CANCEL: {
      en: 'Google Drive was cancelled. No file was opened or saved.',
      bg: 'Google Drive беше отказан. Нищо не е отворено или запазено.',
    },
    AUTH: {
      en: 'Google Drive sign-in did not finish. Try again.',
      bg: 'Входът в Google Drive не завърши. Опитай отново.',
    },
    SCRIPT: {
      en: 'Google Drive could not be loaded. Check the connection and try again.',
      bg: 'Google Drive не можа да се зареди. Провери връзката и опитай отново.',
    },
    DOWNLOAD: {
      en: 'The file could not be opened from Google Drive.',
      bg: 'Файлът не можа да се отвори от Google Drive.',
    },
    UNSUPPORTED: {
      en: 'That Google file cannot be opened by this tool.',
      bg: 'Този файл от Google не може да се отвори с този инструмент.',
    },
    SAVE: {
      en: 'The file could not be saved to Google Drive.',
      bg: 'Файлът не можа да се запази в Google Drive.',
    },
    PICKER: {
      en: 'Google Drive could not show the file picker.',
      bg: 'Google Drive не можа да покаже избора на файл.',
    },
  };
  return table[code]?.[lang] || (lang === 'bg' ? 'Google Drive не успя. Опитай отново.' : 'Google Drive did not finish. Try again.');
}
