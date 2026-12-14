import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Design System',
  robots: { index: false, follow: false },
};

const COLOR_TOKENS = [
  { name: 'Primary Indigo', varName: '--color-primary', hex: '#4F46E5', text: 'text-white' },
  { name: 'Primary Hover', varName: '--color-primary-hover', hex: '#4338CA', text: 'text-white' },
  { name: 'Primary Active', varName: '--color-primary-active', hex: '#3730A3', text: 'text-white' },
  { name: 'Deep Indigo', varName: '--color-deep', hex: '#1E1B4B', text: 'text-white' },
  { name: 'Success', varName: '--color-success', hex: '#059669', text: 'text-white' },
  { name: 'Warning', varName: '--color-warning', hex: '#B45309', text: 'text-white' },
  { name: 'Danger', varName: '--color-danger', hex: '#DC2626', text: 'text-white' },
  { name: 'Slate Text', varName: '--color-text', hex: '#0F172A', text: 'text-white' },
];

export default function DesignSystemPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-6">
        <div>
          <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
            INTERNAL • NOINDEX
          </span>
          <h1 className="mt-2 text-3xl font-black text-slate-900">PDFDaVinci Design System</h1>
          <p className="mt-1 text-sm text-slate-600">
            Unified light-first tokens, typography (self-hosted Inter), and WCAG 2.2 AA baselines.
          </p>
        </div>
        <Link
          href="/en/"
          className="inline-flex min-h-[36px] items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
        >
          View /en/
        </Link>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-extrabold text-slate-900">Color Tokens</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLOR_TOKENS.map((t) => (
            <div key={t.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div
                className={`flex h-20 items-end p-3 text-xs font-bold ${t.text}`}
                style={{ backgroundColor: t.hex }}
              >
                {t.hex}
              </div>
              <div className="p-3">
                <div className="text-sm font-bold text-slate-900">{t.name}</div>
                <div className="text-xs text-slate-600">{t.varName}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-xl font-extrabold text-slate-900">Typography Scale (Inter)</h2>
        <div className="space-y-3">
          <div className="text-5xl font-black text-slate-900">48px — Display H1</div>
          <div className="text-3xl font-extrabold text-slate-900">30px — Section H2</div>
          <div className="text-xl font-bold text-slate-900">20px — Card H3</div>
          <p className="prose-measure text-base text-slate-700">
            16px body text (max-width 68ch, line-height 1.5). Кирилица и латиница: Всички PDF
            инструменти работят директно в браузъра ти.
          </p>
        </div>
      </section>
    </main>
  );
}
