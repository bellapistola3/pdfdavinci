'use client';

import Link from 'next/link';
import { trackSpotlight } from '@/components/ScrollReveal';
import {
  ArrowRight,
  FileImage,
  FileText,
  FileType2,
  Files,
  LockKeyhole,
  Scissors,
  Shrink,
  type LucideIcon,
} from 'lucide-react';
import type { SupportedLang } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';

type SceneId = 'merge' | 'images' | 'word';

const QUICK_START_IDS = ['merge-pdf', 'compress-pdf', 'split-pdf', 'pdf-to-word', 'word-to-pdf', 'unlock-pdf'] as const;

const QUICK_ICONS: Record<(typeof QUICK_START_IDS)[number], LucideIcon> = {
  'merge-pdf': Files,
  'compress-pdf': Shrink,
  'split-pdf': Scissors,
  'pdf-to-word': FileText,
  'word-to-pdf': FileType2,
  'unlock-pdf': LockKeyhole,
};

function TextCard({ icon: Icon, title, line }: { icon: LucideIcon; title: string; line: string }) {
  return (
    <article className="surface-card p-5 transition duration-200 hover:-translate-y-1">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
      </span>
      <h2 className="mt-3 text-base font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{line}</p>
    </article>
  );
}

export function QuickStartPanel({ lang }: { lang: SupportedLang }) {
  const dict = getDictionary(lang);
  const tools = getReadyTools();

  return (
    <aside className="glass-panel p-4 sm:p-5" aria-label={dict.home.quickStartTitle}>
      <p className="text-xs font-bold uppercase tracking-wide text-[#2563EB]">{dict.home.quickStartTitle}</p>
      <ul className="mt-3 divide-y divide-slate-200/70">
        {QUICK_START_IDS.map((id) => {
          const tool = tools.find((entry) => entry.id === id);
          if (!tool) return null;
          const copy = dict.tools[id];
          const Icon = QUICK_ICONS[id];
          return (
            <li key={id}>
              <Link
                href={getToolUrl(lang, tool)}
                prefetch={false}
                className="spotlight group flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-[#EFF6FF]"
                onMouseMove={trackSpotlight}
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">{copy.name}</span>
                  <span className="block truncate text-xs text-slate-600">{copy.shortDesc}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#2563EB]" strokeWidth={1.75} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

const SCENE_ICONS: Record<SceneId, LucideIcon> = {
  merge: Files,
  images: FileImage,
  word: FileText,
};

export function ShowcaseBands({
  labels,
}: {
  labels: Record<SceneId, { title: string; line: string }>;
}) {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-3">
      {(Object.keys(SCENE_ICONS) as SceneId[]).map((id) => (
        <TextCard key={id} icon={SCENE_ICONS[id]} title={labels[id].title} line={labels[id].line} />
      ))}
    </div>
  );
}
