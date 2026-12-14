import type { Metadata } from 'next';
import MovedPage, { movedMetadata } from '@/components/MovedPage';

export const metadata: Metadata = movedMetadata('/en/compress-pdf/');

export default function Page() {
  return <MovedPage href="/en/compress-pdf/" />;
}
