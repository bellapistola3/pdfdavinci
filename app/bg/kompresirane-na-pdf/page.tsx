import React from 'react';
import type { Metadata } from 'next';
import ToolShell from '@/components/ToolShell';
import { getDictionary } from '@/lib/i18n';
import { getToolBySlug, getToolUrl } from '@/lib/tools/registry';
import { SITE_URL } from '@/lib/seoConfig';

const tool = getToolBySlug('bg', 'kompresirane-na-pdf')!;
const dict = getDictionary('bg');
const t = dict.tools['compress-pdf'];

export const metadata: Metadata = {
  title: { absolute: t.metaTitle },
  description: t.metaDescription,
  alternates: {
    canonical: `${SITE_URL}${getToolUrl('bg', tool)}`,
    languages: {
      en: `${SITE_URL}${getToolUrl('en', tool)}`,
      bg: `${SITE_URL}${getToolUrl('bg', tool)}`,
      'x-default': `${SITE_URL}${getToolUrl('en', tool)}`,
    },
  },
};

export default function BgCompressPdfPage() {
  return <ToolShell lang="bg" tool={tool} otherLangHref={getToolUrl('en', tool)} />;
}
