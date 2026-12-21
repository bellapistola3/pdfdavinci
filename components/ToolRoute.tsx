import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolShell from '@/components/ToolShell';
import ToolArticle from '@/components/ToolArticle';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import InfoArticle from '@/components/InfoArticle';
import { getDictionary } from '@/lib/i18n';
import { getToolBySlug, getToolUrl, type SupportedLang } from '@/lib/tools/registry';
import { getArticle } from '@/lib/content/toolArticles';
import { getSitePage } from '@/lib/content/sitePages';
import { toolSchemas } from '@/lib/seo/jsonld';
import { basePath } from '@/lib/basePath';
import { SITE_URL } from '@/lib/seoConfig';

export function toolMetadata(lang: SupportedLang, slug: string): Metadata {
  const tool = getToolBySlug(lang, slug);
  const dict = getDictionary(lang);
  if (tool) {
    const copy = dict.tools[tool.id as keyof typeof dict.tools];
    const enTool = getToolBySlug('en', tool.slugs.en) || tool;
    const url = `${SITE_URL}${getToolUrl(lang, tool)}`;
    return {
      title: { absolute: copy.metaTitle },
      description: copy.metaDescription,
      alternates: {
        canonical: url,
        languages: {
          en: `${SITE_URL}${getToolUrl('en', enTool)}`,
          bg: `${SITE_URL}${getToolUrl('bg', enTool)}`,
          'x-default': `${SITE_URL}${getToolUrl('en', enTool)}`,
        },
      },
      openGraph: {
        title: copy.metaTitle,
        description: copy.metaDescription,
        url,
        locale: lang === 'bg' ? 'bg_BG' : 'en_US',
        alternateLocale: lang === 'bg' ? ['en_US'] : ['bg_BG'],
        images: [{ url: `${basePath}/og-cover.png`, width: 1200, height: 630, alt: copy.h1 }],
      },
    };
  }
  const page = getSitePage(lang, slug);
  if (!page) return { title: 'Not Found' };
  const url = `${SITE_URL}/${lang}/${slug}/`;
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    robots: page.noindex ? { index: false, follow: true } : undefined,
    alternates: {
      canonical: url,
      languages: page.alternate
        ? { en: `${SITE_URL}${page.alternate.en}`, bg: `${SITE_URL}${page.alternate.bg}`, 'x-default': `${SITE_URL}${page.alternate.en}` }
        : undefined,
    },
  };
}

export default function ToolRoute({ lang, slug }: { lang: SupportedLang; slug: string }) {
  const tool = getToolBySlug(lang, slug);
  const otherLang: SupportedLang = lang === 'bg' ? 'en' : 'bg';
  if (tool) {
    const dict = getDictionary(lang);
    const copy = dict.tools[tool.id as keyof typeof dict.tools];
    const article = getArticle(lang, tool.id);
    const schemas = toolSchemas(lang, tool, article, copy.h1, copy.metaDescription);
    return (
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        {schemas.map((schema, index) => (
          <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}
        <SiteHeader lang={lang} alternateHref={getToolUrl(otherLang, tool)} />
        <main id="main-content" className="flex-1">
          <ToolShell lang={lang} tool={tool} />
          <ToolArticle lang={lang} tool={tool} article={article} />
        </main>
        <SiteFooter lang={lang} />
      </div>
    );
  }

  const page = getSitePage(lang, slug);
  if (!page) notFound();
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <SiteHeader lang={lang} alternateHref={page.alternate ? page.alternate[otherLang] : `/${otherLang}/`} />
      <main id="main-content" className="flex-1">
        <InfoArticle lang={lang} page={page} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
