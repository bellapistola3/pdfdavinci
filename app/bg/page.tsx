import type { Metadata } from 'next';
import HomeExperience from '@/components/HomeExperience';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import JsonLd from '@/components/JsonLd';
import { homeSchemas } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { getDictionary } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seoConfig';

const dict = getDictionary('bg');

export const metadata: Metadata = pageMetadata({
  lang: 'bg',
  title: dict.home.metaTitle,
  description: dict.home.metaDescription,
  url: `${SITE_URL}/bg/`,
  imageAlt: dict.home.h1,
  languages: {
    en: `${SITE_URL}/en/`,
    bg: `${SITE_URL}/bg/`,
    'x-default': `${SITE_URL}/en/`,
  },
});

export default function Page() {
  return (
    <div className="page-shell">
      <JsonLd data={homeSchemas('bg')} />
      <SiteHeader lang="bg" alternateHref="/en/" />
      <main id="main-content" className="flex-1">
        <HomeExperience lang="bg" />
      </main>
      <SiteFooter lang="bg" />
    </div>
  );
}
