'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { getDictionary } from '@/lib/i18n';
import { getReadyTools, getToolUrl, type SupportedLang } from '@/lib/tools/registry';

export default function NotFound() {
  const [lang, setLang] = useState<SupportedLang>('en');
  useEffect(() => {
    const bulgarian = /\/bg(\/|$)/.test(window.location.pathname);
    setLang(bulgarian ? 'bg' : 'en');
    document.documentElement.lang = bulgarian ? 'bg' : 'en';
  }, []);
  const dict = getDictionary(lang);
  const tools = getReadyTools().slice(0, 6);
  return (
    <div className="page-shell">
      <SiteHeader lang={lang} alternateHref={lang === 'bg' ? '/en/' : '/bg/'} />
      <meta name="robots" content="noindex" />
      <main id="main-content" className="site-wrap max-w-4xl flex-1 py-10">
        <h1 className="text-3xl font-black">{dict.notFound.title}</h1>
        <p className="mt-3 text-slate-700">{dict.notFound.description}</p>
        <label className="ui-label mt-6 block">
          {dict.home.searchLabel}
          <input
            className="ui-field"
            placeholder={dict.home.searchPlaceholder}
            onChange={(event) => {
              const q = event.target.value.trim().toLowerCase();
              document.querySelectorAll('[data-nf]').forEach((node) => {
                const el = node as HTMLElement;
                el.hidden = q.length > 0 && !el.innerText.toLowerCase().includes(q);
              });
            }}
          />
        </label>
        <ul className="mt-4 space-y-2">
          {tools.map((tool) => (
            <li key={tool.id} data-nf="">
              <Link className="font-bold text-[#C84724]" href={getToolUrl(lang, tool)}>
                {dict.tools[tool.id as keyof typeof dict.tools].name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link className="font-bold text-[#C84724]" href={`/${lang}/`}>{dict.notFound.backHome}</Link>
        </p>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
