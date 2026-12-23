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
  return guidesFor('bg').map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug('bg', slug);
  if (!guide) return { title: 'Not Found' };
  const en = pairedGuide(guide);
  return pageMetadata({
    lang: 'bg',
    title: guide.metaTitle,
    description: guide.metaDescription,
    url: `${SITE_URL}/bg/ruchovodstva/${slug}/`,
    ogType: 'article',
    imageAlt: guide.h1,
    languages: {
      bg: `${SITE_URL}/bg/ruchovodstva/${slug}/`,
      ...(en ? { en: `${SITE_URL}/en/guides/${en.slug}/` } : {}),
      'x-default': en ? `${SITE_URL}/en/guides/${en.slug}/` : `${SITE_URL}/en/guides/`,
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug('bg', slug);
  if (!guide) notFound();
  const en = pairedGuide(guide);
  const url = `${SITE_URL}/bg/ruchovodstva/${slug}/`;
  return (
    <div className="page-shell">
      <JsonLd data={articleSchemas(guide, url)} />
      <SiteHeader lang="bg" alternateHref={en ? `/en/guides/${en.slug}/` : '/en/guides/'} />
      <main id="main-content" className="flex-1">
        <GuideArticle guide={guide} />
      </main>
      <SiteFooter lang="bg" />
    </div>
  );
}
