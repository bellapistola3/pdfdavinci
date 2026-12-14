import type { Metadata } from 'next';
import MovedPage, { movedMetadata } from '@/components/MovedPage';

export const metadata: Metadata = movedMetadata('/en/pdf-to-jpg/');

export default function Page() {
  return <MovedPage href="/en/pdf-to-jpg/" />;
}
