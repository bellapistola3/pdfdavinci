import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Globe, ShieldCheck } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { SITE_URL } from '@/lib/seoConfig';

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: { absolute: dict.home.metaTitle },
  description: dict.home.metaDescription,
  alternates: {
    canonical: `${SITE_URL}/en/`,
    languages: {
      en: `${SITE_URL}/en/`,
      bg: `${SITE_URL}/bg/`,
      'x-default': `${SITE_URL}/en/`,
    },
  },
};

export default function EnHomePage() {
  const tools = getReadyTools();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <Link href="/en/" className="flex min-h-[24px] items-center gap-2 font-black text-slate-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-black text-white">
              PDF
            </span>
            <span className="text-lg tracking-tight">{dict.brand.name}</span>
          </Link>
          <Link
            href="/bg/"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
          >
            <Globe className="h-3.5 w-3.5 text-indigo-600" />
            <span>{dict.nav.switchLang}</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            {dict.home.trustStrip}
          </p>
          <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            {dict.home.h1}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-700 sm:text-base">
            {dict.home.subtitle}
          </p>
        </div>

        <section aria-label={dict.nav.allTools} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {tools.map((tool) => {
            const t = dict.tools[tool.id as keyof typeof dict.tools];
            return (
              <Link
                key={tool.id}
                href={getToolUrl('en', tool)}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-400 hover:shadow-md"
              >
                <span
                  className="inline-block rounded-lg px-2.5 py-1 text-xs font-bold text-white"
                  style={{ backgroundColor: tool.accentHex }}
                >
                  {t.name}
                </span>
                <h2 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-indigo-700">
                  {t.h1}
                </h2>
                <p className="mt-1.5 text-sm text-slate-700">{t.shortDesc}</p>
              </Link>
            );
          })}
        </section>

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-700">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{dict.dropzone.privacyNote}</span>
        </div>
      </main>
    </div>
  );
}
