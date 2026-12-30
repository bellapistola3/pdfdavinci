import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FaqPageView from '@/components/FaqPageView';
import JsonLd from '@/components/JsonLd';
import { faqPageSchemas } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { SITE_URL } from '@/lib/seoConfig';

const TITLE = 'Frequently Asked Questions About PDF Tools | PDFDaVinci';
const DESCRIPTION =
  'Answers about browser PDF tools: files stay on your device, no account is required, and what conversion, images and Word export can do.';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  title: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/en/faq/`,
  languages: {
    en: `${SITE_URL}/en/faq/`,
    bg: `${SITE_URL}/bg/chesto-zadavani-vaprosi/`,
    'x-default': `${SITE_URL}/en/faq/`,
  },
});

export default function Page() {
  return (
    <div className="page-shell">
      <JsonLd data={faqPageSchemas('en', TITLE, DESCRIPTION)} />
      <SiteHeader lang="en" alternateHref="/bg/chesto-zadavani-vaprosi/" />
      <main id="main-content" className="flex-1">
        <FaqPageView lang="en" />
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
