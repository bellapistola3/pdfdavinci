import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import type { SitePage } from '@/lib/content/sitePages';
import type { SupportedLang } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';

function linkEmails(text: string) {
  const parts = text.split(/(office@pdfdavinci\.com|support@pdfdavinci\.com)/g);
  return parts.map((part, index) =>
    part === 'office@pdfdavinci.com' || part === 'support@pdfdavinci.com' ? (
      <a key={`${part}-${index}`} className="font-bold text-indigo-700" href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    )
  );
}

export default function InfoArticle({ lang, page }: { lang: SupportedLang; page: SitePage }) {
  const dict = getDictionary(lang);
  const showTools = page.h1 === 'All tools' || page.h1 === 'Всички инструменти';
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{page.h1}</h1>
      {page.contactForm && <ContactForm lang={lang} />}
      {page.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 32)} className="mt-4 leading-relaxed text-slate-800">
          {page.contactForm ? linkEmails(paragraph) : paragraph}
        </p>
      ))}
      {showTools && (
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {getReadyTools().map((tool) => (
            <li key={tool.id}>
              <Link className="font-bold text-indigo-700" href={getToolUrl(lang, tool)}>
                {dict.tools[tool.id as keyof typeof dict.tools].name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
