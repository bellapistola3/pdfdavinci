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

const TITLE = 'Ръководства за PDF: поверителност, DPI и Word | PDFDaVinci';
const DESCRIPTION =
  'Безплатни ръководства за PDF: как да провериш, че файлът остава в браузъра, коя резолюция да избереш и какво реално дават PDF в Word и PDF в текст. Без качване.';

export const metadata: Metadata = pageMetadata({
  lang: 'bg',
  title: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/bg/ruchovodstva/`,
  languages: {
    en: `${SITE_URL}/en/guides/`,
    bg: `${SITE_URL}/bg/ruchovodstva/`,
    'x-default': `${SITE_URL}/en/guides/`,
  },
});

export default function Page() {
  const guides = guidesFor('bg');
  return (
    <div className="page-shell">
      <JsonLd data={guidesHubSchemas('bg', 'Ръководства', DESCRIPTION, guides)} />
      <SiteHeader lang="bg" alternateHref="/en/guides/" />
      <main id="main-content" className="site-wrap flex-1 py-10">
        <BreadcrumbNav items={[{ href: '/bg/', label: 'Начало' }, { label: 'Ръководства' }]} />
        <h1 className="text-3xl font-black">Ръководства</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-800">
          Тези безплатни ръководства обясняват как работят инструментите на PDFDaVinci в браузъра: как да провериш, че файлът не се качва, коя резолюция да избереш и какво могат PDF в Word и PDF в текст. Всяка статия води към съответния инструмент, за да пробваш стъпките върху свой файл.
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug} className="surface-card p-5">
              <Link className="text-lg font-bold text-[#1D4ED8]" href={`/bg/ruchovodstva/${guide.slug}/`}>{guide.h1}</Link>
              <p className="mt-2 text-sm text-slate-700">{guide.metaDescription}</p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter lang="bg" />
    </div>
  );
}
