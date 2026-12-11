'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowDown,
  ArrowUp,
  Check,
  FileUp,
  Globe,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { fileSession } from '@/lib/session/fileSession';
import type { SupportedDpi, ImageExportFormat } from '@/lib/engines/pdfToImages';
import type { SplitMode } from '@/lib/engines/splitPdf';
import type { CompressionLevel } from '@/lib/engines/compressPdf';
import type { RotationAngle } from '@/lib/engines/rotatePdf';
import type { PageSizeOption } from '@/lib/engines/imagesToPdf';

interface ToolShellProps {
  lang: SupportedLang;
  tool: ToolRegistryEntry;
  otherLangHref: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export default function ToolShell({ lang, tool, otherLangHref }: ToolShellProps) {
  const dict = getDictionary(lang);
  const router = useRouter();
  const toolStrings = dict.tools[tool.id as keyof typeof dict.tools];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isMultiFile = tool.id === 'merge-pdf' || tool.id === 'jpg-to-pdf';
  const isImageInput = tool.id === 'jpg-to-pdf';

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultSummary, setResultSummary] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultFileName, setResultFileName] = useState<string>('output.pdf');
  const [extractedText, setExtractedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Tool-specific options
  const [dpi, setDpi] = useState<SupportedDpi>(150);
  const [imgFormat, setImgFormat] = useState<ImageExportFormat>('jpeg');
  const [pageRange, setPageRange] = useState('');
  const [includeWordImages, setIncludeWordImages] = useState(false);
  const [splitMode, setSplitMode] = useState<SplitMode>('ranges');
  const [splitEveryN, setSplitEveryN] = useState(1);
  const [compressLevel, setCompressLevel] = useState<CompressionLevel>('recommended');
  const [rotateAngle, setRotateAngle] = useState<RotationAngle>(90);
  const [pageSize, setPageSize] = useState<PageSizeOption>('a4');
  const [unlockPassword, setUnlockPassword] = useState('');

  // Support tool chaining via in-memory fileSession
  useEffect(() => {
    const chained = fileSession.getLastResult();
    if (chained && !isImageInput && chained.fileName.toLowerCase().endsWith('.pdf')) {
      const f = new File([chained.blob], chained.fileName, { type: 'application/pdf' });
      setSelectedFiles([f]);
      fileSession.clear();
    }
  }, [isImageInput]);

  const handleFilesAdded = useCallback(
    async (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;
      setErrorMsg(null);
      setResultBlob(null);
      setResultSummary(null);

      const { detectFileMagicBytes } = await import('@/lib/engines/validators');
      const incoming = Array.from(fileList);
      const valid: File[] = [];

      for (const f of incoming) {
        const header = await f.slice(0, 1024).arrayBuffer();
        const kind = detectFileMagicBytes(header);
        if (isImageInput) {
          if (kind !== 'jpeg' && kind !== 'png') {
            setErrorMsg(`"${f.name}": ${dict.dropzone.invalidType}`);
            return;
          }
        } else if (kind !== 'pdf') {
          setErrorMsg(`"${f.name}": ${dict.dropzone.invalidType}`);
          return;
        }
        valid.push(f);
      }

      setSelectedFiles((prev) => (isMultiFile ? [...prev, ...valid] : [valid[0]]));
    },
    [dict.dropzone.invalidType, isImageInput, isMultiFile]
  );

  const moveFile = (idx: number, dir: -1 | 1) => {
    setSelectedFiles((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const removeFile = (idx: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleRunTool = async () => {
    if (selectedFiles.length === 0) return;
    setErrorMsg(null);
    setIsProcessing(true);
    setStatusText(dict.dropzone.processing);

    try {
      const zipHelper = await import('@/lib/zipHelper');
      const primary = selectedFiles[0];
      const baseName = primary.name.replace(/\.[^.]+$/, '') || 'document';

      if (tool.id === 'pdf-to-jpg') {
        const engine = await import('@/lib/pdfEngine');
        const res = await engine.processPdfInRam(
          primary,
          2.0,
          0.92,
          (p) => setStatusText(`${p.percentage}% — ${p.statusText}`),
          { dpi, format: imgFormat, pageRange }
        );
        const blob = await zipHelper.generateImagesZipBlob(primary.name, res.pages, false);
        setResultBlob(blob);
        setResultFileName(`${baseName}-${dpi}dpi.zip`);
        setResultSummary(`${res.pages.length} ${lang === 'bg' ? 'страници' : 'pages'} @ ${dpi} DPI`);
      } else if (tool.id === 'pdf-to-word') {
        const engine = await import('@/lib/pdfEngine');
        const { createTrueDocxBlob } = await import('@/lib/engines/pdfToDocx');
        const res = await engine.processPdfInRam(primary, 2.0, 0.9, (p) =>
          setStatusText(`${p.percentage}% — ${p.statusText}`)
        );
        const blob = await createTrueDocxBlob(res.pages, includeWordImages);
        setResultBlob(blob);
        setResultFileName(`${baseName}.docx`);
        setResultSummary(`${res.meta.pageCount} ${lang === 'bg' ? 'страници → .DOCX' : 'pages → .DOCX'}`);
      } else if (tool.id === 'pdf-to-text') {
        const engine = await import('@/lib/pdfEngine');
        const { formatExtractedDocumentText } = await import('@/lib/engines/pdfToText');
        const res = await engine.processPdfInRam(primary, 1.0, 0.8, (p) =>
          setStatusText(`${p.percentage}% — ${p.statusText}`)
        );
        const cleanTxt = formatExtractedDocumentText(res.pages, true);
        setExtractedText(cleanTxt);
        const blob = new Blob([cleanTxt], { type: 'text/plain;charset=utf-8' });
        setResultBlob(blob);
        setResultFileName(`${baseName}.txt`);
        setResultSummary(`${res.meta.pageCount} ${lang === 'bg' ? 'страници' : 'pages'}`);
      } else if (tool.id === 'merge-pdf') {
        const { mergePdfBuffers } = await import('@/lib/engines/mergePdf');
        const buffers = await Promise.all(selectedFiles.map((f) => f.arrayBuffer()));
        const merged = await mergePdfBuffers(buffers);
        const blob = new Blob([merged.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResultBlob(blob);
        setResultFileName(`${baseName}-merged.pdf`);
        setResultSummary(`${selectedFiles.length} PDF → ${formatBytes(blob.size)}`);
      } else if (tool.id === 'split-pdf') {
        const { splitPdfBuffer } = await import('@/lib/engines/splitPdf');
        const res = await splitPdfBuffer(await primary.arrayBuffer(), splitMode, {
          rangeStr: pageRange,
          everyN: splitEveryN,
          baseName,
        });
        if (res.files.length === 1) {
          const blob = new Blob([res.files[0].bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
          setResultBlob(blob);
          setResultFileName(res.files[0].name);
          setResultSummary(`1 PDF (${formatBytes(blob.size)})`);
        } else {
          setResultBlob(res.zipBlob);
          setResultFileName(`${baseName}-split.zip`);
          setResultSummary(`${res.files.length} PDFs (.ZIP)`);
        }
      } else if (tool.id === 'compress-pdf') {
        const { compressPdfBuffer } = await import('@/lib/engines/compressPdf');
        const buf = await primary.arrayBuffer();
        let rasterized: Array<{ bytes: Uint8Array; widthPt: number; heightPt: number }> | undefined;
        if (compressLevel !== 'light') {
          const engine = await import('@/lib/pdfEngine');
          const targetDpi: SupportedDpi = compressLevel === 'strong' ? 72 : 150;
          const quality = compressLevel === 'strong' ? 0.6 : 0.78;
          const res = await engine.processPdfInRam(primary, 1.5, quality, undefined, { dpi: targetDpi });
          rasterized = await Promise.all(
            res.pages.map(async (p) => {
              const r = await fetch(p.dataUrl);
              const ab = await r.arrayBuffer();
              return { bytes: new Uint8Array(ab), widthPt: 595.28, heightPt: 841.89 };
            })
          );
        }
        const comp = await compressPdfBuffer(buf, compressLevel, rasterized);
        const blob = new Blob([comp.bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResultBlob(blob);
        setResultFileName(`${baseName}-compressed.pdf`);
        setResultSummary(
          comp.alreadyOptimized
            ? `${formatBytes(comp.originalSize)} (${lang === 'bg' ? 'Вече оптимизиран' : 'Already optimized'})`
            : `${formatBytes(comp.originalSize)} → ${formatBytes(comp.compressedSize)} (−${comp.savedPercentage}%)`
        );
      } else if (tool.id === 'rotate-pdf') {
        const { rotatePdfBuffer } = await import('@/lib/engines/rotatePdf');
        const rotated = await rotatePdfBuffer(await primary.arrayBuffer(), rotateAngle);
        const blob = new Blob([rotated.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResultBlob(blob);
        setResultFileName(`${baseName}-rotated.pdf`);
        setResultSummary(`${rotateAngle}° (${formatBytes(blob.size)})`);
      } else if (tool.id === 'jpg-to-pdf') {
        const { imagesToPdfBuffers } = await import('@/lib/engines/imagesToPdf');
        const imgs = await Promise.all(
          selectedFiles.map(async (f) => ({ buffer: await f.arrayBuffer(), name: f.name }))
        );
        const pdfBytes = await imagesToPdfBuffers(imgs, { pageSize });
        const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResultBlob(blob);
        setResultFileName(`${baseName}.pdf`);
        setResultSummary(`${selectedFiles.length} → PDF (${formatBytes(blob.size)})`);
      } else if (tool.id === 'unlock-pdf') {
        const { unlockPdfBuffer } = await import('@/lib/engines/unlockPdf');
        const unlocked = await unlockPdfBuffer(await primary.arrayBuffer(), unlockPassword);
        const blob = new Blob([unlocked.bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        setResultBlob(blob);
        setResultFileName(`${baseName}-unlocked.pdf`);
        setResultSummary(formatBytes(blob.size));
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Operation failed.');
    } finally {
      setIsProcessing(false);
      setStatusText('');
    }
  };

  const handleDownloadResult = async () => {
    if (!resultBlob) return;
    const { triggerBrowserDownload } = await import('@/lib/zipHelper');
    triggerBrowserDownload(resultBlob, resultFileName);
  };

  const handleChainTool = (targetId: 'compress-pdf' | 'rotate-pdf' | 'split-pdf') => {
    if (!resultBlob || !resultFileName.toLowerCase().endsWith('.pdf')) return;
    fileSession.setLastResult(resultBlob, resultFileName);
    const targetSlug =
      lang === 'bg'
        ? targetId === 'compress-pdf'
          ? 'kompresirane-na-pdf'
          : targetId === 'rotate-pdf'
          ? 'zavartane-na-pdf'
          : 'razdelyane-na-pdf'
        : targetId;
    router.push(`/${lang}/${targetSlug}/`);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(extractedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        {dict.nav.skipToContent}
      </a>

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <Link href={`/${lang}/`} className="flex min-h-[24px] items-center gap-2 font-black text-slate-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-black text-white">
              PDF
            </span>
            <span className="text-lg tracking-tight">{dict.brand.name}</span>
          </Link>

          <Link
            href={otherLangHref}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
          >
            <Globe className="h-3.5 w-3.5 text-indigo-600" />
            <span>{dict.nav.switchLang}</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:py-12">
        <div className="text-center">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {toolStrings.h1}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-700 sm:text-base">
            {toolStrings.shortDesc}
          </p>
        </div>

        {/* Upload & Options Workspace */}
        <section className="mt-6 rounded-2xl border-2 border-dashed border-indigo-300 bg-white p-6 shadow-sm sm:p-8">
          <input
            ref={fileInputRef}
            type="file"
            multiple={isMultiFile}
            accept={isImageInput ? 'image/jpeg,image/png,.jpg,.jpeg,.png' : 'application/pdf,.pdf'}
            onChange={(e) => handleFilesAdded(e.target.files)}
            className="hidden"
          />

          {selectedFiles.length === 0 ? (
            <div className="flex flex-col items-center py-4 text-center">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-indigo-600 px-7 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-indigo-700"
              >
                <FileUp className="h-5 w-5" />
                <span>
                  {isImageInput
                    ? dict.dropzone.selectImagesButton
                    : isMultiFile
                    ? dict.dropzone.selectMultipleButton
                    : dict.dropzone.selectButton}
                </span>
              </button>
              <p className="mt-3 text-xs font-medium text-slate-600">{dict.dropzone.dragHint}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* File List with WCAG Keyboard Reorder Controls */}
              <ul className="space-y-2">
                {selectedFiles.map((f, idx) => (
                  <li
                    key={`${f.name}-${idx}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm"
                  >
                    <span className="truncate font-semibold text-slate-900">
                      {idx + 1}. {f.name} ({formatBytes(f.size)})
                    </span>
                    <div className="flex items-center gap-1">
                      {isMultiFile && (
                        <>
                          <button
                            type="button"
                            aria-label={dict.dropzone.moveUp}
                            onClick={() => moveFile(idx, -1)}
                            disabled={idx === 0}
                            className="min-h-[28px] min-w-[28px] rounded border border-slate-300 bg-white p-1 text-slate-700 disabled:opacity-40"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={dict.dropzone.moveDown}
                            onClick={() => moveFile(idx, 1)}
                            disabled={idx === selectedFiles.length - 1}
                            className="min-h-[28px] min-w-[28px] rounded border border-slate-300 bg-white p-1 text-slate-700 disabled:opacity-40"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        aria-label={dict.dropzone.remove}
                        onClick={() => removeFile(idx)}
                        className="min-h-[28px] min-w-[28px] rounded border border-slate-300 bg-white p-1 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {isMultiFile && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-bold text-indigo-700 hover:underline"
                >
                  + {isImageInput ? dict.dropzone.selectImagesButton : dict.dropzone.selectMultipleButton}
                </button>
              )}

              {/* Tool-Specific Options */}
              {tool.id === 'pdf-to-jpg' && (
                <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">DPI</label>
                    <select
                      value={dpi}
                      onChange={(e) => setDpi(Number(e.target.value) as SupportedDpi)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value={72}>72 DPI</option>
                      <option value={150}>150 DPI</option>
                      <option value={300}>300 DPI</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Format</label>
                    <select
                      value={imgFormat}
                      onChange={(e) => setImgFormat(e.target.value as ImageExportFormat)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="jpeg">JPG</option>
                      <option value="png">PNG</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {lang === 'bg' ? 'Страници (по избор)' : 'Pages (optional)'}
                    </label>
                    <input
                      type="text"
                      value={pageRange}
                      onChange={(e) => setPageRange(e.target.value)}
                      placeholder="1-3, 5"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}

              {tool.id === 'pdf-to-word' && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700">
                  <label className="flex cursor-pointer items-center gap-2 font-semibold">
                    <input
                      type="checkbox"
                      checked={includeWordImages}
                      onChange={(e) => setIncludeWordImages(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                    />
                    <span>
                      {lang === 'bg'
                        ? 'Вгради изображения на страниците в .docx файла'
                        : 'Embed page visual snapshots inside the .docx file'}
                    </span>
                  </label>
                  <p className="mt-2 text-slate-600">
                    {lang === 'bg'
                      ? 'Работи най-добре с текстови PDF файлове; сканираните PDF документи изискват OCR.'
                      : 'Works best on text PDFs; scanned PDFs require OCR.'}
                  </p>
                </div>
              )}

              {tool.id === 'split-pdf' && (
                <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      {lang === 'bg' ? 'Режим' : 'Mode'}
                    </label>
                    <select
                      value={splitMode}
                      onChange={(e) => setSplitMode(e.target.value as SplitMode)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="ranges">{lang === 'bg' ? 'По диапазон (напр. 1-3, 5)' : 'By page ranges (e.g. 1-3, 5)'}</option>
                      <option value="every_n">{lang === 'bg' ? 'На всеки N страници' : 'Every N pages'}</option>
                      <option value="all_pages">{lang === 'bg' ? 'Всяка страница поотделно (ZIP)' : 'Extract every page (ZIP)'}</option>
                    </select>
                  </div>
                  {splitMode === 'ranges' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        {lang === 'bg' ? 'Диапазон' : 'Range'}
                      </label>
                      <input
                        type="text"
                        value={pageRange}
                        onChange={(e) => setPageRange(e.target.value)}
                        placeholder="1-3, 5"
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  )}
                  {splitMode === 'every_n' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700">N</label>
                      <input
                        type="number"
                        min={1}
                        value={splitEveryN}
                        onChange={(e) => setSplitEveryN(Math.max(1, Number(e.target.value)))}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  )}
                </div>
              )}

              {tool.id === 'compress-pdf' && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
                  <label className="block text-xs font-bold text-slate-700">
                    {lang === 'bg' ? 'Ниво на компресия' : 'Compression Level'}
                  </label>
                  <select
                    value={compressLevel}
                    onChange={(e) => setCompressLevel(e.target.value as CompressionLevel)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="light">{lang === 'bg' ? 'Леко (без загуба на качество)' : 'Light (Lossless structure)'}</option>
                    <option value="recommended">{lang === 'bg' ? 'Препоръчително (150 DPI)' : 'Recommended (150 DPI)'}</option>
                    <option value="strong">{lang === 'bg' ? 'Силно (текстът става изображение)' : 'Strong (rasterises text to images)'}</option>
                  </select>
                </div>
              )}

              {tool.id === 'rotate-pdf' && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
                  <label className="block text-xs font-bold text-slate-700">
                    {lang === 'bg' ? 'Ъгъл на завъртане' : 'Rotation Angle'}
                  </label>
                  <select
                    value={rotateAngle}
                    onChange={(e) => setRotateAngle(Number(e.target.value) as RotationAngle)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value={90}>90°</option>
                    <option value={180}>180°</option>
                    <option value={270}>270°</option>
                  </select>
                </div>
              )}

              {tool.id === 'jpg-to-pdf' && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
                  <label className="block text-xs font-bold text-slate-700">
                    {lang === 'bg' ? 'Размер на страницата' : 'Page Size'}
                  </label>
                  <select
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as PageSizeOption)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="a4">A4</option>
                    <option value="letter">US Letter</option>
                    <option value="fit">{lang === 'bg' ? 'Според снимката' : 'Fit to image'}</option>
                  </select>
                </div>
              )}

              {tool.id === 'unlock-pdf' && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700">
                  <label className="block font-bold">
                    {lang === 'bg' ? 'Парола (ако файлът изисква)' : 'Password (if required)'}
                  </label>
                  <input
                    type="password"
                    value={unlockPassword}
                    onChange={(e) => setUnlockPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <p className="mt-2 text-slate-600">
                    {lang === 'bg'
                      ? 'Само за PDF документи, които притежаваш — не извършваме разбиване на пароли.'
                      : 'Only for PDFs you own or have the password for — no password cracking.'}
                  </p>
                </div>
              )}

              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleRunTool}
                  className="min-h-[44px] rounded-xl bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-700 disabled:opacity-60"
                >
                  {isProcessing ? statusText || dict.dropzone.processing : toolStrings.cta}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFiles([]);
                    setResultBlob(null);
                    setResultSummary(null);
                    setErrorMsg(null);
                  }}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {dict.dropzone.cancel}
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <p role="alert" className="mt-4 text-center text-sm font-bold text-red-700">
              {errorMsg}
            </p>
          )}

          {/* Result Screen + Tool Chaining */}
          {resultBlob && (
            <div aria-live="polite" className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <p className="text-sm font-bold text-emerald-900">
                {resultFileName} {resultSummary ? `— ${resultSummary}` : ''}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadResult}
                  className="min-h-[44px] rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  {lang === 'bg' ? 'Изтегли резултата' : 'Download Result'}
                </button>
                {tool.id === 'pdf-to-text' && (
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-900"
                  >
                    {copied && <Check className="h-4 w-4 text-emerald-600" />}
                    <span>{copied ? 'Copied!' : lang === 'bg' ? 'Копирай текста' : 'Copy Text'}</span>
                  </button>
                )}
              </div>

              {resultFileName.toLowerCase().endsWith('.pdf') && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-700">
                  <span className="font-semibold">
                    {lang === 'bg' ? 'Продължи с:' : 'Continue with:'}
                  </span>
                  {tool.id !== 'compress-pdf' && (
                    <button
                      type="button"
                      onClick={() => handleChainTool('compress-pdf')}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold hover:bg-slate-100"
                    >
                      {dict.tools['compress-pdf'].name}
                    </button>
                  )}
                  {tool.id !== 'rotate-pdf' && (
                    <button
                      type="button"
                      onClick={() => handleChainTool('rotate-pdf')}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold hover:bg-slate-100"
                    >
                      {dict.tools['rotate-pdf'].name}
                    </button>
                  )}
                  {tool.id !== 'split-pdf' && (
                    <button
                      type="button"
                      onClick={() => handleChainTool('split-pdf')}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold hover:bg-slate-100"
                    >
                      {dict.tools['split-pdf'].name}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-700">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>{dict.dropzone.privacyNote}</span>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-700">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-5 px-4">
          <Link href="/about/" className="inline-flex min-h-[24px] items-center hover:text-indigo-600">
            {dict.footer.about}
          </Link>
          <Link href="/privacy/" className="inline-flex min-h-[24px] items-center hover:text-indigo-600">
            {dict.footer.privacy}
          </Link>
          <Link href="/terms/" className="inline-flex min-h-[24px] items-center hover:text-indigo-600">
            {dict.footer.terms}
          </Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('pdfdavinci:open-consent'))}
            className="inline-flex min-h-[24px] items-center font-semibold text-indigo-700 hover:underline"
          >
            {dict.footer.cookieSettings}
          </button>
        </div>
      </footer>
    </div>
  );
}
