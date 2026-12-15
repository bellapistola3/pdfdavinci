'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import type { SupportedLang } from '@/lib/tools/registry';
import { getDictionary } from '@/lib/i18n';
import { track } from '@/lib/analytics';
import { withBase } from '@/lib/basePath';

export default function SiteHeader({ lang, alternateHref }: { lang: SupportedLang; alternateHref: string }) {
  const dict = getDictionary(lang);
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(withBase('/sw.js')).catch(() => undefined);
    }
  }, []);
  const home = `/${lang}/`;
  const tools = lang === 'bg' ? '/bg/instrumenti/' : '/en/tools/';
  const guides = lang === 'bg' ? '/bg/ruchovodstva/' : '/en/guides/';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-3 focus:py-2 focus:text-sm focus:font-bold focus:text-white">
        {dict.nav.skipToContent}
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link href={home} prefetch={false} className="flex min-h-8 items-center gap-2 font-black tracking-tight text-slate-900">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-[10px] font-black text-white">PDF</span>
          <span>{dict.brand.name}</span>
        </Link>
        <nav aria-label={dict.nav.allTools} className="hidden items-center gap-5 text-sm font-semibold text-slate-700 min-[769px]:flex">
          <Link href={tools} prefetch={false} className="hover:text-indigo-700">{dict.nav.allTools}</Link>
          <Link href={guides} prefetch={false} className="hover:text-indigo-700">{dict.nav.guides}</Link>
          <Link href={lang === 'bg' ? '/bg/za-nas/' : '/en/about/'} prefetch={false} className="hover:text-indigo-700">{dict.nav.about}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={alternateHref}
            prefetch={false}
            hrefLang={lang === 'bg' ? 'en' : 'bg'}
            onClick={() => track('lang_switch', { lang: lang === 'bg' ? 'en' : 'bg' })}
            className="inline-flex min-h-9 items-center rounded-lg border border-slate-300 px-3 text-xs font-bold text-slate-800"
          >
            {dict.nav.switchLang}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 min-[769px]:hidden"
            aria-expanded={open}
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6 text-slate-900" strokeWidth={1.75} aria-hidden /> : <Menu className="h-6 w-6 text-slate-900" strokeWidth={1.75} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 min-[769px]:hidden" aria-label={dict.nav.allTools}>
          <Link className="block py-2 text-sm font-semibold" href={tools} onClick={() => setOpen(false)}>{dict.nav.allTools}</Link>
          <Link className="block py-2 text-sm font-semibold" href={guides} onClick={() => setOpen(false)}>{dict.nav.guides}</Link>
          <Link className="block py-2 text-sm font-semibold" href={lang === 'bg' ? '/bg/za-nas/' : '/en/about/'} onClick={() => setOpen(false)}>{dict.nav.about}</Link>
          <p className="pt-1 text-xs text-slate-500">{pathname}</p>
        </nav>
      )}
    </header>
  );
}
