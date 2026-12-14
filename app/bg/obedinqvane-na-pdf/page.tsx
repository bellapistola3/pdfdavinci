import type { Metadata } from 'next';
import MovedPage, { movedMetadata } from '@/components/MovedPage';

export const metadata: Metadata = movedMetadata('/bg/obedinyavane-na-pdf/');

export default function Page() {
  return <MovedPage href="/bg/obedinyavane-na-pdf/" />;
}
