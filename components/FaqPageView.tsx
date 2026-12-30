import BreadcrumbNav from '@/components/BreadcrumbNav';
import FaqAccordion from '@/components/FaqAccordion';
import type { SupportedLang } from '@/lib/tools/registry';
import { faqGroups } from '@/lib/content/siteFaq';

export default function FaqPageView({ lang }: { lang: SupportedLang }) {
  const groups = faqGroups(lang);
  const home = lang === 'bg' ? '/bg/' : '/en/';
  const title = lang === 'bg' ? 'Често задавани въпроси' : 'Frequently asked questions';
  return (
    <article className="site-wrap max-w-4xl py-10">
      <BreadcrumbNav items={[{ href: home, label: lang === 'bg' ? 'Начало' : 'Home' }, { label: title }]} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{title}</h1>
      <nav aria-label={lang === 'bg' ? 'Групи въпроси' : 'Question groups'} className="topic-card mt-6">
        <h2 className="text-lg font-black text-slate-900">{lang === 'bg' ? 'Съдържание' : 'Contents'}</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
          {groups.map((group) => (
            <li key={group.id}>
              <a className="font-semibold text-[#1D4ED8]" href={`#${group.id}`}>{group.title}</a>
            </li>
          ))}
        </ol>
      </nav>
      {groups.map((group) => (
        <section key={group.id} id={group.id} className="content-block mt-6">
          <h2 className="text-2xl font-black text-slate-900">{group.title}</h2>
          <FaqAccordion items={group.items} />
        </section>
      ))}
    </article>
  );
}
