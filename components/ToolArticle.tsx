import Link from 'next/link';
import type { ToolArticle as Article } from '@/lib/content/toolArticles';
import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getRelatedTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';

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
  return (
    <article className="tool-article mx-auto max-w-3xl px-4 py-10 text-slate-800 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-600">
        <Link href={home} className="font-semibold text-indigo-700">{dict.nav.home}</Link>
        <span aria-hidden> / </span>
        <span>{dict.tools[tool.id as keyof typeof dict.tools].name}</span>
      </nav>
      {article.intro.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-relaxed">{paragraph}</p>
      ))}
      <h2 className="mt-8 text-2xl font-black text-slate-900">{dict.ui.howTo}</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5">
        {article.steps.map((step) => (
          <li key={step.name}>
            <span className="font-bold">{step.name}. </span>
            {step.text}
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
        <div className="mt-6 overflow-x-auto">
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
      <dl className="mt-3 space-y-4">
        {article.faq.map((item) => (
          <div key={item.q}>
            <dt className="font-bold">{item.q}</dt>
            <dd className="mt-1 leading-relaxed">{item.a}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-8 text-xl font-black text-slate-900">{dict.ui.related}</h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {related.map((item) => (
          <li key={item.id}>
            <Link className="inline-flex min-h-9 items-center rounded-full bg-white px-3 text-sm font-bold text-indigo-700 ring-1 ring-slate-300" href={getToolUrl(lang, item)}>
              {dict.tools[item.id as keyof typeof dict.tools].name}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
