'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FileImage,
  FileText,
  Files,
  LockKeyhole,
  Scissors,
  Shrink,
  RotateCw,
  ImagePlus,
  ListOrdered,
  Stamp,
  PenLine,
  Crop,
  Layers,
  Eraser,
  Contrast,
  Trash2,
  type LucideIcon,
} from 'lucide-react';
import type { SupportedLang, ToolCategory } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { fileSession } from '@/lib/session/fileSession';
import { HeroCanvas, ShowcaseBands } from '@/components/CinematicScenes';

const ICONS: Record<string, LucideIcon> = {
  'merge-pdf': Files,
  'split-pdf': Scissors,
  'organize-pdf': Layers,
  'delete-pdf-pages': Trash2,
  'extract-pdf-pages': Files,
  'rotate-pdf': RotateCw,
  'compress-pdf': Shrink,
  'pdf-to-jpg': FileImage,
  'pdf-to-png': FileImage,
  'pdf-to-word': FileText,
  'pdf-to-text': FileText,
  'jpg-to-pdf': ImagePlus,
  'add-page-numbers': ListOrdered,
  'add-watermark': Stamp,
  'sign-pdf': PenLine,
  'crop-pdf': Crop,
  'flatten-pdf': Layers,
  'remove-metadata': Eraser,
  'grayscale-pdf': Contrast,
  'unlock-pdf': LockKeyhole,
};

export default function HomeExperience({ lang }: { lang: SupportedLang }) {
  const dict = getDictionary(lang);
  const tools = getReadyTools();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ToolCategory | 'all'>('all');
  const [expanded, setExpanded] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q') || '';
    setQuery(q);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      if (category !== 'all' && tool.category !== category) return false;
      if (!q) return true;
      const copy = dict.tools[tool.id as keyof typeof dict.tools];
      const blob = [copy.name, copy.shortDesc, copy.h1, ...tool.synonyms[lang]].join(' ').toLowerCase();
      return blob.includes(q);
    });
  }, [category, dict.tools, lang, query, tools]);

  const visible = expanded ? filtered : filtered.slice(0, 8);
  const categories: Array<ToolCategory | 'all'> = (['all', 'organize', 'optimize', 'convert_to_pdf', 'convert_from_pdf', 'edit', 'security'] as const).filter(
    (id) => id === 'all' || tools.some((tool) => tool.category === id)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
      <div className="grid items-center gap-4 pt-4 md:grid-cols-[1.2fr_0.8fr] md:pt-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">{dict.home.trustStrip}</p>
          <h1 className="mt-2 max-w-xl text-[1.65rem] font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {dict.home.h1}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate-700">{dict.home.subtitle}</p>
          <label className="mt-4 block text-sm font-semibold text-slate-800">
            <span className="sr-only">{dict.home.searchLabel}</span>
            <input
              data-testid="tool-search"
              role="combobox"
              aria-expanded="false"
              aria-controls="tool-grid"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setExpanded(true);
              }}
              placeholder={dict.home.searchPlaceholder}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 shadow-sm"
            />
          </label>
        </div>
        <div className="relative hidden min-h-[180px] overflow-hidden rounded-2xl md:block" aria-hidden>
          <HeroCanvas />
        </div>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label={dict.nav.allTools}>
        {categories.map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={category === id}
            onClick={() => {
              setCategory(id);
              setExpanded(false);
            }}
            className={`min-h-9 shrink-0 rounded-full px-3 text-xs font-bold ${category === id ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800 ring-1 ring-slate-300'}`}
          >
            {dict.categories[id]}
          </button>
        ))}
      </div>

      <ul id="tool-grid" data-testid="tool-grid" className="mt-3 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {visible.map((tool) => {
          const copy = dict.tools[tool.id as keyof typeof dict.tools];
          const Icon = ICONS[tool.id] || Files;
          return (
            <li key={tool.id}>
              <Link data-testid="tool-card" href={getToolUrl(lang, tool)} prefetch={false} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ background: tool.accentHex }}>
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="mt-2 text-sm font-bold text-slate-900">{copy.name}</span>
                <span className="mt-1 line-clamp-2 text-xs text-slate-600">{copy.shortDesc}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      {filtered.length === 0 && <p className="mt-4 text-sm text-slate-700">{dict.home.noResults}</p>}
      {filtered.length > 8 && (
        <button type="button" className="mt-3 min-h-9 text-sm font-bold text-indigo-700" onClick={() => setExpanded((value) => !value)}>
          {expanded ? dict.home.showLess : dict.home.showAll}
        </button>
      )}

      <section className="mt-8 rounded-2xl border border-dashed border-indigo-300 bg-white p-4">
        <h2 className="text-lg font-black text-slate-900">{dict.home.suggestTitle}</h2>
        <p className="mt-1 text-sm text-slate-700">{dict.home.suggestBody}</p>
        <input
          data-testid="home-file"
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          id="home-file"
          onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            const { detectFileMagicBytes } = await import('@/lib/engines/validators');
            const kind = detectFileMagicBytes(await file.slice(0, 1024).arrayBuffer());
            if (kind !== 'pdf') {
              setSuggestion(dict.dropzone.invalidType);
              return;
            }
            fileSession.setLastResult(file, file.name);
            setSuggestion(file.name);
            }}
          />
        <label htmlFor="home-file" className="mt-3 inline-flex min-h-12 cursor-pointer items-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white">
          {dict.dropzone.selectButton}
        </label>
        {suggestion && suggestion !== dict.dropzone.invalidType && (
          <p className="mt-3 text-sm text-slate-700">
            {suggestion}.{' '}
            <Link className="font-bold text-indigo-700" href={getToolUrl(lang, tools.find((tool) => tool.id === 'compress-pdf') || tools[0])}>{dict.tools['compress-pdf'].name}</Link>
          </p>
        )}
        {suggestion === dict.dropzone.invalidType && <p className="mt-3 text-sm font-semibold text-red-700">{suggestion}</p>}
      </section>

      <ShowcaseBands
        labels={{
          merge: dict.home.sceneMerge,
          images: dict.home.sceneImages,
          word: dict.home.sceneWord,
        }}
      />

      <section className="mt-8">
        <h2 className="text-xl font-black">{dict.home.howItWorksTitle}</h2>
        <ol className="mt-3 grid gap-3 md:grid-cols-3">
          {[
            [dict.home.step1Title, dict.home.step1Desc],
            [dict.home.step2Title, dict.home.step2Desc],
            [dict.home.step3Title, dict.home.step3Desc],
          ].map(([title, body]) => (
            <li key={title} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm text-slate-700">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 max-w-3xl">
        <h2 className="text-xl font-black">{dict.home.privateTitle}</h2>
        <p className="mt-2 text-sm text-slate-700">{dict.home.privateBody}</p>
        <h3 className="mt-4 font-bold">{dict.home.checkTitle}</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-700">
          <li>{lang === 'bg' ? 'Отвори инструментите за разработчици и раздела Network.' : 'Open the developer tools and the Network tab.'}</li>
          <li>{lang === 'bg' ? 'Избери PDF и пусни инструмента.' : 'Select a PDF and run a tool.'}</li>
          <li>{lang === 'bg' ? 'Файлът не трябва да се появи като заявка към друг сайт.' : 'The file should not appear as a request to another site.'}</li>
        </ol>
        <p className="mt-2 text-sm">
          <Link className="font-bold text-indigo-700" href={lang === 'bg' ? '/bg/proverka/' : '/en/verify/'}>
            {dict.home.checkTitle}
          </Link>
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black">{dict.home.compareTitle}</h2>
        <p className="mt-1 text-xs text-slate-600">{dict.home.compareNote}</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="py-2 pr-3">{lang === 'bg' ? 'Въпрос' : 'Question'}</th>
                <th className="py-2 pr-3">PDFDaVinci</th>
                <th className="py-2">{lang === 'bg' ? 'Типичен сървърен конвертор' : 'Typical server converter'}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">{lang === 'bg' ? 'Къде се чете файлът' : 'Where the file is read'}</td>
                <td className="py-2 pr-3">{lang === 'bg' ? 'В браузъра на това устройство' : 'In the browser on this device'}</td>
                <td className="py-2">{lang === 'bg' ? 'На чужд сървър' : 'On someone else’s server'}</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2 pr-3">{lang === 'bg' ? 'Профил' : 'Account'}</td>
                <td className="py-2 pr-3">{lang === 'bg' ? 'Не се иска' : 'Not required'}</td>
                <td className="py-2">{lang === 'bg' ? 'Често се иска' : 'Often required'}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">{lang === 'bg' ? 'Цена на сайта' : 'Price on this site'}</td>
                <td className="py-2 pr-3">{lang === 'bg' ? '0 евро' : '0 EUR'}</td>
                <td className="py-2">{lang === 'bg' ? 'Различно' : 'Varies'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black">{dict.home.guidesTitle}</h2>
        <ul className="mt-2 space-y-1 text-sm font-semibold text-indigo-700">
          <li><Link href={lang === 'bg' ? '/bg/ruchovodstva/bezopasno-li-e/' : '/en/guides/is-it-safe/'}>{lang === 'bg' ? 'Безопасно ли е да ползваш онлайн PDF инструмент' : 'Is it safe to use an online PDF tool?'}</Link></li>
          <li><Link href={lang === 'bg' ? '/bg/ruchovodstva/koi-dpi/' : '/en/guides/which-dpi/'}>{lang === 'bg' ? 'Коя резолюция за PDF в снимка' : 'Which resolution for PDF images'}</Link></li>
          <li><Link href={lang === 'bg' ? '/bg/ruchovodstva/pdf-v-word/' : '/en/guides/pdf-to-word/'}>{lang === 'bg' ? 'Какво да очакваш от PDF в Word' : 'What to expect from PDF to Word'}</Link></li>
        </ul>
      </section>

      <section className="mt-8 max-w-3xl">
        <h2 className="text-xl font-black">{dict.home.faqTitle}</h2>
        <dl className="mt-3 space-y-3 text-sm">
          {(lang === 'bg' ? BG_FAQ : EN_FAQ).map((item) => (
            <div key={item.q}>
              <dt className="font-bold">{item.q}</dt>
              <dd className="mt-1 text-slate-700">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

const EN_FAQ = [
  { q: 'Do you receive my PDF?', a: 'No. The file is read in your browser. You can confirm that in the Network tab while a tool runs.' },
  { q: 'Is an account required?', a: 'No. There is nothing to sign in to.' },
  { q: 'What does it cost?', a: 'The tools are free. Advertising may appear after you allow it, below the download button and in guides.' },
  { q: 'Will every PDF become an editable Word file?', a: 'Only when the PDF already has a text layer. Scanned pages are not recognized here.' },
  { q: 'Can I unlock a PDF if I forgot the password?', a: 'No. The unlock tool only continues when you already know the password, or when the file opens without one.' },
  { q: 'What if the file is very large?', a: 'Work happens on your device. Above about 200 MB we warn you, because the tab can run out of memory.' },
];

const BG_FAQ = [
  { q: 'Получавате ли PDF файла ми?', a: 'Не. Файлът се чете в браузъра ти. Можеш да го видиш в раздела Network, докато инструментът работи.' },
  { q: 'Трябва ли профил?', a: 'Не. Няма вход.' },
  { q: 'Колко струва?', a: 'Инструментите са безплатни. Реклама може да се появи след съгласие, под бутона за изтегляне и в ръководствата.' },
  { q: 'Всеки PDF ли става на Word за редакция?', a: 'Само ако в PDF вече има текстов слой. Сканирани страници не се разпознават тук.' },
  { q: 'Мога ли да отключа PDF, ако съм забравил паролата?', a: 'Не. Инструментът продължава само ако вече знаеш паролата или файлът се отваря без такава.' },
  { q: 'Какво става с много голям файл?', a: 'Работата е на твоето устройство. Над около 200 MB предупреждаваме, защото разделът може да остане без памет.' },
];
