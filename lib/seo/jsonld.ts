import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getReadyTools, getToolUrl } from '@/lib/tools/registry';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { SITE_URL } from '@/lib/seoConfig';
import type { ToolArticle } from '@/lib/content/toolArticles';
import type { Guide } from '@/lib/content/guides';
import { faqItems, faqPath } from '@/lib/content/siteFaq';
import { getDictionary } from '@/lib/i18n';

export function organizationNode() {
  return {
    '@type': 'Organization',
    name: SITE_CONFIG.siteName,
    url: SITE_URL,
    legalName: SITE_CONFIG.operator.legalName,
    email: SITE_CONFIG.operator.contactEmail,
    logo: `${SITE_URL}/icon-512.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'support@pdfdavinci.com',
      availableLanguage: ['English', 'Bulgarian'],
    },
  };
}

export function buildBreadcrumb(locale: SupportedLang, trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildToolItemList(locale: SupportedLang) {
  const dict = getDictionary(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: locale === 'bg' ? 'PDF инструменти' : 'PDF tools',
    numberOfItems: getReadyTools().length,
    itemListElement: getReadyTools().map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: dict.tools[tool.id as keyof typeof dict.tools].name,
      url: `${SITE_URL}${getToolUrl(locale, tool)}`,
    })),
  };
}

export function collectionPageSchema(
  locale: SupportedLang,
  name: string,
  description: string,
  path: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    inLanguage: locale === 'bg' ? 'bg-BG' : 'en-US',
    isPartOf: { '@type': 'WebSite', name: SITE_CONFIG.siteName, url: `${SITE_URL}/${locale}/` },
  };
}

export function homeSchemas(lang: SupportedLang) {
  const url = `${SITE_URL}/${lang}/`;
  return [
    {
      '@context': 'https://schema.org',
      ...organizationNode(),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.siteName,
      url,
      inLanguage: lang === 'bg' ? 'bg-BG' : 'en-US',
      publisher: organizationNode(),
    },
    buildToolItemList(lang),
  ];
}

export function toolsHubSchemas(lang: SupportedLang, name: string, description: string) {
  const path = lang === 'bg' ? '/bg/instrumenti/' : '/en/tools/';
  const home = lang === 'bg' ? 'Начало' : 'Home';
  return [
    collectionPageSchema(lang, name, description, path),
    buildToolItemList(lang),
    buildBreadcrumb(lang, [
      { name: home, path: `/${lang}/` },
      { name, path },
    ]),
  ];
}

export function guidesHubSchemas(
  lang: SupportedLang,
  name: string,
  description: string,
  guides: { h1: string; slug: string }[]
) {
  const path = lang === 'bg' ? '/bg/ruchovodstva/' : '/en/guides/';
  const home = lang === 'bg' ? 'Начало' : 'Home';
  return [
    collectionPageSchema(lang, name, description, path),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name,
      numberOfItems: guides.length,
      itemListElement: guides.map((guide, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: guide.h1,
        url: `${SITE_URL}${lang === 'bg' ? `/bg/ruchovodstva/${guide.slug}/` : `/en/guides/${guide.slug}/`}`,
      })),
    },
    buildBreadcrumb(lang, [
      { name: home, path: `/${lang}/` },
      { name, path },
    ]),
  ];
}

export function sitePageSchemas(lang: SupportedLang, name: string, path: string) {
  const home = lang === 'bg' ? 'Начало' : 'Home';
  return [
    buildBreadcrumb(lang, [
      { name: home, path: `/${lang}/` },
      { name, path },
    ]),
  ];
}

export function articleSchemas(guide: Guide, url: string) {
  const lang = guide.lang;
  const home = lang === 'bg' ? 'Начало' : 'Home';
  const hubName = lang === 'bg' ? 'Ръководства' : 'Guides';
  const hubPath = lang === 'bg' ? '/bg/ruchovodstva/' : '/en/guides/';
  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.h1,
      description: guide.metaDescription,
      inLanguage: lang === 'bg' ? 'bg-BG' : 'en-US',
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      image: 'https://pdfdavinci.com/og-cover.png',
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'PDFDaVinci Team' },
      publisher: organizationNode(),
    },
    buildBreadcrumb(lang, [
      { name: home, path: `/${lang}/` },
      { name: hubName, path: hubPath },
      { name: guide.h1, path: url.replace(SITE_URL, '') },
    ]),
  ];
  return schemas;
}

export function faqPageSchemas(lang: SupportedLang, name: string, description: string) {
  const path = faqPath(lang);
  const home = lang === 'bg' ? 'Начало' : 'Home';
  const title = lang === 'bg' ? 'Често задавани въпроси' : 'Frequently asked questions';
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name,
      description,
      url: `${SITE_URL}${path}`,
      inLanguage: lang === 'bg' ? 'bg-BG' : 'en-US',
      mainEntity: faqItems(lang).map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    buildBreadcrumb(lang, [
      { name: home, path: `/${lang}/` },
      { name: title, path },
    ]),
  ];
}

export function toolSchemas(lang: SupportedLang, tool: ToolRegistryEntry, article: ToolArticle, name: string, description: string) {
  const url = `${SITE_URL}${getToolUrl(lang, tool)}`;
  const toolsPath = lang === 'bg' ? '/bg/instrumenti/' : '/en/tools/';
  const toolsName = lang === 'bg' ? 'Инструменти' : 'Tools';
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name,
      description,
      url,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript and a modern web browser',
      inLanguage: lang === 'bg' ? 'bg-BG' : 'en-US',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      featureList: article.steps.map((step) => step.name),
    },
    buildBreadcrumb(lang, [
      { name: lang === 'bg' ? 'Начало' : 'Home', path: `/${lang}/` },
      { name: toolsName, path: toolsPath },
      { name, path: getToolUrl(lang, tool) },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name,
      step: article.steps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    },
  ];
}
