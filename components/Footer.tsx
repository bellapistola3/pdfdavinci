'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Lock, Mail, Scale, Shield } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const openCookieSettings = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('pdfdavinci:open-consent'));
    }
  };

  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand, Operator & Direct Emails */}
          <div className="flex flex-col justify-between">
            <div>
              <Link href="/" className="mb-4 inline-flex min-h-[24px] items-center">
                <span className="text-2xl font-black tracking-tight text-white">
                  PDF
                  <span className="bg-gradient-to-r from-blue-300 to-indigo-400 bg-clip-text text-transparent">
                    DaVinci
                  </span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-slate-300">
                Free browser-based PDF converter at{' '}
                <strong className="text-white">pdfdavinci.com</strong>. Your files are processed in
                your browser and are never sent to our servers.
              </p>
              <p className="mt-2 text-xs text-slate-300">
                Operated by {SITE_CONFIG.operator.legalName} ({SITE_CONFIG.operator.legalForm}).
              </p>
              <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-3">
                <img
                  src="/dimoff-solution-logo.png"
                  alt="DimoFF Solution"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-contain ring-1 ring-white/20"
                />
                <span className="text-xs font-bold text-white">Built by DimoFF Solution</span>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Free • No Sign-Up Required</span>
              </div>

              <div className="pt-1 text-xs">
                <a
                  href={`mailto:${SITE_CONFIG.operator.contactEmail}`}
                  className="inline-flex min-h-[24px] items-center gap-2 py-1 font-bold text-slate-200 transition hover:text-blue-300"
                >
                  <Mail className="h-3.5 w-3.5 text-blue-400" />
                  <span>{SITE_CONFIG.operator.contactEmail}</span>
                </a>
                <br />
                <a
                  href={`mailto:${SITE_CONFIG.operator.supportEmail}`}
                  className="inline-flex min-h-[24px] items-center gap-2 py-1 font-bold text-slate-200 transition hover:text-blue-300"
                >
                  <Mail className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{SITE_CONFIG.operator.supportEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Working PDF Converter Tools & Guides */}
          <div>
            <h3 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-white">
              PDF Tools &amp; Guides
            </h3>
            <ul className="space-y-1.5 text-sm font-medium">
              <li>
                <Link href="/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  All-in-One PDF Converter
                </Link>
              </li>
              <li>
                <Link href="/pdf-to-jpg/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  PDF to High-Resolution JPG (ZIP)
                </Link>
              </li>
              <li>
                <Link href="/pdf-to-word/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  PDF to Word (.DOC)
                </Link>
              </li>
              <li>
                <Link href="/pdf-to-text/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  Extract Plain Text from PDF (.TXT)
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="inline-flex min-h-[24px] items-center py-1 font-bold text-indigo-300 transition hover:text-blue-300">
                  PDF Security &amp; Technical Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/client-side-vs-cloud-pdf-security/"
                  className="inline-flex min-h-[24px] items-center py-1 text-xs text-slate-300 transition hover:text-blue-300"
                >
                  → Client-Side vs. Cloud PDF Security
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/how-to-convert-pdf-to-300-dpi-jpg-for-print/"
                  className="inline-flex min-h-[24px] items-center py-1 text-xs text-slate-300 transition hover:text-blue-300"
                >
                  → Print-Grade PDF to JPG Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Privacy & Security Guarantees */}
          <div>
            <div className="mb-4 flex items-center gap-2 text-white">
              <Shield className="h-4 w-4 text-emerald-400" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider">
                Browser-Local Processing
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Files Never Leave Your Device</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Memory Cleared on Tab Close</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>HTTPS Transport &amp; Consent Controls</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>GDPR-Aligned Data Handling</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Company, Legal & Official Contact */}
          <div>
            <div className="mb-4 flex items-center gap-2 text-white">
              <Scale className="h-4 w-4 text-blue-400" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider">
                Company, Legal &amp; Contact
              </h3>
            </div>
            <ul className="space-y-1.5 text-sm font-medium">
              <li>
                <Link href="/about/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  Contact Us &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-blue-300">
                  Privacy Policy &amp; Cookies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="inline-flex min-h-[24px] items-center py-1 text-left text-blue-300 transition hover:text-blue-200"
                >
                  Cookie Settings / Настройки на бисквитките
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bulgarian Tools Bar (Only Working Pages) */}
        <div className="mt-8 border-t border-slate-800/60 pt-6">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-300">
            <span className="font-bold uppercase tracking-wider text-emerald-300">
              🇧🇬 Български версии:
            </span>
            <Link href="/bg/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-emerald-300">
              PDF Конвертор (BG)
            </Link>
            <span className="text-slate-600" aria-hidden="true">•</span>
            <Link href="/bg/pdf-v-word/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-emerald-300">
              PDF в Word
            </Link>
            <span className="text-slate-600" aria-hidden="true">•</span>
            <Link href="/bg/pdf-v-snimka-jpg/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-emerald-300">
              PDF в Снимки (JPG)
            </Link>
          </div>
        </div>

        {/* Clean Symmetrical Bottom Copyright & Contact Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-300 lg:flex-row">
          <p>© {currentYear} PDFDaVinci — {SITE_CONFIG.operator.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
            <Link href="/guides/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-white">
              Guides
            </Link>
            <Link href="/about/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-white">
              About Us
            </Link>
            <Link href="/contact/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-white">
              Contact Us
            </Link>
            <Link href="/terms/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-white">
              Terms of Service
            </Link>
            <Link href="/privacy/" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/sitemap.xml" className="inline-flex min-h-[24px] items-center py-1 transition hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
