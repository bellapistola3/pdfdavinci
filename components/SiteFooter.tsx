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
    <footer className="border-t border-slate-200 bg-[#1e1b4b] text-slate-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-black">{dict.brand.name}</p>
          <p className="mt-2 max-w-xs text-sm text-slate-300">{dict.dropzone.privacyNote}</p>
          <p className="mt-3 text-sm text-slate-300">{SITE_CONFIG.operator.legalName} · {SITE_CONFIG.operator.contactEmail}</p>
        </div>
        <div>
          <p className="text-sm font-bold">{dict.footer.tools}</p>
          <ul className="mt-2 grid grid-cols-1 gap-1 text-sm">
            {tools.map((tool) => (
              <li key={tool.id}>
                <Link className="inline-flex min-h-6 items-center text-slate-200 hover:text-white" href={getToolUrl(lang, tool)}>
                  {dict.tools[tool.id as keyof typeof dict.tools].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-bold">{dict.nav.about}</p>
          <ul className="mt-2 space-y-1">
            <li><Link className="inline-flex min-h-6 items-center hover:text-white" href={prefix.about}>{dict.footer.about}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center hover:text-white" href={prefix.privacy}>{dict.footer.privacy}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center hover:text-white" href={prefix.terms}>{dict.footer.terms}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center hover:text-white" href={prefix.contact}>{dict.footer.contact}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center hover:text-white" href={prefix.security}>{dict.footer.security}</Link></li>
            <li><Link className="inline-flex min-h-6 items-center hover:text-white" href={prefix.licenses}>{dict.footer.licenses}</Link></li>
            <li>
              <button type="button" className="inline-flex min-h-6 items-center font-semibold text-indigo-200" onClick={() => window.dispatchEvent(new CustomEvent('pdfdavinci:open-consent'))}>
                {dict.footer.cookieSettings}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
