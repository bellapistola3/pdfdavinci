export type SupportedLang = 'en' | 'bg';

export type ToolCategory =
  | 'organize'
  | 'optimize'
  | 'convert_to_pdf'
  | 'convert_from_pdf'
  | 'edit'
  | 'security';

export type ToolStatus = 'ready';

export interface ToolRegistryEntry {
  id: string;
  category: ToolCategory;
  status: ToolStatus;
  slugs: Record<SupportedLang, string>;
  legacyRedirects: string[];
  relatedIds: string[];
  accentHex: string;
  input: 'pdf' | 'images' | 'docx' | 'pdf_or_image' | 'excel' | 'pptx' | 'html';
  multiple: boolean;
  synonyms: Record<SupportedLang, string[]>;
}

export const TOOL_REGISTRY: ToolRegistryEntry[] = [
  {
    id: 'compress-pdf',
    category: 'optimize',
    status: 'ready',
    slugs: { en: 'compress-pdf', bg: 'kompresirane-na-pdf' },
    legacyRedirects: ['/pages/compress-pdf-online/', '/compress-pdf/', '/bg/namalqne-na-razmer-na-pdf/'],
    relatedIds: ['grayscale-pdf', 'pdf-to-jpg', 'merge-pdf'],
    accentHex: '#059669',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['reduce pdf size', 'shrink pdf'], bg: ['намаляване на размера', 'смали pdf'] },
  },
  {
    id: 'merge-pdf',
    category: 'organize',
    status: 'ready',
    slugs: { en: 'merge-pdf', bg: 'obedinyavane-na-pdf' },
    legacyRedirects: ['/pages/merge-pdf-online/', '/merge-pdf/', '/bg/obedinqvane-na-pdf/'],
    relatedIds: ['split-pdf', 'rotate-pdf', 'organize-pdf', 'compress-pdf'],
    accentHex: '#4F46E5',
    input: 'pdf',
    multiple: true,
    synonyms: { en: ['combine pdf', 'join pdf'], bg: ['слепване', 'събиране на pdf'] },
  },
  {
    id: 'split-pdf',
    category: 'organize',
    status: 'ready',
    slugs: { en: 'split-pdf', bg: 'razdelyane-na-pdf' },
    legacyRedirects: ['/pages/split-pdf-online/'],
    relatedIds: ['extract-pdf-pages', 'merge-pdf', 'delete-pdf-pages', 'organize-pdf'],
    accentHex: '#7C3AED',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['divide pdf', 'separate pages'], bg: ['разделяне', 'отделяне на страници'] },
  },
  {
    id: 'pdf-to-word',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-word', bg: 'pdf-v-word' },
    legacyRedirects: ['/pdf-to-word/', '/pages/convert-pdf-to-word/', '/pages/pdf-to-word-converter-client-side/'],
    relatedIds: ['pdf-to-text', 'pdf-to-jpg', 'merge-pdf'],
    accentHex: '#1D4ED8',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['pdf to docx', 'pdf to word'], bg: ['pdf в word', 'pdf в докс'] },
  },
  {
    id: 'word-to-pdf',
    category: 'convert_to_pdf',
    status: 'ready',
    slugs: { en: 'word-to-pdf', bg: 'word-v-pdf' },
    legacyRedirects: ['/pages/word-to-pdf-converter/'],
    relatedIds: ['pdf-to-word', 'merge-pdf', 'compress-pdf'],
    accentHex: '#1D4ED8',
    input: 'docx',
    multiple: false,
    synonyms: { en: ['docx to pdf', 'word to pdf'], bg: ['docx в pdf', 'word в pdf'] },
  },
  {
    id: 'jpg-to-pdf',
    category: 'convert_to_pdf',
    status: 'ready',
    slugs: { en: 'jpg-to-pdf', bg: 'jpg-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['pdf-to-jpg', 'compress-pdf', 'merge-pdf'],
    accentHex: '#D97706',
    input: 'images',
    multiple: true,
    synonyms: { en: ['png to pdf', 'image to pdf', 'photo to pdf'], bg: ['снимка в pdf', 'png в pdf'] },
  },
  {
    id: 'ocr-pdf',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'ocr-pdf', bg: 'ocr-razpoznavane-na-tekst' },
    legacyRedirects: [],
    relatedIds: ['pdf-to-word', 'pdf-to-text', 'pdf-to-jpg', 'word-to-pdf'],
    accentHex: '#0F766E',
    input: 'pdf_or_image',
    multiple: true,
    synonyms: { en: ['ocr', 'recognize text', 'scanned pdf'], bg: ['разпознаване на текст', 'сканиран pdf', 'ocr'] },
  },
  {
    id: 'excel-to-pdf',
    category: 'convert_to_pdf',
    status: 'ready',
    slugs: { en: 'excel-to-pdf', bg: 'excel-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['pdf-to-excel', 'word-to-pdf', 'html-to-pdf', 'compress-pdf'],
    accentHex: '#047857',
    input: 'excel',
    multiple: false,
    synonyms: { en: ['xlsx to pdf', 'spreadsheet to pdf', 'csv to pdf'], bg: ['xlsx в pdf', 'таблица в pdf'] },
  },
  {
    id: 'pdf-to-excel',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-excel', bg: 'pdf-v-excel' },
    legacyRedirects: [],
    relatedIds: ['excel-to-pdf', 'pdf-to-word', 'ocr-pdf', 'pdf-to-text'],
    accentHex: '#0F766E',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['pdf to xlsx', 'pdf table to excel'], bg: ['pdf в xlsx', 'таблица от pdf'] },
  },
  {
    id: 'powerpoint-to-pdf',
    category: 'convert_to_pdf',
    status: 'ready',
    slugs: { en: 'powerpoint-to-pdf', bg: 'powerpoint-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['word-to-pdf', 'html-to-pdf', 'jpg-to-pdf', 'compress-pdf'],
    accentHex: '#C2410C',
    input: 'pptx',
    multiple: false,
    synonyms: { en: ['pptx to pdf', 'slides to pdf'], bg: ['pptx в pdf', 'слайдове в pdf'] },
  },
  {
    id: 'html-to-pdf',
    category: 'convert_to_pdf',
    status: 'ready',
    slugs: { en: 'html-to-pdf', bg: 'html-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['word-to-pdf', 'excel-to-pdf', 'powerpoint-to-pdf', 'compress-pdf'],
    accentHex: '#1D4ED8',
    input: 'html',
    multiple: false,
    synonyms: { en: ['html file to pdf', 'webpage to pdf'], bg: ['html в pdf', 'страница в pdf'] },
  },
  {
    id: 'pdf-to-jpg',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-jpg', bg: 'pdf-v-jpg' },
    legacyRedirects: ['/pdf-to-jpg/', '/bg/pdf-v-snimka-jpg/'],
    relatedIds: ['pdf-to-png', 'jpg-to-pdf', 'pdf-to-word'],
    accentHex: '#B45309',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['pdf to jpeg', 'pdf to image'], bg: ['pdf в снимка', 'pdf в jpeg'] },
  },
  {
    id: 'sign-pdf',
    category: 'edit',
    status: 'ready',
    slugs: { en: 'sign-pdf', bg: 'podpisvane-na-pdf' },
    legacyRedirects: [],
    relatedIds: ['add-watermark', 'flatten-pdf', 'unlock-pdf'],
    accentHex: '#155E75',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['visual signature', 'sign document'], bg: ['подпис', 'визуален подпис'] },
  },
  {
    id: 'unlock-pdf',
    category: 'security',
    status: 'ready',
    slugs: { en: 'unlock-pdf', bg: 'otklyuchvane-na-pdf' },
    legacyRedirects: ['/pages/unlock-pdf-online/'],
    relatedIds: ['pdf-to-word', 'compress-pdf', 'merge-pdf'],
    accentHex: '#DC2626',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['remove pdf password', 'unlock pdf'], bg: ['премахни парола', 'отключи pdf'] },
  },
  {
    id: 'rotate-pdf',
    category: 'organize',
    status: 'ready',
    slugs: { en: 'rotate-pdf', bg: 'zavartane-na-pdf' },
    legacyRedirects: [],
    relatedIds: ['organize-pdf', 'merge-pdf', 'crop-pdf'],
    accentHex: '#0284C7',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['turn pages'], bg: ['завърти', 'ориентация'] },
  },
  {
    id: 'delete-pdf-pages',
    category: 'organize',
    status: 'ready',
    slugs: { en: 'delete-pdf-pages', bg: 'iztrivane-na-stranitsi-ot-pdf' },
    legacyRedirects: [],
    relatedIds: ['extract-pdf-pages', 'organize-pdf', 'split-pdf'],
    accentHex: '#6D28D9',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['remove pages'], bg: ['махни страници', 'изтрий страница'] },
  },
  {
    id: 'organize-pdf',
    category: 'organize',
    status: 'ready',
    slugs: { en: 'organize-pdf', bg: 'podrezhdane-na-stranitsi-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['rotate-pdf', 'delete-pdf-pages', 'extract-pdf-pages', 'merge-pdf'],
    accentHex: '#4338CA',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['reorder pages', 'arrange pdf'], bg: ['пренареждане', 'ред на страници'] },
  },
  {
    id: 'extract-pdf-pages',
    category: 'organize',
    status: 'ready',
    slugs: { en: 'extract-pdf-pages', bg: 'izvlichane-na-stranitsi-ot-pdf' },
    legacyRedirects: [],
    relatedIds: ['split-pdf', 'delete-pdf-pages', 'merge-pdf'],
    accentHex: '#5B21B6',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['extract pages', 'save pages'], bg: ['извади страници'] },
  },
  {
    id: 'pdf-to-png',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-png', bg: 'pdf-v-png' },
    legacyRedirects: [],
    relatedIds: ['pdf-to-jpg', 'jpg-to-pdf', 'pdf-to-text'],
    accentHex: '#C2410C',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['pdf to png image'], bg: ['pdf в png'] },
  },
  {
    id: 'pdf-to-text',
    category: 'convert_from_pdf',
    status: 'ready',
    slugs: { en: 'pdf-to-text', bg: 'pdf-v-tekst' },
    legacyRedirects: ['/pdf-to-text/'],
    relatedIds: ['pdf-to-word', 'extract-pdf-pages'],
    accentHex: '#047857',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['extract text', 'pdf to txt'], bg: ['извлечи текст', 'pdf в txt'] },
  },
  {
    id: 'add-page-numbers',
    category: 'edit',
    status: 'ready',
    slugs: { en: 'add-page-numbers-to-pdf', bg: 'nomerirane-na-stranitsi-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['add-watermark', 'organize-pdf', 'merge-pdf'],
    accentHex: '#0F766E',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['page numbers', 'number pages'], bg: ['номера на страници', 'страница от'] },
  },
  {
    id: 'add-watermark',
    category: 'edit',
    status: 'ready',
    slugs: { en: 'add-watermark-to-pdf', bg: 'voden-znak-v-pdf' },
    legacyRedirects: [],
    relatedIds: ['sign-pdf', 'add-page-numbers', 'flatten-pdf'],
    accentHex: '#0E7490',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['stamp pdf'], bg: ['печат', 'надпис върху pdf'] },
  },
  {
    id: 'crop-pdf',
    category: 'edit',
    status: 'ready',
    slugs: { en: 'crop-pdf', bg: 'izryazvane-na-pdf' },
    legacyRedirects: [],
    relatedIds: ['rotate-pdf', 'organize-pdf'],
    accentHex: '#9A3412',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['trim pdf', 'cut margins'], bg: ['отрежи', 'полета'] },
  },
  {
    id: 'flatten-pdf',
    category: 'edit',
    status: 'ready',
    slugs: { en: 'flatten-pdf', bg: 'izglazhdane-na-pdf' },
    legacyRedirects: [],
    relatedIds: ['sign-pdf', 'remove-metadata', 'grayscale-pdf'],
    accentHex: '#9F1239',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['remove annotations', 'flatten form'], bg: ['премахни анотации', 'форма'] },
  },
  {
    id: 'remove-metadata',
    category: 'edit',
    status: 'ready',
    slugs: { en: 'remove-pdf-metadata', bg: 'premahvane-na-metadanni-ot-pdf' },
    legacyRedirects: [],
    relatedIds: ['flatten-pdf', 'compress-pdf', 'unlock-pdf'],
    accentHex: '#334155',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['strip metadata', 'remove author'], bg: ['изчисти метаданни', 'автор'] },
  },
  {
    id: 'grayscale-pdf',
    category: 'edit',
    status: 'ready',
    slugs: { en: 'grayscale-pdf', bg: 'siv-pdf' },
    legacyRedirects: [],
    relatedIds: ['compress-pdf', 'pdf-to-jpg', 'flatten-pdf'],
    accentHex: '#475569',
    input: 'pdf',
    multiple: false,
    synonyms: { en: ['black and white pdf'], bg: ['черно-бяло', 'сиви страници'] },
  },

];

export function getReadyTools(): ToolRegistryEntry[] {
  return TOOL_REGISTRY.filter((tool) => tool.status === 'ready');
}

export function getToolById(id: string): ToolRegistryEntry | undefined {
  return TOOL_REGISTRY.find((tool) => tool.id === id && tool.status === 'ready');
}

export function getToolBySlug(lang: SupportedLang, slug: string): ToolRegistryEntry | undefined {
  return TOOL_REGISTRY.find((tool) => tool.slugs[lang] === slug && tool.status === 'ready');
}

export function getToolUrl(lang: SupportedLang, tool: ToolRegistryEntry): string {
  return `/${lang}/${tool.slugs[lang]}/`;
}

export function getRelatedTools(tool: ToolRegistryEntry): ToolRegistryEntry[] {
  return tool.relatedIds
    .map((id) => getToolById(id))
    .filter((entry): entry is ToolRegistryEntry => Boolean(entry));
}
