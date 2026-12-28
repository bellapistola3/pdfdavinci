import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolShell from '@/components/ToolShell';
import ToolArticle from '@/components/ToolArticle';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import InfoArticle from '@/components/InfoArticle';
import AboutArticle from '@/components/AboutArticle';
import JsonLd from '@/components/JsonLd';
import { getDictionary } from '@/lib/i18n';
import { getToolBySlug, getToolUrl, type SupportedLang } from '@/lib/tools/registry';
import { getArticle } from '@/lib/content/toolArticles';
import { getSitePage } from '@/lib/content/sitePages';
import { sitePageSchemas, toolSchemas, toolsHubSchemas } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { SITE_URL } from '@/lib/seoConfig';

export function toolMetadata(lang: SupportedLang, slug: string): Metadata {
  const tool = getToolBySlug(lang, slug);
  const dict = getDictionary(lang);
  if (tool) {
    const copy = dict.tools[tool.id as keyof typeof dict.tools];
    const enTool = getToolBySlug('en', tool.slugs.en) || tool;
    const url = `${SITE_URL}${getToolUrl(lang, tool)}`;
    return pageMetadata({
      lang,
      title: copy.metaTitle,
      description: copy.metaDescription,
      url,
      imageAlt: copy.h1,
      languages: {
        en: `${SITE_URL}${getToolUrl('en', enTool)}`,
        bg: `${SITE_URL}${getToolUrl('bg', enTool)}`,
        'x-default': `${SITE_URL}${getToolUrl('en', enTool)}`,
      },
    });
  }
  const page = getSitePage(lang, slug);
  if (!page) return { title: 'Not Found' };
  const url = `${SITE_URL}/${lang}/${slug}/`;
  return pageMetadata({
    lang,
    title: page.metaTitle,
    description: page.metaDescription,
    url,
    imageAlt: page.h1,
    robots: page.noindex ? { index: false, follow: true } : undefined,
    languages: page.alternate
      ? { en: `${SITE_URL}${page.alternate.en}`, bg: `${SITE_URL}${page.alternate.bg}`, 'x-default': `${SITE_URL}${page.alternate.en}` }
      : undefined,
  });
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
      <div className="page-shell">
        <JsonLd data={schemas} />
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
  const path = `/${lang}/${slug}/`;
  const isToolsHub = slug === 'tools' || slug === 'instrumenti';
  const schemas = isToolsHub
    ? toolsHubSchemas(lang, page.h1, page.metaDescription)
    : sitePageSchemas(lang, page.h1, path);
  return (
    <div className="page-shell">
      <JsonLd data={schemas} />
      <SiteHeader lang={lang} alternateHref={page.alternate ? page.alternate[otherLang] : `/${otherLang}/`} />
      <main id="main-content" className="flex-1">
        {slug === 'about' || slug === 'za-nas' ? <AboutArticle lang={lang} /> : <InfoArticle lang={lang} page={page} slug={slug} />}
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
