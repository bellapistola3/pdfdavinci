'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FileUp } from 'lucide-react';
import type { SupportedLang } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { setPendingFiles } from '@/lib/session/pendingFiles';

type Kind = 'pdf' | 'docx' | 'image' | 'unknown';

const PDF_TOOLS = ['compress-pdf', 'merge-pdf', 'split-pdf', 'pdf-to-word', 'pdf-to-jpg', 'unlock-pdf'];

export default function HeroDropzone({ lang }: { lang: SupportedLang }) {
  const dict = getDictionary(lang);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [kind, setKind] = useState<Kind>('unknown');
  const [error, setError] = useState<string | null>(null);

  const tools = getReadyTools();
  const toolsHref = lang === 'bg' ? '/bg/instrumenti/' : '/en/tools/';

  const classify = async (list: File[]) => {
    const { detectFileMagicBytes } = await import('@/lib/engines/validators');
    const kinds: Kind[] = [];
    for (const file of list) {
      const detected = detectFileMagicBytes(await file.slice(0, 1024).arrayBuffer());
      if (detected === 'pdf') kinds.push('pdf');
      else if (detected === 'jpeg' || detected === 'png') kinds.push('image');
      else if (detected === 'zip' && file.name.toLowerCase().endsWith('.docx')) kinds.push('docx');
      else kinds.push('unknown');
    }
    if (kinds.some((item) => item === 'unknown') || new Set(kinds).size !== 1) return 'unknown' as const;
    return kinds[0];
  };

  const acceptFiles = async (list: FileList | File[] | null) => {
    const next = Array.from(list || []);
    if (!next.length) return;
    const detected = await classify(next);
    if (detected === 'unknown') {
      setError(dict.dropzone.invalidType);
      setFiles([]);
      setKind('unknown');
      return;
    }
    setError(null);
    setFiles(next);
    setKind(detected);
    setPendingFiles(next);
  };

  const openTool = (toolId: string) => {
    const tool = tools.find((entry) => entry.id === toolId);
    if (!tool || !files.length) return;
    setPendingFiles(files);
    router.push(getToolUrl(lang, tool));
  };

  const suggested =
    kind === 'pdf' ? PDF_TOOLS : kind === 'docx' ? ['word-to-pdf'] : kind === 'image' ? ['jpg-to-pdf'] : [];

  return (
    <div className="mt-5">
      <div
        role="button"
        tabIndex={0}
        data-testid="hero-dropzone"
        aria-label={dict.home.heroDropCta}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void acceptFiles(event.dataTransfer.files);
        }}
        className={`hero-dropzone ${dragging ? 'is-active' : ''}`}
      >
        <input
          ref={inputRef}
          data-testid="hero-file"
          type="file"
          multiple
          accept="application/pdf,.pdf,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg,image/png,.jpg,.jpeg,.png"
          className="sr-only"
          onChange={(event) => {
            void acceptFiles(event.target.files);
            event.target.value = '';
          }}
        />
        <FileUp className="mx-auto h-7 w-7 text-cyan-200" strokeWidth={1.75} aria-hidden />
        <p className="mt-3 text-sm font-semibold text-white sm:text-base">{dict.home.heroDropCta}</p>
      </div>

      {error && <p className="mt-3 text-sm font-semibold text-red-200">{error}</p>}

      {files.length > 0 && (
        <div className="mt-3">
          <ul className="flex flex-wrap gap-2">
            {files.map((file) => (
              <li key={`${file.name}-${file.size}`} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                {file.name}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggested.map((id) => {
              const tool = tools.find((entry) => entry.id === id);
              if (!tool) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => openTool(id)}
                  className="rounded-full border border-[#BFDBFE]/70 bg-[#2563EB] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                >
                  {dict.tools[id as keyof typeof dict.tools].name}
                </button>
              );
            })}
            <Link href={toolsHref} className="rounded-full border border-white/30 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/10">
              {dict.nav.allTools}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
