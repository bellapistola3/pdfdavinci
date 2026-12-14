import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { guidesFor } from '@/lib/content/guides';
import { SITE_URL } from '@/lib/seoConfig';

export const metadata: Metadata = {
  title: { absolute: 'PDF guides | PDFDaVinci' },
  description: 'Short guides on checking where a PDF goes, choosing an image resolution, and what PDF to Word can and cannot do.',
  alternates: {
    canonical: `${SITE_URL}/en/guides/`,
    languages: {
      en: `${SITE_URL}/en/guides/`,
      bg: `${SITE_URL}/bg/ruchovodstva/`,
      'x-default': `${SITE_URL}/en/guides/`,
    },
  },
};

export default function Page() {
  const guides = guidesFor('en');
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <SiteHeader lang="en" alternateHref="/bg/ruchovodstva/" />
      <main id="main-content" className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <h1 className="text-3xl font-black">Guides</h1>
        <ul className="mt-4 space-y-3">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link className="text-lg font-bold text-indigo-700" href={`/en/guides/${guide.slug}/`}>{guide.h1}</Link>
              <p className="text-sm text-slate-700">{guide.metaDescription}</p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
