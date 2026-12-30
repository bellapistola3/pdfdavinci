import type { Metadata } from 'next';
import { basePath } from '@/lib/basePath';
import type { SupportedLang } from '@/lib/tools/registry';

export function pageMetadata({
  lang,
  title,
  description,
  url,
  languages,
  ogType = 'website',
  imageAlt,
  robots,
}: {
  lang: SupportedLang;
  title: string;
  description: string;
  url: string;
  languages?: Record<string, string>;
  ogType?: 'website' | 'article';
  imageAlt?: string;
  robots?: Metadata['robots'];
}): Metadata {
  const locale = lang === 'bg' ? 'bg_BG' : 'en_US';
  const alternateLocale = lang === 'bg' ? 'en_US' : 'bg_BG';
  const image = {
    url: `${basePath}/og-cover.png`,
    width: 1200,
    height: 630,
    alt: imageAlt || title,
  };

  return {
    title: { absolute: title },
    description,
    robots,
    alternates: {
      canonical: url,
      languages,
    },
    icons: {
      icon: [
        { url: `${basePath}/favicon-pdf-v3-32.png`, sizes: '32x32', type: 'image/png' },
        { url: `${basePath}/favicon-pdf-v3-16.png`, sizes: '16x16', type: 'image/png' },
        { url: `${basePath}/favicon-pdf-v3-48.png`, sizes: '48x48', type: 'image/png' },
        { url: `${basePath}/favicon-pdf-v3-96.png`, sizes: '96x96', type: 'image/png' },
        { url: `${basePath}/favicon-pdf-v3.ico`, sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      ],
      apple: `${basePath}/apple-touch-icon.png`,
    },
    openGraph: {
      type: ogType,
      siteName: 'PDFDaVinci',
      locale,
      alternateLocale: [alternateLocale],
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${basePath}/og-cover.png`],
    },
  };
}
