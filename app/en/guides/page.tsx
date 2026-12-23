import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import BreadcrumbNav from '@/components/BreadcrumbNav';
import JsonLd from '@/components/JsonLd';
import { guidesFor } from '@/lib/content/guides';
import { guidesHubSchemas } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { SITE_URL } from '@/lib/seoConfig';

const TITLE = 'PDF Guides on Privacy, DPI, Word and Text | PDFDaVinci';
const DESCRIPTION =
  'Free practical PDF guides: check a file stays in your browser, choose image resolution, and see what PDF to Word and text produce. No upload.';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  title: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/en/guides/`,
  languages: {
    en: `${SITE_URL}/en/guides/`,
    bg: `${SITE_URL}/bg/ruchovodstva/`,
    'x-default': `${SITE_URL}/en/guides/`,
  },
});

export default function Page() {
  const guides = guidesFor('en');
  return (
    <div className="page-shell">
      <JsonLd data={guidesHubSchemas('en', 'Guides', DESCRIPTION, guides)} />
      <SiteHeader lang="en" alternateHref="/bg/ruchovodstva/" />
      <main id="main-content" className="site-wrap flex-1 py-10">
        <BreadcrumbNav items={[{ href: '/en/', label: 'Home' }, { label: 'Guides' }]} />
        <h1 className="text-3xl font-black">Guides</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-800">
          These free guides explain how PDFDaVinci tools behave in your browser: how to confirm a file is not uploaded, which image resolution to pick, and what conversion to Word or plain text can and cannot do. Each article links to the matching tool so you can try the steps on your own file.
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug} className="surface-card p-5">
              <Link className="text-lg font-bold text-[#1D4ED8]" href={`/en/guides/${guide.slug}/`}>{guide.h1}</Link>
              <p className="mt-2 text-sm text-slate-700">{guide.metaDescription}</p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
