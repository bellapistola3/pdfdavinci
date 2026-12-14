import type { SupportedLang, ToolRegistryEntry } from '@/lib/tools/registry';
import { getToolUrl } from '@/lib/tools/registry';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { SITE_URL } from '@/lib/seoConfig';
import type { ToolArticle } from '@/lib/content/toolArticles';

export function organizationNode() {
  return {
    '@type': 'Organization',
    name: SITE_CONFIG.siteName,
    url: SITE_URL,
    legalName: SITE_CONFIG.operator.legalName,
    email: SITE_CONFIG.operator.contactEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'zh.k. Bratya Miladinovi, bl. 117, ent. 7',
      addressLocality: 'Burgas',
      addressCountry: 'BG',
    },
    logo: `${SITE_URL}/icon.svg`,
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
      potentialAction: {
        '@type': 'SearchAction',
        target: `${url}?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];
}

export function toolSchemas(lang: SupportedLang, tool: ToolRegistryEntry, article: ToolArticle, name: string, description: string) {
  const url = `${SITE_URL}${getToolUrl(lang, tool)}`;
  const home = `${SITE_URL}/${lang}/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name,
      description,
      url,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a current browser with JavaScript enabled.',
      inLanguage: lang === 'bg' ? 'bg-BG' : 'en',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      featureList: article.steps.map((step) => step.name),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'bg' ? 'Начало' : 'Home', item: home },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    },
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
