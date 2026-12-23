import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { guidesFor } from '@/lib/content/guides';
import { SITE_URL } from '@/lib/seoConfig';

export const metadata: Metadata = {
  title: { absolute: 'Ръководства за PDF | PDFDaVinci' },
  description: 'Кратки ръководства: как да провериш къде отива PDF, каква резолюция да избереш и какво може PDF в Word.',
  alternates: {
    canonical: `${SITE_URL}/bg/ruchovodstva/`,
    languages: {
      en: `${SITE_URL}/en/guides/`,
      bg: `${SITE_URL}/bg/ruchovodstva/`,
      'x-default': `${SITE_URL}/en/guides/`,
    },
  },
};

export default function Page() {
  return (
    <div className="page-shell">
      <SiteHeader lang="bg" alternateHref="/en/guides/" />
      <main id="main-content" className="site-wrap flex-1 py-10">
        <h1 className="text-3xl font-black">Ръководства</h1>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {guidesFor('bg').map((guide) => (
            <li key={guide.slug} className="surface-card p-5">
              <Link className="text-lg font-bold text-[#C84724]" href={`/bg/ruchovodstva/${guide.slug}/`}>{guide.h1}</Link>
              <p className="mt-2 text-sm text-slate-700">{guide.metaDescription}</p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter lang="bg" />
    </div>
  );
}
