import type { Metadata } from 'next';
import MovedPage, { movedMetadata } from '@/components/MovedPage';

const MAP: Record<string, string> = {
  'client-side-vs-cloud-pdf-security': '/en/guides/is-it-safe/',
  'how-to-convert-pdf-to-300-dpi-jpg-for-print': '/en/guides/which-dpi/',
  'convert-pdf-to-editable-word-without-losing-formatting': '/en/guides/pdf-to-word/',
  'extract-clean-utf8-text-from-pdf-for-ai-llms': '/en/guides/pdf-to-text/',
  'gdpr-compliant-document-workflows-for-law-and-accounting': '/en/guides/is-it-safe/',
  'pdf-rendering-architecture-webassembly-pdfjs': '/en/guides/is-it-safe/',
};

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return movedMetadata(MAP[slug] || '/en/guides/');
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <MovedPage href={MAP[slug] || '/en/guides/'} />;
}
