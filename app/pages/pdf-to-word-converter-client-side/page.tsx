import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const metadata = toolMetadata('en', 'pdf-to-word');

export default function Page() {
  return <ToolRoute lang="en" slug="pdf-to-word" />;
}
