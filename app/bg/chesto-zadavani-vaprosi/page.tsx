import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FaqPageView from '@/components/FaqPageView';
import JsonLd from '@/components/JsonLd';
import { faqPageSchemas } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { SITE_URL } from '@/lib/seoConfig';

const TITLE = 'Често задавани въпроси за PDF инструменти | PDFDaVinci';
const DESCRIPTION =
  'Отговори за PDF инструментите: файловете остават на устройството, профил не се иска и какво реално дават конвертиране, снимки и Word.';

export const metadata: Metadata = pageMetadata({
  lang: 'bg',
  title: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/bg/chesto-zadavani-vaprosi/`,
  languages: {
    en: `${SITE_URL}/en/faq/`,
    bg: `${SITE_URL}/bg/chesto-zadavani-vaprosi/`,
    'x-default': `${SITE_URL}/en/faq/`,
  },
});

export default function Page() {
  return (
    <div className="page-shell">
      <JsonLd data={faqPageSchemas('bg', TITLE, DESCRIPTION)} />
      <SiteHeader lang="bg" alternateHref="/en/faq/" />
      <main id="main-content" className="flex-1">
        <FaqPageView lang="bg" />
      </main>
      <SiteFooter lang="bg" />
    </div>
  );
}
