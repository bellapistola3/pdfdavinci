import type { Metadata } from 'next';
import HomeExperience from '@/components/HomeExperience';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { homeSchemas } from '@/lib/seo/jsonld';
import { getDictionary } from '@/lib/i18n';
import { basePath } from '@/lib/basePath';
import { SITE_URL } from '@/lib/seoConfig';

const dict = getDictionary('bg');

export const metadata: Metadata = {
  title: { absolute: dict.home.metaTitle },
  description: dict.home.metaDescription,
  alternates: {
    canonical: `${SITE_URL}/bg/`,
    languages: {
      en: `${SITE_URL}/en/`,
      bg: `${SITE_URL}/bg/`,
      'x-default': `${SITE_URL}/en/`,
    },
  },
  openGraph: {
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    url: `${SITE_URL}/bg/`,
    locale: 'bg_BG',
    alternateLocale: ['en_US'],
    images: [{ url: `${basePath}/og-cover.png`, width: 1200, height: 630, alt: dict.home.h1 }],
  },
};

export default function Page() {
  const schemas = homeSchemas('bg');
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <SiteHeader lang="bg" alternateHref="/en/" />
      <main id="main-content" className="flex-1">
        <HomeExperience lang="bg" />
      </main>
      <SiteFooter lang="bg" />
    </div>
  );
}
