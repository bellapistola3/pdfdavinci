import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { basePath } from '@/lib/basePath';
import { SEO_PAGES, SITE_NAME, SITE_URL } from '@/lib/seoConfig';
import { SITE_CONFIG } from '@/lib/siteConfig';
import ConsentBanner from '@/components/ConsentBanner';
import HtmlLang from '@/components/HtmlLang';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  adjustFontFallback: true,
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F172A',
};

const assetHost = basePath ? 'https://bellapistola3.github.io' : SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(assetHost),
  title: {
    default: SEO_PAGES.home.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: SEO_PAGES.home.metaDescription,
  applicationName: SITE_NAME,
  manifest: `${basePath}/manifest.webmanifest`,
  icons: {
    icon: [
      { url: `${basePath}/favicon-pdf-v3-32.png`, sizes: '32x32', type: 'image/png' },
      { url: `${basePath}/favicon-pdf-v3-16.png`, sizes: '16x16', type: 'image/png' },
      { url: `${basePath}/favicon-pdf-v3-48.png`, sizes: '48x48', type: 'image/png' },
      { url: `${basePath}/favicon-pdf-v3-96.png`, sizes: '96x96', type: 'image/png' },
      { url: `${basePath}/favicon-pdf-v3.ico`, sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
    ],
    apple: `${basePath}/apple-touch-icon.png?v=2`,
  },
  authors: [{ name: SITE_CONFIG.operator.legalName, url: SITE_URL }],
  creator: SITE_CONFIG.operator.legalName,
  publisher: SITE_NAME,
  category: 'Utilities & Productivity',
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      'en-US': `${SITE_URL}/`,
      'x-default': `${SITE_URL}/`,
    },
  },
  verification: {
    google: SITE_CONFIG.googleSiteVerification,
  },
  other: {
    'google-adsense-account': SITE_CONFIG.adsenseClientId,
  },
  robots:
    process.env.PREVIEW_NOINDEX === '1'
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: SEO_PAGES.home.title,
    description: SEO_PAGES.home.metaDescription,
    images: [
      {
        url: `${basePath}/og-cover.png`,
        width: 1200,
        height: 630,
        alt: 'PDFDaVinci',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_PAGES.home.title,
    description: SEO_PAGES.home.metaDescription,
    images: [`${basePath}/og-cover.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https: blob:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https: blob: data:; frame-src 'self' https: data: blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self';"
        />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta
          httpEquiv="Permissions-Policy"
          content="camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window !== 'undefined') {
                  var path = window.location.pathname;
                  document.documentElement.lang = path === '/bg' || path.indexOf('/bg/') === 0 ? 'bg' : 'en';
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){window.dataLayer.push(arguments);}
                  window.gtag = gtag;
                  gtag('consent', 'default', {
                    'ad_storage': 'denied',
                    'ad_user_data': 'denied',
                    'ad_personalization': 'denied',
                    'analytics_storage': 'denied'
                  });
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <HtmlLang />
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
