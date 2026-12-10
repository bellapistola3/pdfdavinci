import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SEO_PAGES, SITE_NAME, SITE_URL } from '@/lib/seoConfig';
import { SITE_CONFIG } from '@/lib/siteConfig';
import ConsentBanner from '@/components/ConsentBanner';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e1b4b',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_PAGES.home.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: SEO_PAGES.home.metaDescription,
  applicationName: SITE_NAME,
  manifest: '/manifest.json',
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
  robots: {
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
        url: `${SITE_URL}/og-banner.png`,
        width: 1200,
        height: 630,
        alt: 'PDFDaVinci — Browser-Based PDF Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_PAGES.home.title,
    description: SEO_PAGES.home.metaDescription,
    images: [`${SITE_URL}/og-banner.png`],
  },
};

const globalWebsiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'PDFDaVinci Client-Side PDF Converter',
  url: `${SITE_URL}/`,
  inLanguage: 'en-US',
  publisher: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    legalName: SITE_CONFIG.operator.legalName,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'zh.k. Bratya Miladinovi, bl. 117, ent. 7',
      addressLocality: 'Burgas',
      addressCountry: 'BG',
    },
    email: SITE_CONFIG.operator.contactEmail,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        email: SITE_CONFIG.operator.contactEmail,
        contactType: 'corporate & legal inquiries',
        availableLanguage: ['English', 'Bulgarian'],
      },
      {
        '@type': 'ContactPoint',
        email: SITE_CONFIG.operator.supportEmail,
        contactType: 'customer support',
        availableLanguage: ['English', 'Bulgarian'],
      },
    ],
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon.svg`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Hardened Security Meta Policies (CSP with Google AdSense Frame Support, Nosniff, Referrer & HTTPS Upgrade) */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https: blob: data:; frame-src 'self' https: data: blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;"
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
                  if (window.location.pathname.indexOf('/bg') === 0) {
                    document.documentElement.lang = 'bg';
                  }
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){window.dataLayer.push(arguments);}
                  window.gtag = gtag;
                  gtag('consent', 'default', {
                    'ad_storage': 'denied',
                    'ad_user_data': 'denied',
                    'ad_personalization': 'denied',
                    'analytics_storage': 'denied'
                  });
                  if (window.location.protocol === 'http:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
                    window.location.replace('https://' + window.location.host + window.location.pathname + window.location.search + window.location.hash);
                  }
                  if (window.top && window.top !== window.self) {
                    var ref = document.referrer || '';
                    var isGooglePreview = ref.indexOf('google.com') !== -1 || ref.indexOf('googlesyndication.com') !== -1 || ref.indexOf('doubleclick.net') !== -1;
                    if (!isGooglePreview) {
                      try { window.top.location.replace(window.self.location.href); } catch (e) {}
                    }
                  }
                }
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalWebsiteSchema) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
