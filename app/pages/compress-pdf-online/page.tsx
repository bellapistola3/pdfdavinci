import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const metadata = toolMetadata('en', 'compress-pdf');

export default function Page() {
  return <ToolRoute lang="en" slug="compress-pdf" />;
}
