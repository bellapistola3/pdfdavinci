import type { Metadata } from 'next';
import MovedPage, { movedMetadata } from '@/components/MovedPage';

export const metadata: Metadata = movedMetadata('/en/guides/word-to-pdf-on-your-computer/');

export default function Page() {
  return <MovedPage href="/en/guides/word-to-pdf-on-your-computer/" />;
}
