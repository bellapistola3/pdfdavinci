import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import BreadcrumbNav from '@/components/BreadcrumbNav';
import type { SitePage } from '@/lib/content/sitePages';
import type { SupportedLang } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';

function linkEmails(text: string) {
  const parts = text.split(/(office@pdfdavinci\.com|support@pdfdavinci\.com)/g);
  return parts.map((part, index) =>
    part === 'office@pdfdavinci.com' || part === 'support@pdfdavinci.com' ? (
      <a key={`${part}-${index}`} className="font-bold text-[#1D4ED8]" href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    )
  );
}

export default function InfoArticle({ lang, page, slug }: { lang: SupportedLang; page: SitePage; slug: string }) {
  const dict = getDictionary(lang);
  const showTools = slug === 'tools' || slug === 'instrumenti';
  const showContactBadge = slug === 'contact' || slug === 'kontakti';
  return (
    <article className={showTools ? 'site-wrap py-10' : 'site-prose'}>
      <BreadcrumbNav items={[{ href: `/${lang}/`, label: dict.nav.home }, { label: page.h1 }]} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{page.h1}</h1>
      {showContactBadge && (
        <div className="mt-4 inline-flex max-w-full items-center gap-3 rounded-2xl border border-[#CBD5E1] bg-white px-3 py-2 shadow-sm">
          <img
            src="/dimoff-solution-logo.png"
            alt="DimoFF Solution"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-full object-contain"
          />
          <span className="min-w-0 text-sm font-bold text-slate-900">DimoFF Solution</span>
        </div>
      )}
      {page.contactForm && <ContactForm lang={lang} />}
      {page.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 32)} className="mt-4 max-w-3xl leading-relaxed text-slate-800">
          {page.contactForm ? linkEmails(paragraph) : paragraph}
        </p>
      ))}
      {showTools && (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {getReadyTools().map((tool) => (
            <li key={tool.id}>
              <Link className="tool-card font-bold text-slate-900" href={getToolUrl(lang, tool)}>
                {dict.tools[tool.id as keyof typeof dict.tools].name}
                <span className="mt-1 text-sm font-medium text-slate-600">{dict.tools[tool.id as keyof typeof dict.tools].shortDesc}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
