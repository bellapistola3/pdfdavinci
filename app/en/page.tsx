import type { Metadata } from 'next';
import HomeExperience from '@/components/HomeExperience';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { homeSchemas } from '@/lib/seo/jsonld';
import { getDictionary } from '@/lib/i18n';
import { basePath } from '@/lib/basePath';
import { SITE_URL } from '@/lib/seoConfig';

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: { absolute: dict.home.metaTitle },
  description: dict.home.metaDescription,
  alternates: {
    canonical: `${SITE_URL}/en/`,
    languages: {
      en: `${SITE_URL}/en/`,
      bg: `${SITE_URL}/bg/`,
      'x-default': `${SITE_URL}/en/`,
    },
  },
  openGraph: {
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    url: `${SITE_URL}/en/`,
    locale: 'en_US',
    alternateLocale: ['bg_BG'],
    images: [{ url: `${basePath}/og-cover.png`, width: 1200, height: 630, alt: dict.home.h1 }],
  },
};

export default function Page() {
  const schemas = homeSchemas('en');
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <SiteHeader lang="en" alternateHref="/bg/" />
      <main id="main-content" className="flex-1">
        <HomeExperience lang="en" />
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
