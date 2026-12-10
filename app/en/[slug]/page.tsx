import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolShell from '@/components/ToolShell';
import { getDictionary } from '@/lib/i18n';
import { getReadyTools, getToolBySlug, getToolUrl } from '@/lib/tools/registry';
import { SITE_URL } from '@/lib/seoConfig';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getReadyTools().map((tool) => ({
    slug: tool.slugs.en,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug('en', slug);
  if (!tool) return { title: 'Not Found' };

  const dict = getDictionary('en');
  const t = dict.tools[tool.id as keyof typeof dict.tools];
  const enUrl = `${SITE_URL}${getToolUrl('en', tool)}`;
  const bgUrl = `${SITE_URL}${getToolUrl('bg', tool)}`;

  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    alternates: {
      canonical: enUrl,
      languages: {
        en: enUrl,
        bg: bgUrl,
        'x-default': enUrl,
      },
    },
  };
}

export default async function EnToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug('en', slug);
  if (!tool) notFound();

  return <ToolShell lang="en" tool={tool} otherLangHref={getToolUrl('bg', tool)} />;
}
