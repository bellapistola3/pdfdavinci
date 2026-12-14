import type { Metadata } from 'next';
import MovedPage, { movedMetadata } from '@/components/MovedPage';

export const metadata: Metadata = movedMetadata('/bg/kompresirane-na-pdf/');

export default function Page() {
  return <MovedPage href="/bg/kompresirane-na-pdf/" />;
}
