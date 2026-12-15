import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const metadata = toolMetadata('en', 'split-pdf');

export default function Page() {
  return <ToolRoute lang="en" slug="split-pdf" />;
}
