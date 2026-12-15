import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const metadata = toolMetadata('en', 'unlock-pdf');

export default function Page() {
  return <ToolRoute lang="en" slug="unlock-pdf" />;
}
