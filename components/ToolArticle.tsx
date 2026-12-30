import Link from 'next/link';
import type { ToolArticle as Article } from '@/lib/content/toolArticles';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getRelatedTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { guideBySlug } from '@/lib/content/guides';
import { guideHref, relatedGuideSlugs } from '@/lib/content/relatedGuides';
import { faqPath } from '@/lib/content/siteFaq';
import BreadcrumbNav from '@/components/BreadcrumbNav';
import FaqAccordion from '@/components/FaqAccordion';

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
  const guideLabel = lang === 'bg' ? 'Ръководство' : 'Guide';
  const faqLabel = lang === 'bg' ? 'Често задавани въпроси' : 'FAQ';
  const tocLabel = lang === 'bg' ? 'Съдържание' : 'Contents';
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
      <nav aria-label={lang === 'bg' ? 'Към разделите' : 'Jump to sections'} className="mt-4 flex flex-wrap gap-2">
        <a className="inline-flex min-h-9 items-center rounded-full border border-slate-300 bg-white px-3 text-sm font-bold text-[#1D4ED8]" href="#guide">{guideLabel}</a>
        <a className="inline-flex min-h-9 items-center rounded-full border border-slate-300 bg-white px-3 text-sm font-bold text-[#1D4ED8]" href="#faq">{faqLabel}</a>
      </nav>

      <section id="guide" className="content-block mt-6">
        <h2 className="text-2xl font-black text-slate-900">{guideLabel}</h2>
        {article.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-relaxed">{paragraph}</p>
        ))}
        <h3 className="mt-6 text-xl font-black text-slate-900">{dict.ui.howTo}</h3>
        <ol className="mt-4 grid gap-3">
          {article.steps.map((step, index) => (
            <li key={step.name} className="topic-card flex gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-sm font-black text-white">{index + 1}</span>
              <span>
                <span className="font-bold">{step.name}. </span>
                {step.text}
              </span>
            </li>
          ))}
        </ol>
        <nav aria-label={tocLabel} className="topic-card mt-6">
          <h3 className="text-lg font-black text-slate-900">{tocLabel}</h3>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
            {article.sections.map((section, index) => (
              <li key={section.heading}>
                <a className="font-semibold text-[#1D4ED8]" href={`#topic-${index + 1}`}>{section.heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        {article.sections.map((section, index) => (
          <section key={section.heading} id={`topic-${index + 1}`} className="topic-card mt-4">
            <h3 className="text-xl font-black text-slate-900">{section.heading}</h3>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed">{paragraph}</p>
            ))}
          </section>
        ))}
        {article.table && (
          <div className="topic-card mt-4">
            <p className="text-sm font-bold">{article.table.caption}</p>
            <table className="stack-table mt-2 w-full border-collapse text-left text-sm">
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
                    {row.map((cell, cellIndex) => (
                      <td key={`${cellIndex}-${cell}`} className="border-b border-slate-200 py-2 pr-3" data-label={article.table?.headers[cellIndex] || ''}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {relatedGuides.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xl font-black text-slate-900">{dict.ui.relatedGuides}</h3>
            <ul className="mt-3 grid gap-3">
              {relatedGuides.map((guide) => (
                <li key={guide.slug} className="topic-card">
                  <Link className="text-sm font-semibold text-[#1D4ED8]" href={guideHref(lang, guide.slug)}>{guide.h1}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section id="faq" className="content-block content-block-faq mt-8">
        <h2 className="text-2xl font-black text-slate-900">{faqLabel}</h2>
        <FaqAccordion items={article.faq} />
        <p className="mt-4">
          <Link className="font-bold text-[#1D4ED8]" href={faqPath(lang)}>
            {lang === 'bg' ? 'Всички често задавани въпроси' : 'All frequently asked questions'}
          </Link>
        </p>
      </section>

      <section className="content-block mt-8">
        <h2 className="text-xl font-black text-slate-900">{dict.ui.related}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {related.map((item) => (
            <li key={item.id}>
              <Link className="inline-flex min-h-10 items-center rounded-full bg-white px-3 text-sm font-bold text-[#1D4ED8] ring-1 ring-slate-300 transition hover:ring-[#2563EB]" href={getToolUrl(lang, item)}>
                {dict.tools[item.id as keyof typeof dict.tools].name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
