'use client';

import React, { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, FileUp, Globe, ShieldCheck } from 'lucide-react';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import type { PdfDocumentMeta, ProcessingProgress, RenderedPage } from '@/lib/pdfEngine';

interface ToolShellProps {
  lang: SupportedLang;
  tool: ToolRegistryEntry;
  otherLangHref: string;
}

export default function ToolShell({ lang, tool, otherLangHref }: ToolShellProps) {
  const dict = getDictionary(lang);
  const toolStrings = dict.tools[tool.id as keyof typeof dict.tools];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState<ProcessingProgress | null>(null);
  const [meta, setMeta] = useState<PdfDocumentMeta | null>(null);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [fullText, setFullText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      setErrorMsg(null);
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        setErrorMsg(dict.dropzone.invalidType);
        return;
      }

      setIsProcessing(true);
      try {
        // Lazy-load heavy PDF engine only after the user selects a file
        const engine = await import('@/lib/pdfEngine');
        const result = await engine.processPdfInRam(file, 2.0, 0.92, (p) => setProgress(p));
        setMeta(result.meta);
        setPages(result.pages);
        setFullText(result.fullText);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Processing failed.');
      } finally {
        setIsProcessing(false);
      }
    },
    [dict.dropzone.invalidType]
  );

  const handleDownloadWord = async () => {
    if (!meta) return;
    const engine = await import('@/lib/pdfEngine');
    const zipHelper = await import('@/lib/zipHelper');
    const blob = engine.createWordDocBlob(meta.fileName, pages, true);
    const base = meta.fileName.replace(/\.pdf$/i, '') || 'document';
    zipHelper.triggerBrowserDownload(blob, `${base}.doc`);
  };

  const handleDownloadZip = async () => {
    if (!meta) return;
    const zipHelper = await import('@/lib/zipHelper');
    const blob = await zipHelper.generateImagesZipBlob(meta.fileName, pages, true);
    const base = meta.fileName.replace(/\.pdf$/i, '') || 'document';
    zipHelper.triggerBrowserDownload(blob, `${base}-images.zip`);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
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

      {/* Compact Unified Header: <=56px mobile, <=64px desktop */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <Link href={`/${lang}/`} className="flex min-h-[24px] items-center gap-2 font-black text-slate-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-black text-white">
              PDF
            </span>
            <span className="text-lg tracking-tight">PDFDaVinci</span>
          </Link>

          <nav aria-label={dict.nav.allTools} className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
            <Link href={`/${lang}/`} className="min-h-[24px] py-1 hover:text-indigo-600">
              {dict.nav.home}
            </Link>
            <Link href={`/${lang}/${lang === 'bg' ? 'pdf-v-jpg' : 'pdf-to-jpg'}/`} className="min-h-[24px] py-1 hover:text-indigo-600">
              {dict.tools['pdf-to-jpg'].name}
            </Link>
            <Link href={`/${lang}/${lang === 'bg' ? 'pdf-v-word' : 'pdf-to-word'}/`} className="min-h-[24px] py-1 hover:text-indigo-600">
              {dict.tools['pdf-to-word'].name}
            </Link>
            <Link href={`/${lang}/${lang === 'bg' ? 'pdf-v-tekst' : 'pdf-to-text'}/`} className="min-h-[24px] py-1 hover:text-indigo-600">
              {dict.tools['pdf-to-text'].name}
            </Link>
          </nav>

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

        {/* Upload / Processing Workspace */}
        <section className="mt-6 rounded-2xl border-2 border-dashed border-indigo-300 bg-white p-6 text-center shadow-sm sm:p-10">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={(e) => handleFile(e.target.files?.[0])}
            className="hidden"
          />

          {!meta ? (
            <div className="flex flex-col items-center">
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-indigo-600 px-7 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-indigo-700 disabled:opacity-60"
              >
                <FileUp className="h-5 w-5" />
                <span>{isProcessing ? dict.dropzone.processing : dict.dropzone.selectButton}</span>
              </button>
              <p className="mt-3 text-xs font-medium text-slate-600">{dict.dropzone.dragHint}</p>
              {progress && isProcessing && (
                <p aria-live="polite" className="mt-3 text-sm font-bold text-indigo-700">
                  {progress.percentage}% — {progress.statusText}
                </p>
              )}
              {errorMsg && (
                <p role="alert" className="mt-3 text-sm font-bold text-red-700">
                  {errorMsg}
                </p>
              )}
            </div>
          ) : (
            <div aria-live="polite" className="space-y-4">
              <div className="text-sm font-bold text-slate-800">
                {meta.fileName} ({meta.pageCount} {lang === 'bg' ? 'стр.' : 'pages'})
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {tool.id === 'pdf-to-jpg' && (
                  <button
                    type="button"
                    onClick={handleDownloadZip}
                    className="min-h-[44px] rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                  >
                    {toolStrings.cta} (.ZIP)
                  </button>
                )}
                {tool.id === 'pdf-to-word' && (
                  <button
                    type="button"
                    onClick={handleDownloadWord}
                    className="min-h-[44px] rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                  >
                    {toolStrings.cta} (.DOC)
                  </button>
                )}
                {tool.id === 'pdf-to-text' && (
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                  >
                    {copied && <Check className="h-4 w-4" />}
                    <span>{copied ? 'Copied!' : toolStrings.cta}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMeta(null);
                    setPages([]);
                    setFullText('');
                  }}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {dict.dropzone.cancel}
                </button>
              </div>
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
