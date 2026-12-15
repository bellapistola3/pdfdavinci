import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const metadata = toolMetadata('en', 'merge-pdf');

export default function Page() {
  return <ToolRoute lang="en" slug="merge-pdf" />;
}
