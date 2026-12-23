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
    <div className="page-shell">
      <SiteHeader lang="en" alternateHref="/bg/ruchovodstva/" />
      <main id="main-content" className="site-wrap flex-1 py-10">
        <h1 className="text-3xl font-black">Guides</h1>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug} className="surface-card p-5">
              <Link className="text-lg font-bold text-[#C84724]" href={`/en/guides/${guide.slug}/`}>{guide.h1}</Link>
              <p className="mt-2 text-sm text-slate-700">{guide.metaDescription}</p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
