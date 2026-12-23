import Link from 'next/link';
import type { ToolArticle as Article } from '@/lib/content/toolArticles';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getRelatedTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { guideBySlug } from '@/lib/content/guides';
import { guideHref, relatedGuideSlugs } from '@/lib/content/relatedGuides';
import BreadcrumbNav from '@/components/BreadcrumbNav';

export default function ToolArticle({
  lang,
  tool,
  article,
}: {
  lang: SupportedLang;
  tool: ToolRegistryEntry;
  article: Article;
}) {
  const dict = getDictionary(lang);
  const related = getRelatedTools(tool);
  const home = `/${lang}/`;
  const toolsHref = lang === 'bg' ? '/bg/instrumenti/' : '/en/tools/';
  const toolsLabel = lang === 'bg' ? 'Инструменти' : 'Tools';
  const relatedGuides = relatedGuideSlugs(lang, tool.id)
    .map((slug) => guideBySlug(lang, slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide));
  return (
    <article className="tool-article site-wrap max-w-4xl py-10 text-slate-800">
      <BreadcrumbNav
        items={[
          { href: home, label: dict.nav.home },
          { href: toolsHref, label: toolsLabel },
          { label: dict.tools[tool.id as keyof typeof dict.tools].name },
        ]}
      />
      {article.intro.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-relaxed">{paragraph}</p>
      ))}
      <h2 className="mt-8 text-2xl font-black text-slate-900">{dict.ui.howTo}</h2>
      <ol className="mt-4 grid gap-3">
        {article.steps.map((step, index) => (
          <li key={step.name} className="surface-card flex gap-3 p-4">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-sm font-black text-white">{index + 1}</span>
            <span>
              <span className="font-bold">{step.name}. </span>
              {step.text}
            </span>
          </li>
        ))}
      </ol>
      {article.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-2xl font-black text-slate-900">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed">{paragraph}</p>
          ))}
        </section>
      ))}
      {article.table && (
        <div className="surface-card mt-6 overflow-x-auto p-4">
          <p className="text-sm font-bold">{article.table.caption}</p>
          <table className="mt-2 w-full border-collapse text-left text-sm">
            <thead>
              <tr>
                {article.table.headers.map((header) => (
                  <th key={header} className="border-b border-slate-300 py-2 pr-3">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {article.table.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell) => (
                    <td key={cell} className="border-b border-slate-200 py-2 pr-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h2 className="mt-8 text-2xl font-black text-slate-900">{dict.ui.faq}</h2>
      <dl className="mt-3 space-y-3">
        {article.faq.map((item) => (
          <div key={item.q} className="surface-card p-4">
            <dt className="font-bold">{item.q}</dt>
            <dd className="mt-1 leading-relaxed">{item.a}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-8 text-xl font-black text-slate-900">{dict.ui.related}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {related.map((item) => (
          <li key={item.id}>
            <Link className="inline-flex min-h-10 items-center rounded-full bg-white px-3 text-sm font-bold text-[#1D4ED8] ring-1 ring-slate-300 transition hover:ring-[#2563EB]" href={getToolUrl(lang, item)}>
              {dict.tools[item.id as keyof typeof dict.tools].name}
            </Link>
          </li>
        ))}
      </ul>
      {relatedGuides.length > 0 && (
        <>
          <h2 className="mt-8 text-xl font-black text-slate-900">{dict.ui.relatedGuides}</h2>
          <ul className="mt-3 grid gap-3">
            {relatedGuides.map((guide) => (
              <li key={guide.slug} className="surface-card p-4">
                <Link className="text-sm font-semibold text-[#1D4ED8]" href={guideHref(lang, guide.slug)}>{guide.h1}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
