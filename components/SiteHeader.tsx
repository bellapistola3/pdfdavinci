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
  const faq = lang === 'bg' ? '/bg/chesto-zadavani-vaprosi/' : '/en/faq/';
  const about = lang === 'bg' ? '/bg/za-nas/' : '/en/about/';
  const contact = lang === 'bg' ? '/bg/kontakti/' : '/en/contact/';

  const navClass = (href: string) => {
    const active = pathname === href || pathname.startsWith(href);
    return `whitespace-nowrap rounded-lg px-1.5 py-2 text-[13px] font-semibold transition min-[900px]:px-2 min-[900px]:text-sm min-[1024px]:px-3 ${
      active ? 'bg-[#2563EB] text-white' : 'text-slate-100 hover:bg-white/10 hover:text-white'
    }`;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#2563EB]/70 bg-gradient-to-r from-[#0F172A] to-[#0B1120] text-white shadow-lg shadow-slate-950/20">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-3 focus:py-2 focus:text-sm focus:font-bold focus:text-white">
        {dict.nav.skipToContent}
      </a>
      <div className="site-wrap flex h-14 items-center justify-between gap-3 sm:h-16">
        <Link href={home} prefetch={false} className="flex min-h-8 items-center gap-2.5 font-black tracking-tight text-white">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-[10px] font-black text-white shadow-sm">PDF</span>
          <span className="text-[15px] sm:text-base">{dict.brand.name}</span>
        </Link>
        <nav aria-label={dict.nav.allTools} className="hidden items-center gap-0.5 min-[769px]:flex min-[1024px]:gap-1">
          <Link href={tools} prefetch={false} className={navClass(tools)}>{dict.nav.allTools}</Link>
          <Link href={guides} prefetch={false} className={navClass(guides)}>{dict.nav.guides}</Link>
          <Link href={faq} prefetch={false} className={navClass(faq)}>{dict.nav.faq}</Link>
          <Link href={about} prefetch={false} className={navClass(about)}>{dict.nav.about}</Link>
          <Link href={contact} prefetch={false} className={navClass(contact)}>{dict.nav.contact}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={alternateHref}
            prefetch={false}
            hrefLang={lang === 'bg' ? 'en' : 'bg'}
            onClick={() => track('lang_switch', { lang: lang === 'bg' ? 'en' : 'bg' })}
            aria-label={dict.nav.switchLang}
            title={dict.nav.switchLang}
            className="inline-flex min-h-9 items-center rounded-full border border-white/25 bg-white/10 px-3 text-xs font-bold tracking-wide text-white transition hover:bg-white/20"
          >
            {lang === 'bg' ? 'EN' : 'BG'}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-white/5 text-white min-[769px]:hidden"
            aria-expanded={open}
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.75} aria-hidden /> : <Menu className="h-6 w-6" strokeWidth={1.75} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-[#0B1120] px-5 py-4 min-[769px]:hidden" aria-label={dict.nav.allTools}>
          <div className="site-wrap flex flex-col gap-1 px-0">
            <Link className="rounded-xl px-3 py-3 text-sm font-semibold text-white hover:bg-white/10" href={tools} onClick={() => setOpen(false)}>{dict.nav.allTools}</Link>
            <Link className="rounded-xl px-3 py-3 text-sm font-semibold text-white hover:bg-white/10" href={guides} onClick={() => setOpen(false)}>{dict.nav.guides}</Link>
            <Link className="rounded-xl px-3 py-3 text-sm font-semibold text-white hover:bg-white/10" href={faq} onClick={() => setOpen(false)}>{dict.nav.faq}</Link>
            <Link className="rounded-xl px-3 py-3 text-sm font-semibold text-white hover:bg-white/10" href={about} onClick={() => setOpen(false)}>{dict.nav.about}</Link>
            <Link className="rounded-xl px-3 py-3 text-sm font-semibold text-white hover:bg-white/10" href={contact} onClick={() => setOpen(false)}>{dict.nav.contact}</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
