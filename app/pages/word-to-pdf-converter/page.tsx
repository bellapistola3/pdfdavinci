import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const metadata = toolMetadata('en', 'word-to-pdf');

export default function Page() {
  return <ToolRoute lang="en" slug="word-to-pdf" />;
}
