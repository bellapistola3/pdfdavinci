import type { SupportedLang } from '@/lib/tools/registry';

const PAIRS: Record<string, string> = {
  'is-it-safe': 'bezopasno-li-e',
  'which-dpi': 'koi-dpi',
  'pdf-to-word': 'pdf-v-word',
  'pdf-to-text': 'pdf-v-tekst',
  'word-to-pdf-on-your-computer': 'word-v-pdf-na-kompiutara',
};

const EN_GUIDES: Record<string, string[]> = {
  'merge-pdf': ['is-it-safe', 'pdf-to-word', 'pdf-to-text'],
  'split-pdf': ['is-it-safe', 'pdf-to-text', 'which-dpi'],
  'organize-pdf': ['is-it-safe', 'pdf-to-word'],
  'delete-pdf-pages': ['is-it-safe', 'pdf-to-text'],
  'extract-pdf-pages': ['is-it-safe', 'pdf-to-text', 'which-dpi'],
  'rotate-pdf': ['is-it-safe', 'which-dpi'],
  'compress-pdf': ['is-it-safe', 'which-dpi'],
  'pdf-to-jpg': ['which-dpi', 'is-it-safe', 'pdf-to-text'],
  'pdf-to-png': ['which-dpi', 'is-it-safe'],
  'pdf-to-word': ['pdf-to-word', 'pdf-to-text', 'is-it-safe'],
  'pdf-to-text': ['pdf-to-text', 'pdf-to-word', 'is-it-safe'],
  'jpg-to-pdf': ['which-dpi', 'is-it-safe'],
  'word-to-pdf': ['word-to-pdf-on-your-computer', 'pdf-to-word', 'is-it-safe'],
  'add-page-numbers': ['is-it-safe', 'pdf-to-word'],
  'add-watermark': ['is-it-safe', 'pdf-to-word'],
  'sign-pdf': ['is-it-safe', 'pdf-to-word'],
  'crop-pdf': ['which-dpi', 'is-it-safe'],
  'flatten-pdf': ['is-it-safe', 'pdf-to-word'],
  'remove-metadata': ['is-it-safe', 'pdf-to-text'],
  'grayscale-pdf': ['which-dpi', 'is-it-safe'],
  'unlock-pdf': ['is-it-safe', 'pdf-to-word', 'pdf-to-text'],
  'ocr-pdf': ['is-it-safe', 'pdf-to-word', 'pdf-to-text'],
  'excel-to-pdf': ['is-it-safe', 'word-to-pdf-on-your-computer'],
  'pdf-to-excel': ['is-it-safe', 'pdf-to-text', 'pdf-to-word'],
  'powerpoint-to-pdf': ['is-it-safe', 'word-to-pdf-on-your-computer'],
  'html-to-pdf': ['is-it-safe', 'word-to-pdf-on-your-computer'],
};

export function relatedGuideSlugs(lang: SupportedLang, toolId: string): string[] {
  const english = EN_GUIDES[toolId] || ['is-it-safe', 'pdf-to-text'];
  if (lang === 'en') return english;
  return english.map((slug) => PAIRS[slug]).filter(Boolean);
}

export function guideHref(lang: SupportedLang, slug: string): string {
  return lang === 'bg' ? `/bg/ruchovodstva/${slug}/` : `/en/guides/${slug}/`;
}
