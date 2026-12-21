'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, Check, FileUp, Trash2 } from 'lucide-react';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { fileSession } from '@/lib/session/fileSession';
import { executeTool, type ToolOptions } from '@/lib/tools/executeTool';
import { track } from '@/lib/analytics';

interface ToolShellProps {
  lang: SupportedLang;
  tool: ToolRegistryEntry;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export default function ToolShell({ lang, tool }: ToolShellProps) {
  const dict = getDictionary(lang);
  const ui = dict.ui;
  const router = useRouter();
  const toolStrings = dict.tools[tool.id as keyof typeof dict.tools];
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const isMultiFile = tool.multiple;
  const isImageInput = tool.input === 'images';
  const isDocxInput = tool.input === 'docx';

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultSummary, setResultSummary] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultFileName, setResultFileName] = useState('output.pdf');
  const [extractedText, setExtractedText] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  const [showHomeHint, setShowHomeHint] = useState(false);
  const [pageOrder, setPageOrder] = useState<number[]>([]);
  const [deletePages, setDeletePages] = useState<number[]>([]);

  const [options, setOptions] = useState<ToolOptions>({
    dpi: 72,
    imgFormat: tool.id === 'pdf-to-png' ? 'png' : 'jpeg',
    pageRange: '',
    includeWordImages: false,
    splitMode: 'ranges',
    splitEveryN: 1,
    compressLevel: 'light',
    rotateAngle: 90,
    pageSize: 'a4',
    password: '',
    pageOrder: [],
    deletePages: [],
    pageNumberFormat: lang === 'bg' ? 'bg_n_of_n' : 'page_n_of_n',
    watermarkText: '',
    signText: '',
    cropMarginMm: 10,
  });

  useEffect(() => {
    const chained = fileSession.getLastResult();
    if (chained && !isImageInput && chained.fileName.toLowerCase().endsWith('.pdf')) {
      setSelectedFiles([new File([chained.blob], chained.fileName, { type: 'application/pdf' })]);
      fileSession.clear();
    }
  }, [isImageInput]);

  useEffect(() => {
    if (selectedFiles.length !== 1 || tool.input !== 'pdf') return;
    if (tool.id !== 'organize-pdf' && tool.id !== 'delete-pdf-pages') return;
    let cancel = false;
    (async () => {
      const { getPdfPageCount } = await import('@/lib/engines/pageOps');
      const count = await getPdfPageCount(await selectedFiles[0].arrayBuffer());
      if (cancel) return;
      setPageOrder(Array.from({ length: count }, (_, index) => index + 1));
      setDeletePages([]);
    })().catch((err: unknown) => {
      if (!cancel) setErrorMsg(err instanceof Error ? err.message : ui.failed);
    });
    return () => {
      cancel = true;
    };
  }, [selectedFiles, tool.id, tool.input, ui.failed]);

  const handleFilesAdded = useCallback(
    async (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;
      setErrorMsg(null);
      setResultBlob(null);
      setResultSummary(null);
      setDownloaded(false);
      const { detectFileMagicBytes } = await import('@/lib/engines/validators');
      const incoming = Array.from(fileList);
      const valid: File[] = [];
      for (const file of incoming) {
        const header = await file.slice(0, 1024).arrayBuffer();
        const kind = detectFileMagicBytes(header);
        if (isImageInput) {
          if (kind !== 'jpeg' && kind !== 'png') {
            setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
            return;
          }
        } else if (isDocxInput) {
          const docxName = file.name.toLowerCase().endsWith('.docx');
          if (kind !== 'zip' || !docxName) {
            setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
            return;
          }
        } else if (kind !== 'pdf') {
          setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
          return;
        }
        if (file.size > 200 * 1024 * 1024) {
          setErrorMsg(ui.tooLarge);
          return;
        }
        valid.push(file);
      }
      track('file_selected', { tool: tool.id, count: valid.length });
      setSelectedFiles((prev) => (isMultiFile ? [...prev, ...valid] : [valid[0]]));
    },
    [dict.dropzone.invalidType, isDocxInput, isImageInput, isMultiFile, tool.id, ui.tooLarge]
  );

  const moveFile = (index: number, dir: -1 | 1) => {
    setSelectedFiles((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const movePage = (index: number, dir: -1 | 1) => {
    setPageOrder((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleRunTool = async () => {
    setErrorMsg(null);
    setIsProcessing(true);
    setStatusText(dict.dropzone.processing);
    track('tool_started', { tool: tool.id });
    const started = performance.now();
    try {
      const result = await executeTool(
        tool.id,
        selectedFiles,
        lang,
        { ...options, pageOrder, deletePages },
        setStatusText
      );
      setResultBlob(result.blob);
      setResultFileName(result.fileName);
      setResultSummary(result.summary);
      setExtractedText(result.text || '');
      track('tool_succeeded', { tool: tool.id, ms: Math.round(performance.now() - started) });
      const uses = Number(window.localStorage.getItem('pdfdavinci_success_count') || '0') + 1;
      window.localStorage.setItem('pdfdavinci_success_count', String(uses));
      setShowHomeHint(uses >= 2);
    } catch (err) {
      track('tool_failed', { tool: tool.id });
      setErrorMsg(err instanceof Error ? err.message : ui.failed);
    } finally {
      setIsProcessing(false);
      setStatusText('');
    }
  };

  const handleDownload = async () => {
    if (!resultBlob) return;
    const { triggerBrowserDownload } = await import('@/lib/zipHelper');
    triggerBrowserDownload(resultBlob, resultFileName);
    setDownloaded(true);
    track('download_clicked', { tool: tool.id });
  };

  const chainTargets = useMemo(
    () => getReadyTools().filter((entry) => entry.input === 'pdf' && !entry.multiple && entry.id !== tool.id).slice(0, 4),
    [tool.id]
  );

  const selectLabel = isImageInput
    ? dict.dropzone.selectImagesButton
    : isDocxInput
      ? dict.dropzone.selectDocxButton
      : isMultiFile
        ? dict.dropzone.selectMultipleButton
        : dict.dropzone.selectButton;

  return (
    <section aria-labelledby="tool-heading" className="mx-auto w-full max-w-3xl px-4 pb-28 pt-4 sm:px-6 sm:pt-6">
      <p className="text-center text-xs font-semibold text-slate-600">{dict.home.trustStrip}</p>
      <h1 id="tool-heading" className="mx-auto mt-2 max-w-2xl text-center text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
        {toolStrings.h1}
      </h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-slate-700">{toolStrings.shortDesc}</p>

      <div
        className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
        data-testid="tool-drop"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          void handleFilesAdded(event.dataTransfer.files);
        }}
      >
        <input
          ref={fileInputRef}
          data-testid="tool-file-input"
          type="file"
          multiple={isMultiFile}
          accept={isImageInput ? 'image/jpeg,image/png,.jpg,.jpeg,.png' : isDocxInput ? '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf,.pdf'}
          onChange={(event) => handleFilesAdded(event.target.files)}
          className="sr-only"
        />

        {selectedFiles.length === 0 ? (
          <div className="flex flex-col items-center py-2 text-center">
            <button
              type="button"
              data-testid="tool-select"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-base font-bold text-white hover:bg-indigo-700"
            >
              <FileUp className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              <span>{selectLabel}</span>
            </button>
            <p className="mt-3 text-xs text-slate-600">{dict.dropzone.dragHint}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <ul className="space-y-2">
              {selectedFiles.map((file, index) => (
                <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                  <span className="truncate font-semibold text-slate-900">
                    {index + 1}. {file.name} ({formatBytes(file.size)})
                  </span>
                  <span className="flex items-center gap-1">
                    {isMultiFile && (
                      <>
                        <button type="button" aria-label={dict.dropzone.moveUp} onClick={() => moveFile(index, -1)} disabled={index === 0} className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 bg-white disabled:opacity-40">
                          <ArrowUp className="h-5 w-5 text-slate-800" strokeWidth={1.75} />
                        </button>
                        <button type="button" aria-label={dict.dropzone.moveDown} onClick={() => moveFile(index, 1)} disabled={index === selectedFiles.length - 1} className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 bg-white disabled:opacity-40">
                          <ArrowDown className="h-5 w-5 text-slate-800" strokeWidth={1.75} />
                        </button>
                      </>
                    )}
                    <button type="button" aria-label={dict.dropzone.remove} onClick={() => setSelectedFiles((prev) => prev.filter((_, i) => i !== index))} className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 bg-white text-slate-800">
                      <Trash2 className="h-5 w-5" strokeWidth={1.75} />
                    </button>
                  </span>
                </li>
              ))}
            </ul>

            {(tool.id === 'organize-pdf' || tool.id === 'delete-pdf-pages') && (
              <ol data-testid="page-list" className="space-y-2">
                {pageOrder.map((pageNumber, index) => (
                  <li key={`${pageNumber}-${index}`} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                    <span className="font-semibold">{ui.pageLabel} {pageNumber}</span>
                    <span className="flex items-center gap-1">
                      {tool.id === 'delete-pdf-pages' ? (
                        <label className="inline-flex min-h-8 items-center gap-2 text-xs font-semibold">
                          <input
                            data-testid={`page-delete-${pageNumber}`}
                            type="checkbox"
                            checked={deletePages.includes(pageNumber)}
                            onChange={(event) => {
                              setDeletePages((prev) =>
                                event.target.checked ? [...prev, pageNumber] : prev.filter((n) => n !== pageNumber)
                              );
                            }}
                          />
                          {ui.deletePage}
                        </label>
                      ) : (
                        <>
                          <button type="button" data-testid={`page-up-${index}`} aria-label={dict.dropzone.moveUp} onClick={() => movePage(index, -1)} disabled={index === 0} className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 bg-white disabled:opacity-40">
                            <ArrowUp className="h-5 w-5 text-slate-800" strokeWidth={1.75} />
                          </button>
                          <button type="button" data-testid={`page-down-${index}`} aria-label={dict.dropzone.moveDown} onClick={() => movePage(index, 1)} disabled={index === pageOrder.length - 1} className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 bg-white disabled:opacity-40">
                            <ArrowDown className="h-5 w-5 text-slate-800" strokeWidth={1.75} />
                          </button>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {(tool.id === 'pdf-to-jpg' || tool.id === 'pdf-to-png') && (
              <div className="grid gap-3 sm:grid-cols-3">
                <label className="text-xs font-bold text-slate-700">
                  DPI
                  <select data-testid="dpi" value={options.dpi} onChange={(e) => setOptions({ ...options, dpi: Number(e.target.value) as ToolOptions['dpi'] })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                    <option value={72}>72 DPI</option>
                    <option value={150}>150 DPI</option>
                    <option value={300}>300 DPI</option>
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-700">
                  {ui.format}
                  <select data-testid="image-format" value={options.imgFormat} onChange={(e) => setOptions({ ...options, imgFormat: e.target.value as ToolOptions['imgFormat'] })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                    <option value="jpeg">JPG</option>
                    <option value="png">PNG</option>
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-700">
                  {ui.pagesOptional}
                  <input data-testid="page-range" value={options.pageRange} onChange={(e) => setOptions({ ...options, pageRange: e.target.value })} placeholder="1-3, 5" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
                </label>
              </div>
            )}

            {tool.id === 'split-pdf' && (
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-bold text-slate-700">
                  {ui.mode}
                  <select data-testid="split-mode" value={options.splitMode} onChange={(e) => setOptions({ ...options, splitMode: e.target.value as ToolOptions['splitMode'] })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                    <option value="ranges">{ui.byRange}</option>
                    <option value="every_n">{ui.everyN}</option>
                    <option value="all_pages">{ui.allPages}</option>
                  </select>
                </label>
                {options.splitMode === 'ranges' && (
                  <label className="text-xs font-bold text-slate-700">
                    {ui.range}
                    <input data-testid="page-range" value={options.pageRange} onChange={(e) => setOptions({ ...options, pageRange: e.target.value })} placeholder="1-2" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
                  </label>
                )}
                {options.splitMode === 'every_n' && (
                  <label className="text-xs font-bold text-slate-700">
                    N
                    <input data-testid="split-every" type="number" min={1} value={options.splitEveryN} onChange={(e) => setOptions({ ...options, splitEveryN: Math.max(1, Number(e.target.value)) })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
                  </label>
                )}
              </div>
            )}

            {tool.id === 'extract-pdf-pages' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.range}
                <input data-testid="page-range" value={options.pageRange} onChange={(e) => setOptions({ ...options, pageRange: e.target.value })} placeholder="1-2, 4" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
              </label>
            )}

            {tool.id === 'compress-pdf' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.compression}
                <select data-testid="compress-level" value={options.compressLevel} onChange={(e) => setOptions({ ...options, compressLevel: e.target.value as ToolOptions['compressLevel'] })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                  <option value="light">{ui.light}</option>
                  <option value="recommended">{ui.recommended}</option>
                  <option value="maximum">{ui.maximum}</option>
                </select>
              </label>
            )}

            {tool.id === 'rotate-pdf' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.angle}
                <select data-testid="rotate-angle" value={options.rotateAngle} onChange={(e) => setOptions({ ...options, rotateAngle: Number(e.target.value) as ToolOptions['rotateAngle'] })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                  <option value={90}>90°</option>
                  <option value={180}>180°</option>
                  <option value={270}>270°</option>
                </select>
              </label>
            )}

            {tool.id === 'jpg-to-pdf' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.pageSize}
                <select data-testid="page-size" value={options.pageSize} onChange={(e) => setOptions({ ...options, pageSize: e.target.value as ToolOptions['pageSize'] })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                  <option value="a4">A4</option>
                  <option value="letter">Letter</option>
                  <option value="fit">{ui.fitImage}</option>
                </select>
              </label>
            )}

            {tool.id === 'pdf-to-word' && (
              <label className="flex items-start gap-2 text-sm text-slate-700">
                <input type="checkbox" className="mt-1" checked={options.includeWordImages} onChange={(e) => setOptions({ ...options, includeWordImages: e.target.checked })} />
                <span>{ui.wordImages}</span>
              </label>
            )}

            {tool.input === 'pdf' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.password}
                <input data-testid="password-input" type="password" value={options.password} autoComplete="off" onChange={(e) => setOptions({ ...options, password: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
                <span className="mt-1 block font-medium text-slate-600">{ui.passwordHint}</span>
              </label>
            )}

            {tool.id === 'add-page-numbers' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.pageNumberFormat}
                <select data-testid="page-number-format" value={options.pageNumberFormat} onChange={(e) => setOptions({ ...options, pageNumberFormat: e.target.value as ToolOptions['pageNumberFormat'] })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">
                  <option value="n">{ui.fmtN}</option>
                  <option value="page_n_of_n">{ui.fmtPage}</option>
                  <option value="bg_n_of_n">{ui.fmtBg}</option>
                </select>
              </label>
            )}

            {tool.id === 'add-watermark' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.watermark}
                <input data-testid="watermark-text" value={options.watermarkText} onChange={(e) => setOptions({ ...options, watermarkText: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
              </label>
            )}

            {tool.id === 'sign-pdf' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.signature}
                <input data-testid="sign-text" value={options.signText} onChange={(e) => setOptions({ ...options, signText: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
                <span className="mt-1 block font-medium text-slate-600">{ui.signatureNote}</span>
              </label>
            )}

            {tool.id === 'crop-pdf' && (
              <label className="block text-xs font-bold text-slate-700">
                {ui.cropMargin}
                <input data-testid="crop-margin" type="number" min={1} max={40} value={options.cropMarginMm} onChange={(e) => setOptions({ ...options, cropMarginMm: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium" />
              </label>
            )}

            {tool.id === 'grayscale-pdf' && <p className="text-xs text-slate-600">{ui.grayscaleNote}</p>}
            {tool.id === 'flatten-pdf' && <p className="text-xs text-slate-600">{ui.flattenNote}</p>}
            {tool.id === 'remove-metadata' && <p className="text-xs text-slate-600">{ui.metadataNote}</p>}
            {tool.id === 'pdf-to-word' && <p className="text-xs text-slate-600">{ui.wordNote}</p>}

            <div className="tool-actions sticky bottom-0 z-20 -mx-4 flex items-center justify-center gap-3 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
              <button type="button" data-testid="tool-run" disabled={isProcessing} onClick={handleRunTool} className="min-h-12 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60">
                {isProcessing ? statusText || dict.dropzone.processing : toolStrings.cta}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedFiles([]);
                  setResultBlob(null);
                  setResultSummary(null);
                  setErrorMsg(null);
                  setPageOrder([]);
                  setDeletePages([]);
                }}
                className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800"
              >
                {dict.dropzone.cancel}
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <p data-testid="tool-error" role="alert" className="mt-4 text-center text-sm font-bold text-red-700">
            {errorMsg}
          </p>
        )}

        <div aria-live="polite" className="sr-only">
          {statusText}
        </div>

        {resultBlob && (
          <div data-testid="tool-result" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
            <p className="text-sm font-bold text-emerald-950">
              {resultFileName}
              {resultSummary ? ` — ${resultSummary}` : ''}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button type="button" data-testid="tool-download" onClick={handleDownload} className="min-h-12 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white">
                {ui.download}
              </button>
              {tool.id === 'pdf-to-text' && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(extractedText);
                      setCopied(true);
                    } catch {
                      setCopied(false);
                    }
                  }}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold"
                >
                  {copied && <Check className="h-5 w-5" strokeWidth={1.75} />}
                  {copied ? ui.copied : ui.copyText}
                </button>
              )}
            </div>
            {downloaded && resultFileName.toLowerCase().endsWith('.pdf') && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="font-semibold text-slate-700">{ui.continueWith}</span>
                {chainTargets.map((target) => (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => {
                      if (!resultBlob) return;
                      fileSession.setLastResult(resultBlob, resultFileName);
                      track('chain_clicked', { from: tool.id, to: target.id });
                      router.push(getToolUrl(lang, target));
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                  >
                    {dict.tools[target.id as keyof typeof dict.tools].name}
                  </button>
                ))}
              </div>
            )}
            {downloaded && typeof navigator !== 'undefined' && 'share' in navigator && (
              <button
                type="button"
                className="mt-3 text-xs font-bold text-indigo-700"
                onClick={() => {
                  navigator.share?.({ title: 'PDFDaVinci', url: window.location.href }).catch(() => undefined);
                }}
              >
                {ui.share}
              </button>
            )}
            {downloaded && (
              <div className="mt-4 text-xs text-slate-700">
                <p className="font-semibold">{ui.wasUseful}</p>
                <div className="mt-2 flex justify-center gap-2">
                  <button type="button" className="min-h-8 rounded-lg border border-slate-300 bg-white px-3 font-bold" onClick={() => setFeedback('yes')}>{ui.yes}</button>
                  <button type="button" className="min-h-8 rounded-lg border border-slate-300 bg-white px-3 font-bold" onClick={() => setFeedback('no')}>{ui.no}</button>
                </div>
                {feedback && <p className="mt-2">{ui.savedLocally}</p>}
              </div>
            )}
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{ui.advertisement}</p>
            <div className="ad-slot-leaderboard mt-1 rounded-lg border border-dashed border-slate-300 bg-white" data-ad-slot="result" />
          </div>
        )}
      </div>

      <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-slate-600">{dict.dropzone.privacyNote}</p>
      {showHomeHint && <p className="mt-2 text-center text-xs text-slate-600">{ui.addToHome}</p>}
    </section>
  );
}
