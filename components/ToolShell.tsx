'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, Check, FileUp, Trash2 } from 'lucide-react';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { fileSession } from '@/lib/session/fileSession';
import { takePendingFiles } from '@/lib/session/pendingFiles';
import { executeTool, type ToolOptions } from '@/lib/tools/executeTool';
import { track } from '@/lib/analytics';
import ResultPreview from '@/components/ResultPreview';
import { DriveOpenButton, DriveSaveButton } from '@/components/DriveControls';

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

function OptionCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#CBD5E1] bg-slate-50/80 p-4 transition hover:border-[#2563EB]">
      <div className="grid gap-3">{children}</div>
    </div>
  );
}

function ChoiceField<T extends string | number>({
  testId,
  label,
  value,
  onChange,
  options,
}: {
  testId: string;
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div>
      <p className="ui-label">{label}</p>
      <select
        data-testid={testId}
        value={String(value)}
        onChange={(event) => {
          const match = options.find((option) => String(option.value) === event.target.value);
          if (match) onChange(match.value);
        }}
        className="sr-only"
      >
        {options.map((option) => (
          <option key={String(option.value)} value={String(option.value)}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="segmented" role="radiogroup" aria-label={label}>
        {options.map((option) => (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            className="segmented-btn"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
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
  const isOcrInput = tool.input === 'pdf_or_image';
  const isExcelInput = tool.input === 'excel';
  const isPptxInput = tool.input === 'pptx';
  const isHtmlInput = tool.input === 'html';
  const abortRef = React.useRef<AbortController | null>(null);

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resultSummary, setResultSummary] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultFileName, setResultFileName] = useState('output.pdf');
  const [extraBlob, setExtraBlob] = useState<Blob | null>(null);
  const [extraFileName, setExtraFileName] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  const [showHomeHint, setShowHomeHint] = useState(false);
  const [pageOrder, setPageOrder] = useState<number[]>([]);
  const [deletePages, setDeletePages] = useState<number[]>([]);
  const [isDragging, setIsDragging] = useState(false);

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
    ocrLang: 'bul+eng',
    excelSheet: 'all',
    excelOrientation: 'portrait',
    excelMergeSheets: false,
    htmlPaste: '',
    htmlMarginMm: 15,
  });
  const [excelSheets, setExcelSheets] = useState<string[]>([]);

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
      setExtractedText('');
      setDownloaded(false);
      const { detectFileMagicBytes } = await import('@/lib/engines/validators');
      const incoming = Array.from(fileList);
      const valid: File[] = [];
      for (const file of incoming) {
        const header = await file.slice(0, 1024).arrayBuffer();
        const kind = detectFileMagicBytes(header);
        if ((isExcelInput || isPptxInput || isHtmlInput || tool.id === 'pdf-to-excel' || tool.input === 'pdf') && file.size === 0) {
          setErrorMsg(lang === 'bg' ? 'Файлът е празен.' : 'This file is empty.');
          setSelectedFiles([]);
          return;
        }
        if (isImageInput) {
          if (kind !== 'jpeg' && kind !== 'png') {
            setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
            setSelectedFiles([]);
            return;
          }
        } else if (isOcrInput) {
          if (kind !== 'pdf' && kind !== 'jpeg' && kind !== 'png') {
            setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
            setSelectedFiles([]);
            return;
          }
        } else if (isDocxInput) {
          const docxName = file.name.toLowerCase().endsWith('.docx');
          if (kind !== 'zip' || !docxName) {
            setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
            setSelectedFiles([]);
            return;
          }
        } else if (isExcelInput) {
          const lower = file.name.toLowerCase();
          const ok = lower.endsWith('.xlsx') || lower.endsWith('.xls') || lower.endsWith('.csv');
          if (!ok) {
            setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
            setSelectedFiles([]);
            return;
          }
        } else if (isPptxInput) {
          if (kind !== 'zip' || !file.name.toLowerCase().endsWith('.pptx')) {
            setErrorMsg(lang === 'bg' ? 'Файлът е повреден или не е истински PowerPoint файл.' : 'This file is damaged or is not a real PowerPoint file.');
            setSelectedFiles([]);
            return;
          }
        } else if (isHtmlInput) {
          const lower = file.name.toLowerCase();
          if (!lower.endsWith('.html') && !lower.endsWith('.htm')) {
            setErrorMsg(`"${file.name}": ${dict.dropzone.invalidType}`);
            setSelectedFiles([]);
            return;
          }
        } else if (kind !== 'pdf') {
          setErrorMsg(lang === 'bg' ? 'Файлът е повреден или не е истински PDF файл.' : 'This file is damaged or is not a real PDF file.');
          setSelectedFiles([]);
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
      if (isExcelInput && valid[0]) {
        const { listExcelSheetNames } = await import('@/lib/engines/excelToPdf');
        try {
          const names = listExcelSheetNames(await valid[0].arrayBuffer());
          setExcelSheets(names);
          setOptions((prev) => ({ ...prev, excelSheet: 'all' }));
        } catch {
          setExcelSheets([]);
        }
      }
    },
    [dict.dropzone.invalidType, isDocxInput, isExcelInput, isHtmlInput, isImageInput, isMultiFile, isOcrInput, isPptxInput, tool.id, ui.tooLarge]
  );

  useEffect(() => {
    const pending = takePendingFiles();
    if (pending.length > 0) {
      const transfer = new DataTransfer();
      pending.forEach((file) => transfer.items.add(file));
      void handleFilesAdded(transfer.files);
      return;
    }
    const chained = fileSession.getLastResult();
    if (chained && !isImageInput && chained.fileName.toLowerCase().endsWith('.pdf')) {
      setSelectedFiles([new File([chained.blob], chained.fileName, { type: 'application/pdf' })]);
      fileSession.clear();
    }
  }, [handleFilesAdded, isImageInput]);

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
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const result = await executeTool(
        tool.id,
        selectedFiles,
        lang,
        { ...options, pageOrder, deletePages, htmlPaste: options.htmlPaste },
        setStatusText,
        controller.signal
      );
      setResultBlob(result.blob);
      setResultFileName(result.fileName);
      setResultSummary(result.summary);
      setExtractedText(result.text || '');
      setExtraBlob(result.extraBlob || null);
      setExtraFileName(result.extraFileName || '');
      track('tool_succeeded', { tool: tool.id, ms: Math.round(performance.now() - started) });
      const uses = Number(window.localStorage.getItem('pdfdavinci_success_count') || '0') + 1;
      window.localStorage.setItem('pdfdavinci_success_count', String(uses));
      setShowHomeHint(uses >= 2);
    } catch (err) {
      track('tool_failed', { tool: tool.id });
      const message = err instanceof Error ? err.message : ui.failed;
      setErrorMsg(message === 'OCR cancelled' ? (lang === 'bg' ? 'Разпознаването е спряно.' : 'OCR cancelled.') : message);
      if (/damaged|повреден/i.test(message)) setSelectedFiles([]);
    } finally {
      abortRef.current = null;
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

  const selectLabel = isOcrInput
    ? dict.dropzone.selectOcrButton
    : isImageInput
      ? dict.dropzone.selectImagesButton
      : isDocxInput
        ? dict.dropzone.selectDocxButton
        : isExcelInput
          ? dict.dropzone.selectExcelButton
          : isPptxInput
            ? dict.dropzone.selectPptxButton
            : isHtmlInput
              ? dict.dropzone.selectHtmlButton
              : isMultiFile
                ? dict.dropzone.selectMultipleButton
                : dict.dropzone.selectButton;

  const htmlReady = isHtmlInput && Boolean(options.htmlPaste.trim());
  const step = resultBlob ? 3 : selectedFiles.length > 0 || htmlReady ? 2 : 1;
  const steps = [
    { n: 1, label: dict.home.step1Title },
    { n: 2, label: dict.ui.howTo },
    { n: 3, label: dict.ui.download },
  ];

  return (
    <section aria-labelledby="tool-heading" className="site-wrap w-full pb-10 pt-5 sm:pb-12 sm:pt-7">
      <div className="mx-auto w-full max-w-4xl">
        <p className="text-center text-xs font-semibold text-slate-600">{dict.home.trustStrip}</p>
        <h1 id="tool-heading" className="mx-auto mt-2 max-w-3xl text-center text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {toolStrings.h1}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-slate-700">{toolStrings.shortDesc}</p>

        <ol className="mx-auto mt-4 flex max-w-xl items-center justify-between gap-2" aria-label={dict.home.howItWorksTitle}>
          {steps.map((item, index) => (
            <li key={item.n} className="flex flex-1 items-center gap-2">
              <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black ${step >= item.n ? 'bg-[#2563EB] text-white' : 'bg-white text-slate-500 ring-1 ring-slate-300'}`}>
                {item.n}
              </span>
              <span className={`hidden text-xs font-bold sm:inline ${step >= item.n ? 'text-slate-900' : 'text-slate-500'}`}>{item.label}</span>
              {index < steps.length - 1 && <span className={`h-px flex-1 ${step > item.n ? 'bg-[#2563EB]' : 'bg-slate-300'}`} />}
            </li>
          ))}
        </ol>

        <div
          className="surface-card mt-4 p-4 sm:p-6"
          data-testid="tool-drop"
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            void handleFilesAdded(event.dataTransfer.files);
          }}
        >
          <input
            ref={fileInputRef}
            data-testid="tool-file-input"
            type="file"
            multiple={isMultiFile}
            accept={isOcrInput ? 'application/pdf,.pdf,image/jpeg,image/png,.jpg,.jpeg,.png' : isImageInput ? 'image/jpeg,image/png,.jpg,.jpeg,.png' : isDocxInput ? '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document' : isExcelInput ? '.xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv' : isPptxInput ? '.pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation' : isHtmlInput ? '.html,.htm,text/html' : 'application/pdf,.pdf'}
            onChange={(event) => handleFilesAdded(event.target.files)}
            className="sr-only"
          />

          {selectedFiles.length === 0 && !htmlReady ? (
            <div className={`dropzone-panel ${isDragging ? 'is-active' : ''}`}>
              <button
                type="button"
                data-testid="tool-select"
                onClick={() => fileInputRef.current?.click()}
                className="ui-btn"
              >
                <FileUp className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                <span>{selectLabel}</span>
              </button>
              <p className="mt-3 text-sm font-medium text-slate-600">{dict.dropzone.dragHint}</p>
              <DriveOpenButton
                lang={lang}
                input={tool.input}
                multiple={isMultiFile}
                onFiles={(files) => void handleFilesAdded(files)}
                onError={(message) => setErrorMsg(message || null)}
              />
              {isHtmlInput && (
                <label className="ui-label mt-4 w-full max-w-xl text-left">
                  {ui.htmlPaste}
                  <textarea
                    data-testid="html-paste"
                    value={options.htmlPaste}
                    onChange={(event) => setOptions({ ...options, htmlPaste: event.target.value })}
                    className="ui-field min-h-32"
                    placeholder={ui.htmlPasteHint}
                  />
                </label>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <ul className="space-y-2">
                {selectedFiles.map((file, index) => (
                  <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-2 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm shadow-sm transition hover:border-[#2563EB]">
                    <span className="truncate font-semibold text-slate-900">
                      {index + 1}. {file.name} ({formatBytes(file.size)})
                    </span>
                    <span className="flex items-center gap-1">
                      {isMultiFile && (
                        <>
                          <button type="button" aria-label={dict.dropzone.moveUp} onClick={() => moveFile(index, -1)} disabled={index === 0} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white disabled:opacity-40">
                            <ArrowUp className="h-5 w-5 text-slate-800" strokeWidth={1.75} />
                          </button>
                          <button type="button" aria-label={dict.dropzone.moveDown} onClick={() => moveFile(index, 1)} disabled={index === selectedFiles.length - 1} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white disabled:opacity-40">
                            <ArrowDown className="h-5 w-5 text-slate-800" strokeWidth={1.75} />
                          </button>
                        </>
                      )}
                      <button type="button" aria-label={dict.dropzone.remove} onClick={() => setSelectedFiles((prev) => prev.filter((_, i) => i !== index))} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800">
                        <Trash2 className="h-5 w-5" strokeWidth={1.75} />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
              {isMultiFile && (
                <DriveOpenButton
                  lang={lang}
                  input={tool.input}
                  multiple
                  onFiles={(files) => void handleFilesAdded(files)}
                  onError={(message) => setErrorMsg(message || null)}
                />
              )}

              {(tool.id === 'organize-pdf' || tool.id === 'delete-pdf-pages') && (
                <ol data-testid="page-list" className="space-y-2">
                  {pageOrder.map((pageNumber, index) => (
                    <li key={`${pageNumber}-${index}`} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                      <span className="font-semibold">{ui.pageLabel} {pageNumber}</span>
                      <span className="flex items-center gap-1">
                        {tool.id === 'delete-pdf-pages' ? (
                          <label className="inline-flex min-h-8 items-center gap-2 text-xs font-semibold">
                            <input
                              data-testid={`page-delete-${pageNumber}`}
                              type="checkbox"
                              className="ui-check"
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
                            <button type="button" data-testid={`page-up-${index}`} aria-label={dict.dropzone.moveUp} onClick={() => movePage(index, -1)} disabled={index === 0} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white disabled:opacity-40">
                              <ArrowUp className="h-5 w-5 text-slate-800" strokeWidth={1.75} />
                            </button>
                            <button type="button" data-testid={`page-down-${index}`} aria-label={dict.dropzone.moveDown} onClick={() => movePage(index, 1)} disabled={index === pageOrder.length - 1} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white disabled:opacity-40">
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
                <OptionCard>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <ChoiceField
                      testId="dpi"
                      label="DPI"
                      value={options.dpi ?? 72}
                      onChange={(dpi) => setOptions({ ...options, dpi })}
                      options={[
                        { value: 72, label: '72 DPI' },
                        { value: 150, label: '150 DPI' },
                        { value: 300, label: '300 DPI' },
                      ]}
                    />
                    <ChoiceField
                      testId="image-format"
                      label={ui.format}
                      value={options.imgFormat ?? 'jpeg'}
                      onChange={(imgFormat) => setOptions({ ...options, imgFormat })}
                      options={[
                        { value: 'jpeg', label: 'JPG' },
                        { value: 'png', label: 'PNG' },
                      ]}
                    />
                    <label className="ui-label">
                      {ui.pagesOptional}
                      <input data-testid="page-range" value={options.pageRange} onChange={(e) => setOptions({ ...options, pageRange: e.target.value })} placeholder="1-3, 5" className="ui-field" />
                    </label>
                  </div>
                </OptionCard>
              )}

              {tool.id === 'split-pdf' && (
                <OptionCard>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <ChoiceField
                      testId="split-mode"
                      label={ui.mode}
                      value={options.splitMode ?? 'ranges'}
                      onChange={(splitMode) => setOptions({ ...options, splitMode })}
                      options={[
                        { value: 'ranges', label: ui.byRange },
                        { value: 'every_n', label: ui.everyN },
                        { value: 'all_pages', label: ui.allPages },
                      ]}
                    />
                    {options.splitMode === 'ranges' && (
                      <label className="ui-label">
                        {ui.range}
                        <input data-testid="page-range" value={options.pageRange} onChange={(e) => setOptions({ ...options, pageRange: e.target.value })} placeholder="1-2" className="ui-field" />
                      </label>
                    )}
                    {options.splitMode === 'every_n' && (
                      <label className="ui-label">
                        N
                        <input data-testid="split-every" type="number" min={1} value={options.splitEveryN} onChange={(e) => setOptions({ ...options, splitEveryN: Math.max(1, Number(e.target.value)) })} className="ui-field" />
                      </label>
                    )}
                  </div>
                </OptionCard>
              )}

              {tool.id === 'extract-pdf-pages' && (
                <OptionCard>
                  <label className="ui-label">
                    {ui.range}
                    <input data-testid="page-range" value={options.pageRange} onChange={(e) => setOptions({ ...options, pageRange: e.target.value })} placeholder="1-2, 4" className="ui-field" />
                  </label>
                </OptionCard>
              )}

              {tool.id === 'compress-pdf' && (
                <OptionCard>
                  <ChoiceField
                    testId="compress-level"
                    label={ui.compression}
                    value={options.compressLevel ?? 'light'}
                    onChange={(compressLevel) => setOptions({ ...options, compressLevel })}
                    options={[
                      { value: 'light', label: ui.light },
                      { value: 'recommended', label: ui.recommended },
                      { value: 'maximum', label: ui.maximum },
                    ]}
                  />
                </OptionCard>
              )}

              {tool.id === 'rotate-pdf' && (
                <OptionCard>
                  <ChoiceField
                    testId="rotate-angle"
                    label={ui.angle}
                    value={options.rotateAngle ?? 90}
                    onChange={(rotateAngle) => setOptions({ ...options, rotateAngle })}
                    options={[
                      { value: 90, label: '90°' },
                      { value: 180, label: '180°' },
                      { value: 270, label: '270°' },
                    ]}
                  />
                </OptionCard>
              )}

              {tool.id === 'jpg-to-pdf' && (
                <OptionCard>
                  <ChoiceField
                    testId="page-size"
                    label={ui.pageSize}
                    value={options.pageSize ?? 'a4'}
                    onChange={(pageSize) => setOptions({ ...options, pageSize })}
                    options={[
                      { value: 'a4', label: 'A4' },
                      { value: 'letter', label: 'Letter' },
                      { value: 'fit', label: ui.fitImage },
                    ]}
                  />
                </OptionCard>
              )}

              {tool.id === 'pdf-to-word' && (
                <OptionCard>
                  <label className="flex items-start gap-3 text-sm text-slate-800">
                    <input type="checkbox" className="ui-check" checked={options.includeWordImages} onChange={(e) => setOptions({ ...options, includeWordImages: e.target.checked })} />
                    <span>{ui.wordImages}</span>
                  </label>
                </OptionCard>
              )}

              {tool.input === 'pdf' && (
                <OptionCard>
                  <label className="ui-label">
                    {ui.password}
                    <input data-testid="password-input" type="password" value={options.password} autoComplete="off" onChange={(e) => setOptions({ ...options, password: e.target.value })} className="ui-field" />
                    <span className="mt-1.5 block text-xs font-medium text-slate-600">{ui.passwordHint}</span>
                  </label>
                </OptionCard>
              )}

              {tool.id === 'add-page-numbers' && (
                <OptionCard>
                  <ChoiceField
                    testId="page-number-format"
                    label={ui.pageNumberFormat}
                    value={options.pageNumberFormat ?? 'page_n_of_n'}
                    onChange={(pageNumberFormat) => setOptions({ ...options, pageNumberFormat })}
                    options={[
                      { value: 'n', label: ui.fmtN },
                      { value: 'page_n_of_n', label: ui.fmtPage },
                      { value: 'bg_n_of_n', label: ui.fmtBg },
                    ]}
                  />
                </OptionCard>
              )}

              {tool.id === 'add-watermark' && (
                <OptionCard>
                  <label className="ui-label">
                    {ui.watermark}
                    <input data-testid="watermark-text" value={options.watermarkText} onChange={(e) => setOptions({ ...options, watermarkText: e.target.value })} className="ui-field" />
                  </label>
                </OptionCard>
              )}

              {tool.id === 'sign-pdf' && (
                <OptionCard>
                  <label className="ui-label">
                    {ui.signature}
                    <input data-testid="sign-text" value={options.signText} onChange={(e) => setOptions({ ...options, signText: e.target.value })} className="ui-field" />
                    <span className="mt-1.5 block text-xs font-medium text-slate-600">{ui.signatureNote}</span>
                  </label>
                </OptionCard>
              )}

              {tool.id === 'crop-pdf' && (
                <OptionCard>
                  <label className="ui-label">
                    {ui.cropMargin}
                    <input data-testid="crop-margin" type="number" min={1} max={40} value={options.cropMarginMm} onChange={(e) => setOptions({ ...options, cropMarginMm: Number(e.target.value) })} className="ui-field" />
                  </label>
                </OptionCard>
              )}

              {tool.id === 'grayscale-pdf' && <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{ui.grayscaleNote}</p>}
              {tool.id === 'flatten-pdf' && <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{ui.flattenNote}</p>}
              {tool.id === 'remove-metadata' && <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{ui.metadataNote}</p>}
              {tool.id === 'pdf-to-word' && <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{ui.wordNote}</p>}

              {tool.id === 'excel-to-pdf' && (
                <OptionCard>
                  <label className="ui-label">
                    {ui.excelSheet}
                    <select
                      data-testid="excel-sheet"
                      className="ui-field"
                      value={options.excelSheet}
                      onChange={(event) => setOptions({ ...options, excelSheet: event.target.value })}
                    >
                      <option value="all">{ui.excelAllSheets}</option>
                      {excelSheets.map((name) => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </label>
                  <ChoiceField
                    testId="excel-orientation"
                    label={ui.excelOrientation}
                    value={options.excelOrientation}
                    onChange={(excelOrientation) => setOptions({ ...options, excelOrientation })}
                    options={[
                      { value: 'portrait', label: ui.excelPortrait },
                      { value: 'landscape', label: ui.excelLandscape },
                    ]}
                  />
                  <p className="text-xs font-medium text-slate-600">{ui.excelNote}</p>
                </OptionCard>
              )}

              {tool.id === 'pdf-to-excel' && (
                <OptionCard>
                  <label className="flex items-start gap-3 text-sm text-slate-800">
                    <input
                      data-testid="excel-merge"
                      type="checkbox"
                      className="ui-check"
                      checked={options.excelMergeSheets}
                      onChange={(event) => setOptions({ ...options, excelMergeSheets: event.target.checked })}
                    />
                    <span>{ui.excelMergeSheets}</span>
                  </label>
                  <p className="text-xs font-medium text-slate-600">{ui.pdfExcelNote}</p>
                </OptionCard>
              )}

              {tool.id === 'powerpoint-to-pdf' && (
                <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{ui.pptxNote}</p>
              )}

              {tool.id === 'html-to-pdf' && (
                <OptionCard>
                  {selectedFiles.length === 0 && (
                    <label className="ui-label">
                      {ui.htmlPaste}
                      <textarea
                        data-testid="html-paste"
                        value={options.htmlPaste}
                        onChange={(event) => setOptions({ ...options, htmlPaste: event.target.value })}
                        className="ui-field min-h-32"
                      />
                    </label>
                  )}
                  <label className="ui-label">
                    {ui.htmlMargin}
                    <input
                      data-testid="html-margin"
                      type="number"
                      min={8}
                      max={30}
                      value={options.htmlMarginMm}
                      onChange={(event) => setOptions({ ...options, htmlMarginMm: Number(event.target.value) })}
                      className="ui-field"
                    />
                  </label>
                  <p className="text-xs font-medium text-slate-600">{ui.htmlNote}</p>
                </OptionCard>
              )}

              {tool.id === 'ocr-pdf' && (
                <OptionCard>
                  <ChoiceField
                    testId="ocr-lang"
                    label={ui.ocrLanguage}
                    value={options.ocrLang ?? 'bul+eng'}
                    onChange={(ocrLang) => setOptions({ ...options, ocrLang })}
                    options={[
                      { value: 'bul+eng', label: ui.ocrLangBoth },
                      { value: 'bul', label: ui.ocrLangBg },
                      { value: 'eng', label: ui.ocrLangEn },
                    ]}
                  />
                  <p className="text-xs font-medium text-slate-600">{ui.ocrNote}</p>
                </OptionCard>
              )}

              <div className="tool-actions sticky bottom-0 z-20 -mx-4 flex items-center justify-center gap-3 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
                <button type="button" data-testid="tool-run" disabled={isProcessing || Boolean(errorMsg) || (selectedFiles.length === 0 && !htmlReady)} onClick={handleRunTool} className="ui-btn">
                  {isProcessing ? statusText || dict.dropzone.processing : toolStrings.cta}
                </button>
                {tool.id === 'ocr-pdf' && isProcessing && (
                  <button
                    type="button"
                    data-testid="ocr-cancel"
                    onClick={() => abortRef.current?.abort()}
                    className="ui-btn-secondary"
                  >
                    {ui.ocrCancel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    abortRef.current?.abort();
                    setSelectedFiles([]);
                    setExcelSheets([]);
                    setOptions((prev) => ({ ...prev, htmlPaste: '', excelSheet: 'all' }));
                    setResultBlob(null);
                    setResultSummary(null);
                    setExtractedText('');
                    setExtraBlob(null);
                    setExtraFileName('');
                    setErrorMsg(null);
                    setPageOrder([]);
                    setDeletePages([]);
                    setDownloaded(false);
                    setCopied(false);
                  }}
                  className="ui-btn-secondary"
                >
                  {dict.dropzone.cancel}
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <p data-testid="tool-error" role="alert" className="ui-alert-error text-center">
              {errorMsg}
              {tool.id === 'pdf-to-excel' && /OCR|скан|scan/i.test(errorMsg) && (
                <>
                  {' '}
                  <a className="font-bold underline" href={lang === 'bg' ? '/bg/ocr-razpoznavane-na-tekst/' : '/en/ocr-pdf/'}>
                    {lang === 'bg' ? 'Отвори OCR' : 'Open OCR'}
                  </a>
                </>
              )}
            </p>
          )}

          <div aria-live="polite" className="sr-only">
            {statusText}
          </div>

          {resultBlob && (
            <div data-testid="tool-result" className="ui-alert-success">
              <p className="text-sm font-bold text-emerald-950">
                {resultFileName}
                {resultSummary ? ` — ${resultSummary}` : ''}
              </p>
              <ResultPreview lang={lang} blob={resultBlob} fileName={resultFileName} text={extractedText} />
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button type="button" data-testid="tool-download" onClick={handleDownload} className="inline-flex min-h-12 items-center rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800">
                  {ui.download}
                </button>
                <DriveSaveButton lang={lang} blob={resultBlob} fileName={resultFileName} />
                {tool.id === 'ocr-pdf' && extraBlob && (
                  <>
                    <button
                      type="button"
                      data-testid="ocr-download-docx"
                      onClick={async () => {
                        const { triggerBrowserDownload } = await import('@/lib/zipHelper');
                        triggerBrowserDownload(extraBlob, extraFileName || 'ocr.docx');
                      }}
                      className="ui-btn-secondary"
                    >
                      {ui.ocrDownloadDocx}
                    </button>
                    <DriveSaveButton lang={lang} blob={extraBlob} fileName={extraFileName || 'ocr.docx'} />
                  </>
                )}
                {(tool.id === 'pdf-to-text' || tool.id === 'ocr-pdf') && (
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
                    className="ui-btn-secondary"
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
                  className="mt-3 text-xs font-bold text-[#1D4ED8]"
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
      </div>
    </section>
  );
}
