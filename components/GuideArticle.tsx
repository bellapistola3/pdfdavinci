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
  return (
    <article className="site-prose">
      <BreadcrumbNav items={[{ href: home, label: homeLabel }, { href: hub, label: hubLabel }, { label: guide.h1 }]} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{guide.h1}</h1>
      {guide.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-slate-800">{paragraph}</p>
      ))}
      {guide.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-2xl font-black text-slate-900">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed text-slate-800">{paragraph}</p>
          ))}
        </section>
      ))}
      {guide.toolsMentioned.length > 0 && (
        <aside className="surface-card mt-8 p-5">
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
      {guide.faq.length > 0 && (
        <>
          <h2 className="mt-8 text-2xl font-black text-slate-900">
            {guide.lang === 'bg' ? 'Чести въпроси' : 'Common questions'}
          </h2>
          <dl className="mt-3 space-y-3">
            {guide.faq.map((item) => (
              <div key={item.q} className="surface-card p-4">
                <dt className="font-bold">{item.q}</dt>
                <dd className="mt-1 leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <p className="mt-6">
        <Link className="font-bold text-[#1D4ED8]" href={guide.relatedHref}>{guide.relatedLabel}</Link>
      </p>
      <h2 className="mt-8 text-xl font-black">{guide.lang === 'bg' ? 'Още ръководства' : 'More guides'}</h2>
      <ul className="mt-3 grid gap-3">
        {others.map((item) => (
          <li key={item.slug} className="surface-card p-4">
            <Link className="text-sm font-semibold text-[#1D4ED8]" href={guide.lang === 'bg' ? `/bg/ruchovodstva/${item.slug}/` : `/en/guides/${item.slug}/`}>{item.h1}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
