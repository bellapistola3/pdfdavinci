import Link from 'next/link';
import BreadcrumbNav from '@/components/BreadcrumbNav';
import { getAboutPage } from '@/lib/content/aboutPages';
import { getDictionary } from '@/lib/i18n';
import type { SupportedLang } from '@/lib/tools/registry';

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

export default function AboutArticle({ lang }: { lang: SupportedLang }) {
  const dict = getDictionary(lang);
  const page = getAboutPage(lang);

  return (
    <article className="site-wrap max-w-4xl py-10">
      <BreadcrumbNav items={[{ href: `/${lang}/`, label: dict.nav.home }, { label: page.h1 }]} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{page.h1}</h1>

      <section className="surface-card mt-6 flex flex-col items-start gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
        <img
          src="/dimoff-solution-logo.png"
          alt="DimoFF Solution — est. 2025"
          width={120}
          height={120}
          className="h-28 w-28 shrink-0 rounded-full object-contain shadow-sm"
        />
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-[#2563EB]">{page.kicker}</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900">DimoFF Solution</h2>
          {page.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mt-3 leading-relaxed text-slate-800">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-slate-900">{page.whoTitle}</h2>
        {page.who.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-3 max-w-3xl leading-relaxed text-slate-800">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-slate-900">{page.privacyTitle}</h2>
        {page.privacy.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-3 max-w-3xl leading-relaxed text-slate-800">
            {paragraph}
          </p>
        ))}
        <p className="mt-4">
          <Link className="font-bold text-[#1D4ED8]" href={page.verifyHref}>
            {page.verifyLabel}
          </Link>
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-slate-900">{page.principlesTitle}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {page.principles.map((item) => (
            <li key={item.title} className="rounded-2xl border border-[#CBD5E1] bg-white p-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-slate-900">{page.offersTitle}</h2>
        {page.offers.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-3 max-w-3xl leading-relaxed text-slate-800">
            {paragraph}
          </p>
        ))}
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          <Link className="font-bold text-[#1D4ED8]" href={page.toolsHref}>
            {page.toolsLabel}
          </Link>
          <Link className="font-bold text-[#1D4ED8]" href={page.guidesHref}>
            {page.guidesLabel}
          </Link>
        </p>
      </section>

      <section className="surface-card mt-8 p-5 sm:p-6">
        <h2 className="text-xl font-black text-slate-900">{page.contactTitle}</h2>
        {page.contact.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-3 leading-relaxed text-slate-800">
            {linkEmails(paragraph)}
          </p>
        ))}
        <p className="mt-4">
          <Link className="font-bold text-[#1D4ED8]" href={page.contactHref}>
            {page.contactLabel}
          </Link>
        </p>
      </section>
    </article>
  );
}
