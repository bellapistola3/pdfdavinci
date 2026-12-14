import type { Metadata } from 'next';
import { withBase } from '@/lib/basePath';
import { SITE_URL } from '@/lib/seoConfig';

export function movedMetadata(path: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: 'Moved | PDFDaVinci' },
    description: 'This address now points at a newer page on PDFDaVinci.',
    robots: { index: false, follow: true },
    alternates: { canonical: url },
  };
}

export default function MovedPage({ href }: { href: string }) {
  const target = withBase(href);
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-slate-900">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <h1 className="text-2xl font-black">This page has moved.</h1>
      <p className="mt-3 text-slate-700">
        Continue to <a className="font-bold text-indigo-700" href={target}>{target}</a>.
      </p>
    </main>
  );
}
