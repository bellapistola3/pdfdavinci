import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GuideArticle from '@/components/GuideArticle';
import JsonLd from '@/components/JsonLd';
import { guideBySlug, guidesFor, pairedGuide } from '@/lib/content/guides';
import { articleSchemas } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { SITE_URL } from '@/lib/seoConfig';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return guidesFor('en').map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug('en', slug);
  if (!guide) return { title: 'Not Found' };
  const bg = pairedGuide(guide);
  return pageMetadata({
    lang: 'en',
    title: guide.metaTitle,
    description: guide.metaDescription,
    url: `${SITE_URL}/en/guides/${slug}/`,
    ogType: 'article',
    imageAlt: guide.h1,
    languages: {
      en: `${SITE_URL}/en/guides/${slug}/`,
      ...(bg ? { bg: `${SITE_URL}/bg/ruchovodstva/${bg.slug}/` } : {}),
      'x-default': `${SITE_URL}/en/guides/${slug}/`,
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug('en', slug);
  if (!guide) notFound();
  const bg = pairedGuide(guide);
  const url = `${SITE_URL}/en/guides/${slug}/`;
  return (
    <div className="page-shell">
      <JsonLd data={articleSchemas(guide, url)} />
      <SiteHeader lang="en" alternateHref={bg ? `/bg/ruchovodstva/${bg.slug}/` : '/bg/ruchovodstva/'} />
      <main id="main-content" className="flex-1">
        <GuideArticle guide={guide} />
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
