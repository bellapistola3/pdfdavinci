import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GuidesHub from '@/components/GuidesHub';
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
        <GuidesHub
          lang="bg"
          intro="Тези безплатни ръководства обясняват как работят инструментите на PDFDaVinci в браузъра: как да провериш, че файлът не се качва, коя резолюция да избереш и какво могат PDF в Word и PDF в текст. Всяка статия води към съответния инструмент, за да пробваш стъпките върху свой файл."
        />
      </main>
      <SiteFooter lang="bg" />
    </div>
  );
}
