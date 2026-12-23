import Link from 'next/link';
import type { Guide } from '@/lib/content/guides';
import { guidesFor } from '@/lib/content/guides';

export default function GuideArticle({ guide }: { guide: Guide }) {
  const others = guidesFor(guide.lang).filter((item) => item.slug !== guide.slug);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    inLanguage: guide.lang === 'bg' ? 'bg-BG' : 'en',
    author: { '@type': 'Organization', name: 'PDFDaVinci Team' },
  };
  return (
    <article className="site-prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{guide.h1}</h1>
      {guide.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-slate-800">{paragraph}</p>
      ))}
      <p className="mt-6">
        <Link className="font-bold text-[#C84724]" href={guide.relatedHref}>{guide.relatedLabel}</Link>
      </p>
      <h2 className="mt-8 text-xl font-black">{guide.lang === 'bg' ? 'Още ръководства' : 'More guides'}</h2>
      <ul className="mt-3 grid gap-3">
        {others.map((item) => (
          <li key={item.slug} className="surface-card p-4">
            <Link className="text-sm font-semibold text-[#C84724]" href={guide.lang === 'bg' ? `/bg/ruchovodstva/${item.slug}/` : `/en/guides/${item.slug}/`}>{item.h1}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
