export type SupportedLang = 'en' | 'bg';

export type ToolCategory =
  | 'organize'
  | 'optimize'
  | 'convert_to_pdf'
  | 'convert_from_pdf'
  | 'edit'
  | 'security';

export type ToolStatus = 'ready' | 'planned';

export interface ToolRegistryEntry {
  id: string;
  category: ToolCategory;
  status: ToolStatus;
  slugs: Record<SupportedLang, string>;
  legacyRedirects: string[];
  relatedIds: string[];
  accentHex: string;
  defaultFormat?: 'jpg' | 'word' | 'text' | 'gallery';
}

export const TOOL_REGISTRY: ToolRegistryEntry[] = [
  {
    id: 'pdf-to-jpg',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-jpg', bg: 'pdf-v-jpg' },
    legacyRedirects: ['/pdf-to-jpg/', '/bg/pdf-v-snimka-jpg/'],
    relatedIds: ['pdf-to-word', 'pdf-to-text'],
    accentHex: '#B45309',
    defaultFormat: 'jpg',
  },
  {
    id: 'pdf-to-word',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-word', bg: 'pdf-v-word' },
    legacyRedirects: [
      '/pdf-to-word/',
      '/pages/convert-pdf-to-word/',
      '/pages/pdf-to-word-converter-client-side/',
    ],
    relatedIds: ['pdf-to-jpg', 'pdf-to-text'],
    accentHex: '#1D4ED8',
    defaultFormat: 'word',
  },
  {
    id: 'pdf-to-text',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-text', bg: 'pdf-v-tekst' },
    legacyRedirects: ['/pdf-to-text/'],
    relatedIds: ['pdf-to-word', 'pdf-to-jpg'],
    accentHex: '#059669',
    defaultFormat: 'text',
  },
  {
    id: 'merge-pdf',
    category: 'organize',
    status: 'planned',
    slugs: { en: 'merge-pdf', bg: 'obedinyavane-na-pdf' },
    legacyRedirects: ['/pages/merge-pdf-online/', '/merge-pdf/', '/bg/obedinqvane-na-pdf/'],
    relatedIds: ['split-pdf', 'rotate-pdf'],
    accentHex: '#4F46E5',
  },
  {
    id: 'split-pdf',
    category: 'organize',
    status: 'planned',
    slugs: { en: 'split-pdf', bg: 'razdelyane-na-pdf' },
    legacyRedirects: ['/pages/split-pdf-online/'],
    relatedIds: ['merge-pdf', 'pdf-to-jpg'],
    accentHex: '#7C3AED',
  },
  {
    id: 'compress-pdf',
    category: 'optimize',
    status: 'planned',
    slugs: { en: 'compress-pdf', bg: 'kompresirane-na-pdf' },
    legacyRedirects: ['/pages/compress-pdf-online/', '/compress-pdf/', '/bg/namalqne-na-razmer-na-pdf/'],
    relatedIds: ['merge-pdf', 'pdf-to-jpg'],
    accentHex: '#059669',
  },
  {
    id: 'rotate-pdf',
    category: 'organize',
    status: 'planned',
    slugs: { en: 'rotate-pdf', bg: 'zavartane-na-pdf' },
    legacyRedirects: [],
    relatedIds: ['merge-pdf', 'split-pdf'],
    accentHex: '#0284C7',
  },
  {
    id: 'jpg-to-pdf',
    category: 'convert_to_pdf',
    status: 'planned',
    slugs: { en: 'jpg-to-pdf', bg: 'jpg-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['pdf-to-jpg', 'compress-pdf'],
    accentHex: '#D97706',
  },
  {
    id: 'unlock-pdf',
    category: 'security',
    status: 'planned',
    slugs: { en: 'unlock-pdf', bg: 'otklyuchvane-na-pdf' },
    legacyRedirects: ['/pages/unlock-pdf-online/'],
    relatedIds: ['pdf-to-word', 'pdf-to-text'],
    accentHex: '#DC2626',
  },
];

export function getReadyTools(): ToolRegistryEntry[] {
  return TOOL_REGISTRY.filter((t) => t.status === 'ready');
}

export function getToolBySlug(lang: SupportedLang, slug: string): ToolRegistryEntry | undefined {
  return TOOL_REGISTRY.find((t) => t.slugs[lang] === slug && t.status === 'ready');
}

export function getToolUrl(lang: SupportedLang, tool: ToolRegistryEntry): string {
  return `/${lang}/${tool.slugs[lang]}/`;
}
