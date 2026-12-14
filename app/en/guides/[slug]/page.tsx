import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GuideArticle from '@/components/GuideArticle';
import { guideBySlug, guidesFor } from '@/lib/content/guides';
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
  const bg = guidesFor('bg').find((item) => item.relatedHref.endsWith(guide.relatedHref.replace('/en/', '/bg/').split('/').pop() || ''));
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/en/guides/${slug}/`,
      languages: {
        en: `${SITE_URL}/en/guides/${slug}/`,
        ...(bg ? { bg: `${SITE_URL}/bg/ruchovodstva/${bg.slug}/` } : {}),
        'x-default': `${SITE_URL}/en/guides/${slug}/`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug('en', slug);
  if (!guide) notFound();
  const bg = guidesFor('bg')[guidesFor('en').findIndex((item) => item.slug === slug)];
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <SiteHeader lang="en" alternateHref={bg ? `/bg/ruchovodstva/${bg.slug}/` : '/bg/ruchovodstva/'} />
      <main id="main-content" className="flex-1">
        <GuideArticle guide={guide} />
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
