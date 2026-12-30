import type { SupportedLang } from '@/lib/tools/registry';
import { guidesFor } from '@/lib/content/guides';

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const HOME_FAQ: Record<SupportedLang, FaqItem[]> = {
  en: [
    { q: 'Do you receive my PDF?', a: 'No. The file is read in your browser. You can confirm that in the Network tab while a tool runs.' },
    { q: 'Is an account required?', a: 'No. There is nothing to sign in to.' },
    { q: 'What does it cost?', a: 'The tools are free. Advertising may appear after you allow it, below the download button and in guides.' },
    { q: 'Will every PDF become an editable Word file?', a: 'Only when the PDF already has a text layer. Scanned pages are not recognized here.' },
    { q: 'Can I unlock a PDF if I forgot the password?', a: 'No. The unlock tool only continues when you already know the password, or when the file opens without one.' },
    { q: 'What if the file is very large?', a: 'Work happens on your device. Above about 200 MB we warn you, because the tab can run out of memory.' },
  ],
  bg: [
    { q: 'Получавате ли PDF файла ми?', a: 'Не. Файлът се чете в браузъра ти. Можеш да го видиш в раздела Network, докато инструментът работи.' },
    { q: 'Трябва ли профил?', a: 'Не. Няма вход.' },
    { q: 'Колко струва?', a: 'Инструментите са безплатни. Реклама може да се появи след съгласие, под бутона за изтегляне и в ръководствата.' },
    { q: 'Всеки PDF ли става на Word за редакция?', a: 'Само ако в PDF вече има текстов слой. Сканирани страници не се разпознават тук.' },
    { q: 'Мога ли да отключа PDF, ако съм забравил паролата?', a: 'Не. Инструментът продължава само ако вече знаеш паролата или файлът се отваря без такава.' },
    { q: 'Какво става с много голям файл?', a: 'Работата е на твоето устройство. Над около 200 MB предупреждаваме, защото разделът може да остане без памет.' },
  ],
};

export function faqPath(lang: SupportedLang): string {
  return lang === 'bg' ? '/bg/chesto-zadavani-vaprosi/' : '/en/faq/';
}

export function faqGroups(lang: SupportedLang): FaqGroup[] {
  const general: FaqGroup = {
    id: 'general',
    title: lang === 'bg' ? 'Общи въпроси' : 'General questions',
    items: HOME_FAQ[lang],
  };
  const fromGuides = guidesFor(lang).map((guide) => ({
    id: guide.slug,
    title: guide.h1,
    items: guide.faq,
  }));
  return [general, ...fromGuides];
}

export function faqItems(lang: SupportedLang): FaqItem[] {
  return faqGroups(lang).flatMap((group) => group.items);
}
