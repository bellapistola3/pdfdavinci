import Link from 'next/link';
import type { Guide } from '@/lib/content/guides';
import { guidesFor } from '@/lib/content/guides';
import BreadcrumbNav from '@/components/BreadcrumbNav';

export default function GuideArticle({ guide }: { guide: Guide }) {
  const others = guidesFor(guide.lang).filter((item) => item.slug !== guide.slug);
  const home = guide.lang === 'bg' ? '/bg/' : '/en/';
  const hub = guide.lang === 'bg' ? '/bg/ruchovodstva/' : '/en/guides/';
  const homeLabel = guide.lang === 'bg' ? 'Начало' : 'Home';
  const hubLabel = guide.lang === 'bg' ? 'Ръководства' : 'Guides';
  const tocLabel = guide.lang === 'bg' ? 'Съдържание' : 'Contents';
  const introLabel = guide.lang === 'bg' ? 'Въведение' : 'Introduction';
  return (
    <article className="site-prose">
      <BreadcrumbNav items={[{ href: home, label: homeLabel }, { href: hub, label: hubLabel }, { label: guide.h1 }]} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{guide.h1}</h1>
      <nav aria-label={tocLabel} className="topic-card mt-6">
        <h2 className="text-lg font-black text-slate-900">{tocLabel}</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
          <li><a className="font-semibold text-[#1D4ED8]" href="#introduction">{introLabel}</a></li>
          {guide.sections.map((section, index) => (
            <li key={section.heading}>
              <a className="font-semibold text-[#1D4ED8]" href={`#topic-${index + 1}`}>{section.heading}</a>
            </li>
          ))}
        </ol>
      </nav>
      <section id="introduction" className="topic-card mt-6">
        <h2 className="text-2xl font-black text-slate-900">{introLabel}</h2>
        {guide.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-slate-800">{paragraph}</p>
        ))}
      </section>
      {guide.sections.map((section, index) => (
        <section key={section.heading} id={`topic-${index + 1}`} className="topic-card mt-6">
          <h2 className="text-2xl font-black text-slate-900">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed text-slate-800">{paragraph}</p>
          ))}
        </section>
      ))}
      {guide.toolsMentioned.length > 0 && (
        <aside className="topic-card mt-6">
          <h2 className="text-xl font-black text-slate-900">
            {guide.lang === 'bg' ? 'Инструменти в това ръководство' : 'Tools mentioned in this guide'}
          </h2>
          <ul className="mt-3 grid gap-2">
            {guide.toolsMentioned.map((tool) => (
              <li key={tool.href}>
                <Link className="font-semibold text-[#1D4ED8]" href={tool.href}>{tool.label}</Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <p className="mt-6">
        <Link className="font-bold text-[#1D4ED8]" href={guide.relatedHref}>{guide.relatedLabel}</Link>
      </p>
      <section className="content-block mt-6">
        <h2 className="text-xl font-black">{guide.lang === 'bg' ? 'Още ръководства' : 'More guides'}</h2>
        <ul className="mt-3 grid gap-3">
          {others.map((item) => (
            <li key={item.slug} className="topic-card">
              <Link className="text-sm font-semibold text-[#1D4ED8]" href={guide.lang === 'bg' ? `/bg/ruchovodstva/${item.slug}/` : `/en/guides/${item.slug}/`}>{item.h1}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
