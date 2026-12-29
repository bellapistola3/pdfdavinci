'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import JSZip from 'jszip';
import { withBase } from '@/lib/basePath';
import { getDictionary } from '@/lib/i18n';
import type { SupportedLang } from '@/lib/tools/registry';

type PreviewKind = 'pdf' | 'image' | 'text' | 'docx' | 'zip' | 'xlsx' | 'unknown';

interface ResultPreviewProps {
  lang: SupportedLang;
  blob: Blob;
  fileName: string;
  text?: string;
}

interface ZipImageItem {
  name: string;
  blob: Blob;
}

interface ZipPdfItem {
  name: string;
  bytes: Uint8Array;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function detectKind(fileName: string, blob: Blob): PreviewKind {
  const name = fileName.toLowerCase();
  const type = (blob.type || '').toLowerCase();
  if (name.endsWith('.pdf') || type === 'application/pdf') return 'pdf';
  if (/\.(jpe?g|png)$/.test(name) || type.startsWith('image/')) return 'image';
  if (name.endsWith('.txt') || type.startsWith('text/plain')) return 'text';
  if (name.endsWith('.docx') || type.includes('wordprocessingml')) return 'docx';
  if (name.endsWith('.zip') || type.includes('zip')) return 'zip';
  if (name.endsWith('.xlsx') || type.includes('spreadsheetml')) return 'xlsx';
  return 'unknown';
}

function decodeXml(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function paragraphsFromDocxXml(xml: string): string[] {
  return xml
    .split(/<w:p[\s>]/)
    .slice(1)
    .map((block) => {
      const texts = [...block.matchAll(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/g)].map((match) => decodeXml(match[1]));
      return texts.join('').trim();
    })
    .filter(Boolean);
}

let pdfjsPromise: Promise<typeof import('pdfjs-dist')> | null = null;

async function loadPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = withBase('/pdf.worker.min.js');
      return pdfjs;
    });
  }
  return pdfjsPromise;
}

function PdfCanvasPreview({ data, lang }: { data: Uint8Array; lang: SupportedLang }) {
  const ui = getDictionary(lang).ui;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    setPage(1);
    setPageCount(0);
    setStatus('loading');
  }, [data]);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<unknown> } | null = null;
    let pdfDoc: { destroy: () => Promise<void> } | null = null;

    (async () => {
      try {
        const pdfjs = await loadPdfJs();
        const loadingTask = pdfjs.getDocument({
          data: data.slice(),
          cMapUrl: withBase('/cmaps/'),
          cMapPacked: true,
          standardFontDataUrl: withBase('/standard_fonts/'),
          isEvalSupported: false,
          enableXfa: false,
        });
        const doc = await loadingTask.promise;
        if (cancelled) {
          await doc.destroy();
          return;
        }
        pdfDoc = doc;
        setPageCount(doc.numPages);
        const pageNumber = Math.min(Math.max(page, 1), doc.numPages);
        const pdfPage = await doc.getPage(pageNumber);
        if (cancelled) return;
        const canvas = canvasRef.current;
        const wrap = wrapRef.current;
        if (!canvas || !wrap) return;
        const cssWidth = Math.max(160, wrap.clientWidth || 320);
        const base = pdfPage.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const scale = (cssWidth / base.width) * dpr;
        const viewport = pdfPage.getViewport({ scale });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        const context = canvas.getContext('2d');
        if (!context) throw new Error('canvas');
        renderTask = pdfPage.render({ canvasContext: context, viewport });
        await renderTask.promise;
        if (!cancelled) setStatus('ready');
      } catch (err) {
        const message = err instanceof Error ? err.message : '';
        if (!cancelled && !/cancel/i.test(message)) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      try {
        renderTask?.cancel();
      } catch {
        /* already finished */
      }
      void pdfDoc?.destroy();
    };
  }, [data, page]);

  return (
    <div className="w-full min-w-0">
      <div ref={wrapRef} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
        {status === 'loading' && (
          <p className="px-3 py-8 text-center text-sm font-semibold text-slate-600">{ui.previewLoading}</p>
        )}
        {status === 'error' && (
          <p className="px-3 py-8 text-center text-sm font-semibold text-slate-600">{ui.previewFailed}</p>
        )}
        <canvas
          ref={canvasRef}
          data-testid="result-preview-canvas"
          className={`mx-auto block max-w-full ${status === 'ready' ? '' : 'hidden'}`}
        />
      </div>
      {pageCount > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {pageCount > 1 && (
            <button
              type="button"
              className="ui-btn-secondary min-h-10 px-3 py-2 text-xs"
              disabled={page <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
            >
              {ui.previewPrev}
            </button>
          )}
          <p className="text-xs font-bold text-slate-700">
            {ui.previewPage.replace('{n}', String(page)).replace('{total}', String(pageCount))}
          </p>
          {pageCount > 1 && (
            <button
              type="button"
              className="ui-btn-secondary min-h-10 px-3 py-2 text-xs"
              disabled={page >= pageCount}
              onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
            >
              {ui.previewNext}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ResultPreview({ lang, blob, fileName, text }: ResultPreviewProps) {
  const ui = getDictionary(lang).ui;
  const kind = detectKind(fileName, blob);
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<{ w: number; h: number } | null>(null);
  const [plainText, setPlainText] = useState(text || '');
  const [docxParagraphs, setDocxParagraphs] = useState<string[]>([]);
  const [sheetRows, setSheetRows] = useState<string[][]>([]);
  const [zipImages, setZipImages] = useState<ZipImageItem[]>([]);
  const [zipImageUrls, setZipImageUrls] = useState<string[]>([]);
  const [zipPdfs, setZipPdfs] = useState<ZipPdfItem[]>([]);
  const [activeImage, setActiveImage] = useState(0);
  const [activePdf, setActivePdf] = useState(0);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    const created: string[] = [];
    setPdfBytes(null);
    setImageUrl(null);
    setImageSize(null);
    setDocxParagraphs([]);
    setSheetRows([]);
    setZipImages([]);
    setZipPdfs([]);
    setActiveImage(0);
    setActivePdf(0);
    setCopied(false);
    setStatus('loading');

    (async () => {
      try {
        if (kind === 'pdf') {
          const bytes = new Uint8Array(await blob.arrayBuffer());
          if (!cancelled) {
            setPdfBytes(bytes);
            setStatus('ready');
          }
          return;
        }
        if (kind === 'image') {
          const url = URL.createObjectURL(blob);
          created.push(url);
          if (!cancelled) {
            setImageUrl(url);
            setStatus('ready');
          }
          return;
        }
        if (kind === 'text') {
          const value = text || (await blob.text());
          if (!cancelled) {
            setPlainText(value);
            setStatus('ready');
          }
          return;
        }
        if (kind === 'docx') {
          const zip = await JSZip.loadAsync(await blob.arrayBuffer());
          const xml = await zip.file('word/document.xml')?.async('string');
          if (!cancelled) {
            setDocxParagraphs(xml ? paragraphsFromDocxXml(xml) : []);
            setStatus('ready');
          }
          return;
        }
        if (kind === 'xlsx') {
          const XLSX = await import('xlsx');
          const workbook = XLSX.read(await blob.arrayBuffer(), { type: 'array' });
          const sheet = workbook.Sheets[workbook.SheetNames[0]];
          const rows = sheet ? (XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false }) as string[][]) : [];
          if (!cancelled) {
            setSheetRows(rows.slice(0, 40).map((row) => row.map((cell) => String(cell ?? ''))));
            setStatus('ready');
          }
          return;
        }
        if (kind === 'zip') {
          const zip = await JSZip.loadAsync(await blob.arrayBuffer());
          const images: ZipImageItem[] = [];
          const pdfs: ZipPdfItem[] = [];
          const entries = Object.values(zip.files).filter((entry) => !entry.dir);
          for (const entry of entries) {
            const lower = entry.name.toLowerCase();
            if (/\.(jpe?g|png)$/.test(lower)) {
              const fileBlob = await entry.async('blob');
              images.push({ name: entry.name.split('/').pop() || entry.name, blob: fileBlob });
            } else if (lower.endsWith('.pdf')) {
              const bytes = await entry.async('uint8array');
              pdfs.push({ name: entry.name.split('/').pop() || entry.name, bytes });
            }
          }
          if (!cancelled) {
            setZipImages(images);
            setZipPdfs(pdfs);
            setStatus('ready');
          }
          return;
        }
        if (!cancelled) setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      created.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [blob, kind, text]);

  useEffect(() => {
    const urls = zipImages.map((item) => URL.createObjectURL(item.blob));
    setZipImageUrls(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [zipImages]);

  const words = plainText.trim() ? plainText.trim().split(/\s+/).length : 0;
  const chars = plainText.length;
  const activeZipPdf = zipPdfs[activePdf];

  return (
    <section
      data-testid="result-preview"
      className="mt-4 w-full min-w-0 rounded-2xl border border-[#CBD5E1] bg-white p-4 text-left shadow-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-black text-slate-900">{ui.previewTitle}</h2>
        <p className="min-w-0 truncate text-xs font-semibold text-slate-600">
          {fileName} · {formatBytes(blob.size)}
        </p>
      </div>

      {status === 'loading' && <p className="mt-4 text-center text-sm font-semibold text-slate-600">{ui.previewLoading}</p>}
      {status === 'error' && <p className="mt-4 text-center text-sm font-semibold text-slate-600">{ui.previewFailed}</p>}

      {status === 'ready' && kind === 'pdf' && pdfBytes && (
        <div className="mt-3">
          <PdfCanvasPreview data={pdfBytes} lang={lang} />
        </div>
      )}

      {status === 'ready' && kind === 'image' && imageUrl && (
        <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <img
            data-testid="result-preview-image"
            src={imageUrl}
            alt={fileName}
            className="mx-auto max-h-[28rem] w-full object-contain"
            onLoad={(event) => {
              const img = event.currentTarget;
              setImageSize({ w: img.naturalWidth, h: img.naturalHeight });
            }}
          />
          {imageSize && (
            <p className="px-3 py-2 text-center text-xs font-semibold text-slate-600">
              {imageSize.w} × {imageSize.h}
            </p>
          )}
        </div>
      )}

      {status === 'ready' && kind === 'text' && (
        <div className="mt-3">
          <pre
            data-testid="result-preview-text"
            className="max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800"
          >
            {plainText || ui.previewEmpty}
          </pre>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-600">
              {ui.previewCounts.replace('{chars}', String(chars)).replace('{words}', String(words))}
            </p>
            <button
              type="button"
              className="ui-btn-secondary min-h-10 px-3 py-2 text-xs"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(plainText);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              {copied && <Check className="h-4 w-4" strokeWidth={1.75} />}
              {copied ? ui.copied : ui.copyText}
            </button>
          </div>
        </div>
      )}

      {status === 'ready' && kind === 'docx' && (
        <div
          data-testid="result-preview-docx"
          className="mt-3 max-h-80 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          {docxParagraphs.length === 0 ? (
            <p className="text-sm text-slate-600">{ui.previewEmpty}</p>
          ) : (
            docxParagraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`} className="mb-2 text-sm leading-relaxed text-slate-800 last:mb-0">
                {paragraph}
              </p>
            ))
          )}
        </div>
      )}

      {status === 'ready' && kind === 'xlsx' && (
        <div data-testid="result-preview-xlsx" className="mt-3 max-h-80 overflow-auto rounded-xl border border-slate-200 bg-slate-50">
          {sheetRows.length === 0 ? (
            <p className="p-4 text-sm text-slate-600">{ui.previewEmpty}</p>
          ) : (
            <table className="min-w-full text-left text-xs text-slate-800">
              <tbody>
                {sheetRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-slate-200">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-2 py-1 align-top">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {status === 'ready' && kind === 'zip' && zipImages.length > 0 && zipImageUrls[activeImage] && (
        <div className="mt-3">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <img
              data-testid="result-preview-image"
              src={zipImageUrls[activeImage]}
              alt={zipImages[activeImage]?.name || fileName}
              className="mx-auto max-h-[28rem] w-full object-contain"
            />
          </div>
          <p className="mt-2 truncate text-center text-xs font-semibold text-slate-600">{zipImages[activeImage]?.name}</p>
          {zipImages.length > 1 && (
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {zipImages.map((item, index) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`block w-full overflow-hidden rounded-lg border ${index === activeImage ? 'border-[#2563EB] ring-2 ring-[#2563EB]/30' : 'border-slate-200'}`}
                  >
                    <img src={zipImageUrls[index]} alt={item.name} className="h-16 w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {status === 'ready' && kind === 'zip' && zipImages.length === 0 && zipPdfs.length > 0 && (
        <div className="mt-3">
          <ul className="mb-3 flex flex-wrap gap-2">
            {zipPdfs.map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => setActivePdf(index)}
                  className={`rounded-lg border px-2 py-1 text-xs font-bold ${index === activePdf ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-slate-300 bg-white text-slate-800'}`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          {activeZipPdf && <PdfCanvasPreview data={activeZipPdf.bytes} lang={lang} />}
        </div>
      )}

      {status === 'ready' && kind === 'zip' && zipImages.length === 0 && zipPdfs.length === 0 && (
        <p className="mt-4 text-sm text-slate-600">{ui.previewEmpty}</p>
      )}
    </section>
  );
}
