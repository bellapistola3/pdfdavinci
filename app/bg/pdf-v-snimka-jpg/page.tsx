import type { Metadata } from 'next';
import MovedPage, { movedMetadata } from '@/components/MovedPage';

export const metadata: Metadata = movedMetadata('/bg/pdf-v-jpg/');

export default function Page() {
  return <MovedPage href="/bg/pdf-v-jpg/" />;
}
