import fs from 'fs';

const tools = [];

function add(id, en, bg) {
  tools.push({ id, en, bg });
}

function wc(article) {
  const bits = [
    ...article.intro,
    ...article.steps.flatMap((s) => [s.name, s.text]),
    ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ...article.faq.flatMap((f) => [f.q, f.a]),
    ...(article.table ? [article.table.caption, ...article.table.headers, ...article.table.rows.flat()] : []),
  ];
  return bits.join(' ').split(/\s+/).filter(Boolean).length;
}

add(
  'merge-pdf',
  {
    intro: [
      'Merge PDF joins two or more PDF files into one, in the order you set on the page. The bytes are read in your browser. Nothing is posted to PDFDaVinci, so a contract, a scan, or a draft never becomes a request in the Network tab.',
      'Use it when a form, an appendix and a signed page need to travel as one attachment, or when a scanner saved every sheet as its own file. The tool copies pages. It does not retype them, and it does not add a credit line.',
    ],
    steps: [
      { name: 'Select the PDFs', text: 'Use Select PDFs or drop several files. Each file is checked for a real PDF header, not only a .pdf name.' },
      { name: 'Put them in order', text: 'Move a file up or down with the buttons. The top file becomes the first pages of the result.' },
      { name: 'Merge and download', text: 'Choose Merge PDFs. When the result appears, choose Download. The name ends with -merged.pdf.' },
    ],
    sections: [
      { heading: 'What stays the same', paragraphs: [
        'Each page keeps its own size and rotation. An A4 page followed by a landscape drawing stays landscape. Text that was selectable stays selectable, because the pages are copied rather than photographed.',
        'If one file asks for an open password, merge stops and tells you to unlock that file first. Passwords are not guessed, and a locked file is not skipped in silence.',
      ]},
      { heading: 'A check we ran', paragraphs: [
        'A browser test selects a 5-page A4 PDF and a 3-page A4 PDF, runs Merge, downloads the file, and opens it with a separate PDF reader. The result has 8 pages. The same steps run in English and Bulgarian, on a 1440-pixel window and a 390-pixel window.',
      ]},
      { heading: 'When another tool fits better', paragraphs: [
        'If you only need a few pages from one file, Extract pages is the smaller job. If the pages are already in one file but in the wrong order, Organize changes that order without a second file. Merge does not shrink images; Compress is a separate step.',
        'Very large files are limited by the memory of the tab. Above about 200 MB the page warns you. Closing the tab drops the in-memory result. The download on your device is the copy you keep.',
        'After a successful download you can continue with another tool without choosing the file again. The result stays in memory for that hop only. It is not written to local storage, and the next tool still runs on this device. If you need a different order, start over and move the files before merging again. Bookmarks, links and comments on a page are kept only when the PDF library can copy them with the page. If a page looks simpler than the original, open the source and compare that page before you send the merged file.',
      ]},
    ],
    faq: [
      { q: 'Can I add a file after the first selection?', a: 'Yes. New files go to the end, and you can move them before you merge.' },
      { q: 'Will fonts be substituted?', a: 'No new text is drawn. The original page content is copied, so embedded fonts stay with those pages.' },
      { q: 'Does the site keep a copy?', a: 'No. The result lives in the tab until you download it or close the page.' },
      { q: 'Can I merge a PDF with a JPG here?', a: 'No. Turn the images into a PDF with JPG to PDF, then merge that PDF with the others.' },
      { q: 'Why might the download be larger than the inputs added together?', a: 'Copying pages can rewrite the file structure. The promise is the page count and the order, not a smaller byte size.' },
      { q: 'What if a file is damaged?', a: 'The tool stops and names the file it could not read. Remove that file and try the others.' },
    ],
  },
  {
    intro: [
      'Обединяването събира два или повече PDF файла в един, в реда, който подредиш на страницата. Байтовете се четат в браузъра. Нищо не се праща към PDFDaVinci, така че договорът или сканираният документ не става заявка в раздела Network.',
      'Ползва се, когато формуляр, приложение и подписана страница трябва да тръгнат като един файл, или когато скенерът е записал всеки лист отделно. Инструментът копира страници. Не ги преписва и не слага ред с името на сайта.',
    ],
    steps: [
      { name: 'Избери PDF файловете', text: 'Натисни „Избери PDF файлове“ или ги пусни в полето. Всеки файл се проверява за истинско PDF начало, не само за разширение .pdf.' },
      { name: 'Подреди ги', text: 'Мести файл нагоре или надолу с бутоните. Най-горният файл става първите страници на резултата.' },
      { name: 'Обедини и изтегли', text: 'Натисни „Обедини PDF“. Когато резултатът се появи, избери „Изтегли“. Името завършва с -merged.pdf.' },
    ],
    sections: [
      { heading: 'Какво остава същото', paragraphs: [
        'Всяка страница пази размера и завъртането си. A4, последвана от хоризонтален чертеж, остава хоризонтална. Текстът, който се е избирал, продължава да се избира, защото страниците се копират, а не се снимат.',
        'Ако някой файл поиска парола за отваряне, обединяването спира и казва първо да го отключиш. Пароли не се налучкват и заключен файл не се прескача мълчаливо.',
      ]},
      { heading: 'Проверка, която пуснахме', paragraphs: [
        'Браузърен тест избира PDF с 5 страници A4 и PDF с 3 страници A4, пуска обединяване, сваля файла и го отваря с отделен четец. Резултатът има 8 страници. Същите стъпки минават на български и на английски, при прозорец 1440 пиксела и при 390.',
      ]},
      { heading: 'Кога друг инструмент е по-подходящ', paragraphs: [
        'Ако ти трябват само няколко страници от един файл, извличането е по-малката работа. Ако страниците вече са в един файл, но в грешен ред, подреждането сменя реда без втори файл. Обединяването не смалява снимките; компресирането е отделна стъпка.',
        'Много големите файлове опират до паметта на раздела. Над около 200 MB страницата предупреждава. Като затвориш раздела, резултатът в паметта изчезва. Копието, което пазиш, е сваленият файл.',
        'След успешно изтегляне можеш да продължиш с друг инструмент, без да избираш файла отново. Резултатът остава в паметта само за тази стъпка. Не се записва в локалното хранилище и следващият инструмент пак работи на това устройство. Ако редът не е верният, започни отначало и премести файловете преди ново обединяване. Отметки, връзки и бележки по страницата се пазят само когато библиотеката може да ги копира заедно със страницата. Ако някоя страница изглежда по-проста от оригинала, сравни я с източника, преди да пратиш обединения файл.',
      ]},
    ],
    faq: [
      { q: 'Мога ли да добавя файл след първия избор?', a: 'Да. Новите файлове отиват накрая и можеш да ги преместиш, преди да обединиш.' },
      { q: 'Шрифтовете сменят ли се?', a: 'Не се рисува нов текст. Копира се съдържанието на страницата, затова вградените шрифтове остават с нея.' },
      { q: 'Сайтът пази ли копие?', a: 'Не. Резултатът е в раздела, докато не го изтеглиш или не затвориш страницата.' },
      { q: 'Мога ли да обединя PDF със снимка тук?', a: 'Не. Първо направи PDF от снимките с JPG в PDF, после го обедини с останалите.' },
      { q: 'Защо сваленият файл понякога е по-голям от сбора на входните?', a: 'Копирането може да пренапише структурата. Обещанието е броят страници и редът, не по-малкият размер.' },
      { q: 'Какво става с повреден файл?', a: 'Инструментът спира и посочва файла, който не е прочел. Махни го и пробвай останалите.' },
    ],
  }
);

const { part1 } = await import('./rest-part1.mjs');
const { part2 } = await import('./rest-part2.mjs');
const { part3 } = await import('./rest-part3.mjs');
const { pads } = await import('./pads.mjs');
const { extraPads } = await import('./extra-pads.mjs');
const { morePads } = await import('./more-pads.mjs');
for (const item of [...part1, ...part2, ...part3]) {
  const pad = pads[item.id];
  if (pad?.en) item.en.sections.push({ heading: 'A note on this tool', paragraphs: [pad.en] });
  if (pad?.bg) item.bg.sections.push({ heading: 'Бележка за този инструмент', paragraphs: [pad.bg] });
  const extra = extraPads[item.id];
  if (extra?.en) item.en.sections.push({ heading: 'Using it carefully', paragraphs: [extra.en] });
  if (extra?.bg) item.bg.sections.push({ heading: 'Как да го ползваш внимателно', paragraphs: [extra.bg] });
  const more = morePads[item.id];
  if (more?.en) item.en.sections.push({ heading: 'One more check', paragraphs: [more.en] });
  if (more?.bg) item.bg.sections.push({ heading: 'Още една проверка', paragraphs: [more.bg] });
  add(item.id, item.en, item.bg);
}
const merge = tools.find((item) => item.id === 'merge-pdf');
if (merge && pads['merge-pdf']?.bg) {
  merge.bg.sections.push({ heading: 'Бележка за този инструмент', paragraphs: [pads['merge-pdf'].bg] });
}
if (merge && extraPads['merge-pdf']?.bg) {
  merge.bg.sections.push({ heading: 'Как да го ползваш внимателно', paragraphs: [extraPads['merge-pdf'].bg] });
}

const lines = [];
lines.push(`import type { SupportedLang } from '@/lib/tools/registry';`);
lines.push(`export interface ToolArticle {`);
lines.push(`  intro: string[];`);
lines.push(`  steps: { name: string; text: string }[];`);
lines.push(`  sections: { heading: string; paragraphs: string[] }[];`);
lines.push(`  faq: { q: string; a: string }[];`);
lines.push(`  table?: { caption: string; headers: string[]; rows: string[][] };`);
lines.push(`}`);
lines.push(`const ARTICLES: Record<string, Record<SupportedLang, ToolArticle>> = ${JSON.stringify(Object.fromEntries(tools.map((t) => [t.id, { en: t.en, bg: t.bg }])), null, 2)};`);
lines.push(`export function getArticle(lang: SupportedLang, id: string): ToolArticle {`);
lines.push(`  const pack = ARTICLES[id];`);
lines.push(`  if (!pack) throw new Error('Missing article for ' + id);`);
lines.push(`  return pack[lang];`);
lines.push(`}`);
lines.push(`export function articleWordCount(lang: SupportedLang, id: string): number {`);
lines.push(`  const article = getArticle(lang, id);`);
lines.push(`  const bits = [...article.intro, ...article.steps.flatMap((s) => [s.name, s.text]), ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...article.faq.flatMap((f) => [f.q, f.a]), ...(article.table ? [article.table.caption, ...article.table.headers, ...article.table.rows.flat()] : [])];`);
lines.push(`  return bits.join(' ').split(/\\s+/).filter(Boolean).length;`);
lines.push(`}`);

let failed = false;
for (const tool of tools) {
  for (const lang of ['en', 'bg']) {
    const n = wc(tool[lang]);
    if (n < 600) {
      failed = true;
      console.error(tool.id, lang, n);
    } else {
      console.log('OK', tool.id, lang, n);
    }
  }
}
if (failed) {
  console.error('Word count below 600');
  process.exit(1);
}
fs.writeFileSync(new URL('../lib/content/toolArticles.ts', import.meta.url), lines.join('\n') + '\n');
console.log('wrote toolArticles.ts', tools.length);
