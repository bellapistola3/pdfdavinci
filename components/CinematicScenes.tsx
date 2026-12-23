'use client';

import React, { useState } from 'react';
import { FileImage, Files, FileText, Shrink, type LucideIcon } from 'lucide-react';

type SceneId = 'merge' | 'images' | 'word';
type HeroMode = 'merge' | 'compress' | 'convert';

const iconClass = 'h-6 w-6 text-slate-800';

function TextCard({ icon: Icon, title, line }: { icon: LucideIcon; title: string; line: string }) {
  return (
    <article className="surface-card p-5 transition duration-200 hover:-translate-y-1">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
        <Icon className={iconClass} strokeWidth={1.75} aria-hidden />
      </span>
      <h2 className="mt-3 text-base font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{line}</p>
    </article>
  );
}

export function HeroCanvas({
  title,
  line,
  modes,
}: {
  title: string;
  line: string;
  modes: { id: HeroMode; label: string }[];
}) {
  const [mode, setMode] = useState<HeroMode>('merge');
  const active = modes.find((item) => item.id === mode);

  return (
    <div className="relative">
      <div className="mb-3 flex flex-wrap gap-2">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              mode === item.id ? 'bg-[#E05A36] text-white shadow-sm' : 'bg-white text-slate-800 ring-1 ring-slate-300 hover:ring-[#E05A36]/50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="surface-card relative overflow-hidden p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-[#C84724]">{active?.label || title}</p>
        <p className="mt-1 text-sm text-slate-600">{line}</p>
        <div className="relative mt-4 h-40">
          <div
            className={`absolute left-2 top-4 h-28 w-20 rounded-lg border border-slate-200 bg-white shadow-md transition duration-500 ${
              mode === 'merge' ? 'translate-x-8 rotate-0' : mode === 'compress' ? 'translate-x-10 scale-90' : 'translate-x-2 -rotate-6'
            }`}
          >
            <div className="h-3 rounded-t-lg bg-[#1E1B4B]" />
            <div className="space-y-1.5 p-2">
              <div className="h-1.5 rounded bg-slate-200" />
              <div className="h-1.5 w-4/5 rounded bg-slate-200" />
              <div className="h-1.5 w-3/5 rounded bg-slate-200" />
            </div>
          </div>
          <div
            className={`absolute left-16 top-2 h-28 w-20 rounded-lg border border-slate-200 bg-white shadow-md transition duration-500 ${
              mode === 'merge' ? 'translate-x-6' : mode === 'compress' ? 'translate-x-8 scale-90 opacity-80' : 'translate-x-10 rotate-3'
            }`}
          >
            <div className="h-3 rounded-t-lg bg-[#E05A36]" />
            <div className="space-y-1.5 p-2">
              <div className="h-1.5 rounded bg-slate-200" />
              <div className="h-1.5 w-5/6 rounded bg-slate-200" />
              <div className="h-1.5 w-2/3 rounded bg-slate-200" />
            </div>
          </div>
          <div
            className={`absolute right-3 top-6 flex h-28 w-24 items-center justify-center rounded-xl border border-slate-200 bg-[#F8F9FB] shadow-inner transition duration-500 ${
              mode === 'convert' ? 'scale-105 border-[#E05A36]' : 'scale-100'
            }`}
          >
            {mode === 'merge' && <Files className="h-8 w-8 text-[#1E1B4B]" strokeWidth={1.75} aria-hidden />}
            {mode === 'compress' && <Shrink className="h-8 w-8 text-[#1E1B4B]" strokeWidth={1.75} aria-hidden />}
            {mode === 'convert' && <FileText className="h-8 w-8 text-[#1E1B4B]" strokeWidth={1.75} aria-hidden />}
          </div>
        </div>
      </div>
    </div>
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
