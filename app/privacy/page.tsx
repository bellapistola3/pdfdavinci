import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ShieldCheck, ArrowLeft, Mail } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '@/lib/seoConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy, GDPR & AdSense Disclosure',
  description:
    'Read the PDFDaVinci Privacy Policy. 100% local in-browser RAM PDF conversion with zero server uploads, plus full GDPR, CCPA, and Google AdSense transparency.',
  alternates: {
    canonical: `${SITE_URL}/privacy/`,
  },
  openGraph: {
    title: `Privacy & GDPR Policy | ${SITE_NAME}`,
    description:
      'Zero-Server Privacy Guarantee: Your PDF files are processed 100% locally in your browser RAM and never leave your device.',
    url: `${SITE_URL}/privacy/`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-banner.png`,
        width: 1200,
        height: 630,
        alt: `Privacy & GDPR Policy | ${SITE_NAME}`,
      },
    ],
  },
};

export default function PrivacyPage() {
  const privacySchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Privacy Policy & GDPR Disclosure | ${SITE_NAME}`,
    url: `${SITE_URL}/privacy/`,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
      />
      <Header />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-600 hover:text-indigo-800"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to PDF Converter</span>
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            GDPR, CCPA & Google Publisher Compliant • Updated November 2026
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy & Zero-Upload Data Guarantee
          </h1>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-600 sm:text-base">
            <section>
              <h2 className="text-xl font-extrabold text-slate-900">
                1. Data Controller &amp; Browser-Local Document Processing
              </h2>
              <p className="mt-2">
                <strong>PDFDaVinci</strong> (
                <a href="https://pdfdavinci.com" className="text-indigo-600 underline">
                  https://pdfdavinci.com
                </a>
                ) is operated by <strong>Hristo Dimov</strong> (Individual Operator), zh.k. Bratya
                Miladinovi, bl. 117, ent. 7, Burgas, Republic of Bulgaria (
                <a href="mailto:office@pdfdavinci.com" className="text-indigo-600 underline">
                  office@pdfdavinci.com
                </a>
                ). Your files are processed in your browser and are never sent to our servers. You
                can check this yourself in the Network tab of your browser. When you close your
                browser tab, temporary data in memory is released.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-slate-900">
                2. Hosting Logs &amp; Personal Data
              </h2>
              <p className="mt-2">
                We do not require user accounts, names, or payment details. Our static site host
                (GitHub Pages) may automatically record standard technical server access logs (such
                as IP address, request timestamp, and user-agent) for security and delivery.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-slate-900">
                3. Cookies, Consent Mode &amp; Google AdSense
              </h2>
              <p className="mt-2">
                By default, advertising and analytics storage are set to <strong>denied</strong>.
                Third-party scripts such as <strong>Google AdSense</strong> load only after you
                grant consent via our preference banner (which you can reopen at any time from the
                footer &ldquo;Cookie Settings&rdquo; link):
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>
                  If you accept advertising cookies, Google and its partners may use cookies to
                  serve and measure ads.
                </li>
                <li>
                  If you reject non-essential cookies, no advertising or analytics scripts are loaded.
                </li>
                <li>
                  You may also manage Google ad preferences at{' '}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-indigo-600 underline"
                  >
                    Google Ads Settings
                  </a>{' '}
                  or{' '}
                  <a
                    href="https://www.aboutads.info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-indigo-600 underline"
                  >
                    www.aboutads.info
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-slate-900">
                4. Your Rights Under GDPR &amp; Supervisory Authority
              </h2>
              <p className="mt-2">
                Under the EU General Data Protection Regulation (GDPR), you have the right to
                request access, rectification, erasure, restriction, or withdraw consent at any time
                by contacting{' '}
                <a href="mailto:office@pdfdavinci.com" className="font-bold text-indigo-600 underline">
                  office@pdfdavinci.com
                </a>
                . You also have the right to lodge a complaint with the Bulgarian supervisory
                authority: <strong>Commission for Personal Data Protection (CPDP / КЗЛД)</strong>,
                2 Prof. Tsvetan Lazarov Blvd., 1592 Sofia, Bulgaria (
                <a
                  href="https://www.cpdp.bg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-indigo-600 underline"
                >
                  cpdp.bg
                </a>
                ).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold text-slate-900">
                5. HTTPS Transport &amp; Input Validation
              </h2>
              <p className="mt-2">
                All static application code delivered from <strong>https://pdfdavinci.com</strong>{' '}
                is served over HTTPS with Content-Security-Policy meta directives and PDF header
                signature validation in your browser.
              </p>
            </section>

            <section className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
              <h2 className="text-xl font-extrabold text-slate-900">
                6. Data Protection & Privacy Contact
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                For any GDPR, CCPA, privacy, or security inquiries, please contact our team at our
                official domain email addresses:
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-extrabold">
                <a
                  href="mailto:office@pdfdavinci.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-indigo-700 shadow-sm transition hover:bg-indigo-50"
                >
                  <Mail className="h-4 w-4" />
                  <span>office@pdfdavinci.com</span>
                </a>
                <a
                  href="mailto:support@pdfdavinci.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                >
                  <Mail className="h-4 w-4" />
                  <span>support@pdfdavinci.com</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
