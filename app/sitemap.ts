import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seoConfig';
import { GUIDE_ARTICLES } from '@/lib/guidesData';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const coreLastMod = new Date('2026-12-11T00:00:00Z');
  const guideLastMod = new Date('2026-11-21T00:00:00Z');
  const readyTools = getReadyTools();

  return [
    { url: `${SITE_URL}/en/`, lastModified: coreLastMod },
    { url: `${SITE_URL}/bg/`, lastModified: coreLastMod },
    ...readyTools.map((tool) => ({
      url: `${SITE_URL}${getToolUrl('en', tool)}`,
      lastModified: coreLastMod,
    })),
    ...readyTools.map((tool) => ({
      url: `${SITE_URL}${getToolUrl('bg', tool)}`,
      lastModified: coreLastMod,
    })),
    { url: `${SITE_URL}/guides/`, lastModified: guideLastMod },
    ...GUIDE_ARTICLES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}/`,
      lastModified: new Date(guide.updatedDate || '2026-11-21T00:00:00Z'),
    })),
    { url: `${SITE_URL}/about/`, lastModified: coreLastMod },
    { url: `${SITE_URL}/contact/`, lastModified: coreLastMod },
    { url: `${SITE_URL}/terms/`, lastModified: coreLastMod },
    { url: `${SITE_URL}/privacy/`, lastModified: coreLastMod },
  ];
}
