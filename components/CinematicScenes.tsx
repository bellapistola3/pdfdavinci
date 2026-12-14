import React from 'react';
import { FileImage, Files, FileText, type LucideIcon } from 'lucide-react';

type SceneId = 'merge' | 'images' | 'word';

const iconClass = 'h-6 w-6 text-slate-800';

function TextCard({ icon: Icon, title, line }: { icon: LucideIcon; title: string; line: string }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4">
      <Icon className={iconClass} strokeWidth={1.75} aria-hidden />
      <h2 className="mt-2 text-sm font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{line}</p>
    </article>
  );
}

export function HeroCanvas({ title, line }: { title: string; line: string }) {
  return (
    <div className="hidden md:block">
      <TextCard icon={Files} title={title} line={line} />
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
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {(Object.keys(SCENE_ICONS) as SceneId[]).map((id) => (
        <TextCard key={id} icon={SCENE_ICONS[id]} title={labels[id].title} line={labels[id].line} />
      ))}
    </div>
  );
}
