import ToolRoute, { toolMetadata } from '@/components/ToolRoute';

export const metadata = toolMetadata('bg', 'kompresirane-na-pdf');

export default function Page() {
  return <ToolRoute lang="bg" slug="kompresirane-na-pdf" />;
}
