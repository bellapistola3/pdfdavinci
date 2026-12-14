import type { Metadata } from 'next';
import { getReadyTools } from '@/lib/tools/registry';
import { sitePageParams } from '@/lib/content/sitePages';
import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...getReadyTools().map((tool) => ({ slug: tool.slugs.en })),
    ...sitePageParams('en'),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return toolMetadata('en', slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ToolRoute lang="en" slug={slug} />;
}
