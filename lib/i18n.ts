import en from '@/messages/en.json';
import bg from '@/messages/bg.json';
import type { SupportedLang } from '@/lib/tools/registry';

export type Dictionary = typeof en;

const DICTIONARIES: Record<SupportedLang, Dictionary> = {
  en,
  bg,
};

export function getDictionary(lang: SupportedLang): Dictionary {
  return DICTIONARIES[lang] || DICTIONARIES.en;
}
