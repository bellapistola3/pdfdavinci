import Link from 'next/link';
import BreadcrumbNav from '@/components/BreadcrumbNav';
import { guidesFor, type Guide } from '@/lib/content/guides';
import type { SupportedLang } from '@/lib/tools/registry';

const CATEGORIES = [
  { id: 'privacy', en: 'Privacy and safety', bg: 'Поверителност и безопасност', slugs: ['is-it-safe', 'bezopasno-li-e'] },
  { id: 'images', en: 'Images and resolution', bg: 'Снимки и резолюция', slugs: ['which-dpi', 'koi-dpi'] },
  { id: 'conversion', en: 'Conversion', bg: 'Конвертиране', slugs: ['pdf-to-word', 'pdf-v-word', 'pdf-to-text', 'pdf-v-tekst', 'word-to-pdf-on-your-computer', 'word-v-pdf-na-kompiutara'] },
] as const;

function hrefFor(lang: SupportedLang, guide: Guide) {
  return lang === 'bg' ? `/bg/ruchovodstva/${guide.slug}/` : `/en/guides/${guide.slug}/`;
}

export default function GuidesHub({ lang, intro }: { lang: SupportedLang; intro: string }) {
  const guides = guidesFor(lang);
  const home = lang === 'bg' ? '/bg/' : '/en/';
  const title = lang === 'bg' ? 'Ръководства' : 'Guides';
  return (
    <>
      <BreadcrumbNav items={[{ href: home, label: lang === 'bg' ? 'Начало' : 'Home' }, { label: title }]} />
      <h1 className="text-3xl font-black">{title}</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-800">{intro}</p>
      {CATEGORIES.map((category) => {
        const items = guides.filter((guide) => (category.slugs as readonly string[]).includes(guide.slug));
        if (items.length === 0) return null;
        return (
          <section key={category.id} className="mt-8">
            <h2 className="text-xl font-black text-slate-900">{lang === 'bg' ? category.bg : category.en}</h2>
            <ul className={`mt-4 grid gap-4 ${items.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
              {items.map((guide) => (
                <li key={guide.slug} className={`surface-card p-5 ${items.length === 1 ? 'md:flex md:items-center md:justify-between md:gap-8' : 'flex flex-col'}`}>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-slate-900">{guide.h1}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{guide.metaDescription}</p>
                  </div>
                  <Link className={`mt-4 inline-flex min-h-10 shrink-0 items-center text-sm font-bold text-[#1D4ED8] ${items.length === 1 ? 'md:mt-0' : ''}`} href={hrefFor(lang, guide)}>
                    {lang === 'bg' ? 'Прочети' : 'Read'}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
