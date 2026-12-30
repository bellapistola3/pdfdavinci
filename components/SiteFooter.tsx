'use client';

import Link from 'next/link';
import type { SupportedLang } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/siteConfig';

const POPULAR = ['compress-pdf', 'merge-pdf', 'split-pdf', 'pdf-to-word', 'word-to-pdf', 'jpg-to-pdf'];
const CONVERT = ['ocr-pdf', 'excel-to-pdf', 'pdf-to-excel', 'powerpoint-to-pdf', 'html-to-pdf', 'pdf-to-jpg', 'pdf-to-png', 'pdf-to-text', 'sign-pdf', 'unlock-pdf'];

export default function SiteFooter({ lang }: { lang: SupportedLang }) {
  const dict = getDictionary(lang);
  const tools = getReadyTools();
  const prefix = lang === 'bg'
    ? { privacy: '/bg/poveritelnost/', terms: '/bg/usloviya/', about: '/bg/za-nas/', contact: '/bg/kontakti/', licenses: '/bg/licenzi/', security: '/bg/sigurnost/', faq: '/bg/chesto-zadavani-vaprosi/', guides: '/bg/ruchovodstva/' }
    : { privacy: '/en/privacy/', terms: '/en/terms/', about: '/en/about/', contact: '/en/contact/', licenses: '/en/licenses/', security: '/en/security/', faq: '/en/faq/', guides: '/en/guides/' };

  const linkFor = (id: string) => {
    const tool = tools.find((entry) => entry.id === id);
    if (!tool) return null;
    return (
      <li key={id}>
        <Link className="inline-flex min-h-7 items-center text-sm text-blue-50 transition hover:text-white" href={getToolUrl(lang, tool)}>
          {dict.tools[id as keyof typeof dict.tools].name}
        </Link>
      </li>
    );
  };

  return (
    <footer className="w-full border-t border-[rgba(147,197,253,0.35)] bg-gradient-to-b from-[#1E3A8A] to-[#172554] text-slate-100">
      <div className="site-wrap grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-black tracking-tight text-white">{dict.brand.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-blue-100">{dict.footer.tagline}</p>
          <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[rgba(147,197,253,0.35)] bg-white/5 py-1 pl-1 pr-3">
            <img
              src="/dimoff-solution-logo.png"
              alt="DimoFF Solution"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-contain ring-1 ring-white/20"
            />
            <span className="min-w-0 text-xs font-bold text-white">{dict.footer.builtBy}</span>
          </div>
          <div className="mt-4 inline-flex max-w-full flex-col gap-1 rounded-2xl border border-[rgba(147,197,253,0.35)] bg-white/5 px-3 py-2 text-sm font-semibold">
            <a className="text-white hover:text-[#BFDBFE]" href={`mailto:${SITE_CONFIG.operator.contactEmail}`}>{SITE_CONFIG.operator.contactEmail}</a>
            <a className="text-white hover:text-[#BFDBFE]" href={`mailto:${SITE_CONFIG.operator.supportEmail}`}>{SITE_CONFIG.operator.supportEmail}</a>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-blue-100">{dict.footer.popular}</p>
          <ul className="mt-3 space-y-1">{POPULAR.map(linkFor)}</ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-blue-100">{dict.footer.convertSecurity}</p>
          <ul className="mt-3 space-y-1">{CONVERT.map(linkFor)}</ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-blue-100">{dict.footer.company}</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.guides}>{dict.nav.guides}</Link></li>
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.faq}>{lang === 'bg' ? 'Често задавани въпроси' : 'Frequently asked questions'}</Link></li>
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.about}>{dict.footer.about}</Link></li>
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.contact}>{dict.footer.contact}</Link></li>
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.privacy}>{dict.footer.privacy}</Link></li>
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.terms}>{dict.footer.terms}</Link></li>
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.security}>{dict.footer.security}</Link></li>
            <li><Link className="inline-flex min-h-7 items-center text-blue-50 hover:text-white" href={prefix.licenses}>{dict.footer.licenses}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[rgba(147,197,253,0.25)]">
        <div className="site-wrap flex flex-col gap-2 py-4 text-xs text-blue-100 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PDFDaVinci · DimoFF Solution</p>
          <button type="button" className="text-left font-semibold text-white hover:text-[#BFDBFE]" onClick={() => window.dispatchEvent(new CustomEvent('pdfdavinci:open-consent'))}>
            {dict.footer.cookieSettings}
          </button>
        </div>
      </div>
    </footer>
  );
}
