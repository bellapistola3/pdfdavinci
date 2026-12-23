'use client';

import Link from 'next/link';
import type { SupportedLang } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function SiteFooter({ lang }: { lang: SupportedLang }) {
  const dict = getDictionary(lang);
  const tools = getReadyTools();
  const prefix = lang === 'bg'
    ? { privacy: '/bg/poveritelnost/', terms: '/bg/usloviya/', about: '/bg/za-nas/', contact: '/bg/kontakti/', licenses: '/bg/licenzi/', security: '/bg/sigurnost/', cookies: '/bg/biskvitki/' }
    : { privacy: '/en/privacy/', terms: '/en/terms/', about: '/en/about/', contact: '/en/contact/', licenses: '/en/licenses/', security: '/en/security/', cookies: '/en/cookies/' };

  return (
    <footer className="w-full border-t-2 border-[#2563EB] bg-[#0B1120] text-slate-100">
      <div className="site-wrap grid gap-10 py-12 md:grid-cols-3">
        <div className="md:col-span-1">
          <p className="text-lg font-black tracking-tight text-white">{dict.brand.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-300">{dict.dropzone.privacyNote}</p>
          <p className="mt-3 text-sm text-slate-300">{SITE_CONFIG.operator.legalName}</p>
          <div className="mt-4 space-y-2 text-sm font-semibold">
            <a className="block text-white underline-offset-4 hover:text-[#BFDBFE] hover:underline" href={`mailto:${SITE_CONFIG.operator.contactEmail}`}>
              {SITE_CONFIG.operator.contactEmail}
            </a>
            <a className="block text-white underline-offset-4 hover:text-[#BFDBFE] hover:underline" href={`mailto:${SITE_CONFIG.operator.supportEmail}`}>
              {SITE_CONFIG.operator.supportEmail}
            </a>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-slate-200">{dict.footer.tools}</p>
          <ul className="mt-3 grid grid-cols-1 gap-1 text-sm">
            {tools.map((tool) => (
              <li key={tool.id}>
                <Link className="inline-flex min-h-6 items-center text-slate-200 transition hover:text-white" href={getToolUrl(lang, tool)}>
                  {dict.tools[tool.id as keyof typeof dict.tools].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-bold uppercase tracking-wide text-slate-200">{dict.nav.about}</p>
          <ul className="mt-3 space-y-1">
            <li><Link className="inline-flex min-h-6 items-center text-slate-200 hover:text-white" href={prefix.about}>{dict.footer.about}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center text-slate-200 hover:text-white" href={prefix.privacy}>{dict.footer.privacy}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center text-slate-200 hover:text-white" href={prefix.terms}>{dict.footer.terms}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center text-slate-200 hover:text-white" href={prefix.contact}>{dict.footer.contact}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center text-slate-200 hover:text-white" href={prefix.security}>{dict.footer.security}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center text-slate-200 hover:text-white" href={prefix.licenses}>{dict.footer.licenses}</Link></li>
            <li>
              <button type="button" className="inline-flex min-h-6 items-center font-semibold text-[#BFDBFE] hover:text-white" onClick={() => window.dispatchEvent(new CustomEvent('pdfdavinci:open-consent'))}>
                {dict.footer.cookieSettings}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
