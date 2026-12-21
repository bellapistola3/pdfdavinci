export interface Guide {
  lang: 'en' | 'bg';
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  paragraphs: string[];
  relatedHref: string;
  relatedLabel: string;
}

export const GUIDES: Guide[] = [
  {
    lang: 'en',
    slug: 'is-it-safe',
    metaTitle: 'Is an online PDF tool safe to use? | PDFDaVinci',
    metaDescription: 'A practical way to see whether a PDF tool sends your file anywhere. Watch the Network tab while the tool runs, before and after consent.',
    h1: 'Is it safe to use an online PDF tool?',
    relatedHref: '/en/verify/',
    relatedLabel: 'Open the check',
    paragraphs: [
      '“Online” only means the page loaded from a website. It does not tell you whether the file stays on your computer. Some sites send the PDF to a server. This one is built not to.',
      'The check is the same every time. Open developer tools, choose the Network tab, select a file you are willing to use as a test, and run a tool. Look for a request whose size matches the file, or a call to a conversion service.',
      'On PDFDaVinci you should see this site’s own scripts and images. You should not see the PDF leave. Before you accept cookies, you should also not see advertising domains. After you reject them, that stays true.',
      'A quiet Network tab is evidence about this visit, not a medal. It does not prove anything about a different website, and it does not replace reading a file before you share the result.',
      'If a tool asks you to create an account before it will touch the file, that is a separate choice. These tools do not ask for one.',
    ],
  },
  {
    lang: 'bg',
    slug: 'bezopasno-li-e',
    metaTitle: 'Безопасно ли е онлайн PDF инструмент | PDFDaVinci',
    metaDescription: 'Как да видиш дали PDF инструмент изпраща файла някъде. Гледай раздела Network, докато инструментът работи, преди и след съгласието.',
    h1: 'Безопасно ли е да ползваш онлайн PDF инструмент?',
    relatedHref: '/bg/proverka/',
    relatedLabel: 'Отвори проверката',
    paragraphs: [
      '„Онлайн“ значи само, че страницата е дошла от сайт. Не казва дали файлът остава на компютъра. Някои сайтове пращат PDF към сървър. Този е направен да не го прави.',
      'Проверката е една и съща. Отвори инструментите за разработчици, избери Network, посочи файл, който можеш да ползваш за проба, и пусни инструмент. Търси заявка с размера на файла или повикване към чужд конвертор.',
      'В PDFDaVinci трябва да видиш скриптовете и картинките на този сайт. Файлът не бива да тръгва. Преди да приемеш бисквитки не бива да има и рекламни домейни. След отказ това остава така.',
      'Тихият раздел Network е доказателство за това посещение, не значка. Не доказва нищо за друг сайт и не замества прочита на файла, преди да го споделиш.',
      'Ако инструмент поиска профил, преди да пипне файла, това е отделен избор. Тези инструменти не искат профил.',
    ],
  },
  {
    lang: 'en',
    slug: 'which-dpi',
    metaTitle: 'Which resolution for PDF images | PDFDaVinci',
    metaDescription: 'How 72, 150 and 300 dots per inch change the pixel size of an A4 page, and when a lower setting is the practical choice.',
    h1: 'Which resolution for a PDF image?',
    relatedHref: '/en/pdf-to-jpg/',
    relatedLabel: 'Open PDF to JPG',
    paragraphs: [
      'DPI here means how many pixels the tool draws for each inch of the page. An A4 page is about 8.27 by 11.69 inches. At 72 dots per inch that is about 595 by 842 pixels. At 150 it is about 1240 by 1754. At 300 it is 2480 by 3508, unless the page is so large that the browser must shrink the canvas to stay under a safe pixel limit.',
      'Use 72 when you only need a preview or a small attachment. Use 150 for a slide or a web image. Use 300 when a print shop asked for that number. A higher number is a larger zip, and it does not invent detail that was never in the PDF.',
      'The JPG or PNG is stamped with that density so a viewer can read it back. The English and Bulgarian pages share the same control. Pick the pages you need if you do not want the whole file.',
    ],
  },
  {
    lang: 'bg',
    slug: 'koi-dpi',
    metaTitle: 'Коя резолюция за снимка от PDF | PDFDaVinci',
    metaDescription: 'Как 72, 150 и 300 точки на инч променят пикселите на страница A4 и кога по-ниската стойност е практичният избор.',
    h1: 'Коя резолюция за снимка от PDF?',
    relatedHref: '/bg/pdf-v-jpg/',
    relatedLabel: 'Отвори PDF в JPG',
    paragraphs: [
      'DPI тук значи колко пиксела се рисуват за всеки инч от страницата. A4 е около 8,27 на 11,69 инча. При 72 точки на инч това е около 595 на 842 пиксела. При 150 е около 1240 на 1754. При 300 е 2480 на 3508, освен ако страницата е толкова голяма, че браузърът трябва да смали платното.',
      'Ползвай 72 за преглед или малък файл. Ползвай 150 за слайд или картинка в мрежата. Ползвай 300, когато печатарят е поискал това число. По-голямото число прави по-голям zip и не измисля детайл, който го е нямало в PDF.',
      'JPG или PNG получава тази плътност, за да може програма да я прочете. Българската и английската страница имат един и същ избор. Посочи страниците, ако не ти трябва целият файл.',
    ],
  },
  {
    lang: 'en',
    slug: 'pdf-to-word',
    metaTitle: 'What PDF to Word actually produces | PDFDaVinci',
    metaDescription: 'The Word tool writes a real .docx from text the PDF already contains. Scanned pages are not recognized. No credit line is added.',
    h1: 'What to expect from PDF to Word',
    relatedHref: '/en/pdf-to-word/',
    relatedLabel: 'Open PDF to Word',
    paragraphs: [
      'The download is a .docx file, the kind Word and LibreOffice open as a document, not a renamed web page. Text that the PDF exposes is written into paragraphs. You can also choose to embed a picture of each page when the layout matters more than flowing text.',
      'A scan is a photograph of paper. This tool does not read photographs. If copy-and-paste in your PDF viewer already gives you nothing, Word will not invent the words. That needs OCR, which is not offered here.',
      'Tables and headings are a best effort from the positions of the text. A complex brochure will not become a perfect document. Check the .docx before you send it.',
      'The file does not start with a line naming this site. If you see one, it was already in the PDF.',
    ],
  },
  {
    lang: 'bg',
    slug: 'pdf-v-word',
    metaTitle: 'Какво прави PDF в Word | PDFDaVinci',
    metaDescription: 'Инструментът записва истински .docx от текста, който PDF вече съдържа. Сканирани страници не се разпознават. Няма добавен ред с името на сайта.',
    h1: 'Какво да очакваш от PDF в Word',
    relatedHref: '/bg/pdf-v-word/',
    relatedLabel: 'Отвори PDF в Word',
    paragraphs: [
      'Сваленият файл е .docx — документ, който Word и LibreOffice отварят, а не преименувана уеб страница. Текстът, който PDF показва, влиза в абзаци. Можеш и да вградиш снимка на всяка страница, когато подредбата е по-важна от течащия текст.',
      'Сканът е снимка на хартия. Този инструмент не чете снимки. Ако копирането от PDF четеца вече не дава думи, Word няма да ги измисли. За това трябва OCR, а тук го няма.',
      'Таблиците и заглавията са опит по местата на текста. Сложна брошура няма да стане безупречен документ. Прегледай .docx файла, преди да го пратиш.',
      'Файлът не започва с ред, който назовава този сайт. Ако видиш такъв, той вече е бил в PDF.',
    ],
  },
  {
    lang: 'en',
    slug: 'pdf-to-text',
    metaTitle: 'Extract text from a PDF | PDFDaVinci',
    metaDescription: 'How text extraction treats punctuation, paragraphs and scans, and what a .txt file from this tool contains.',
    h1: 'Extract text from a PDF',
    relatedHref: '/en/pdf-to-text/',
    relatedLabel: 'Open PDF to text',
    paragraphs: [
      'The tool reads the text layer and writes UTF-8. Words and the punctuation that belongs to them stay together, so you should not see a space before a comma or an exclamation mark that the PDF stored as a separate glyph.',
      'A page with no text layer produces little or nothing. That is a scan, not a failure of the copy button. Use PDF to JPG if you need the picture, not the words.',
      'You can copy the text or download a .txt file. Page separators are optional in the sense that the file marks pages so you can see where one ended.',
    ],
  },
  {
    lang: 'bg',
    slug: 'pdf-v-tekst',
    metaTitle: 'Извличане на текст от PDF | PDFDaVinci',
    metaDescription: 'Как извличането държи пунктуацията и абзаците и какво съдържа .txt файлът от този инструмент.',
    h1: 'Извличане на текст от PDF',
    relatedHref: '/bg/pdf-v-tekst/',
    relatedLabel: 'Отвори PDF в текст',
    paragraphs: [
      'Инструментът чете текстовия слой и записва UTF-8. Думите и пунктуацията до тях остават заедно, така че не бива да виждаш интервал преди запетая или удивителна, която PDF е пазил като отделен знак.',
      'Страница без текстов слой дава малко или нищо. Това е скан, не повреда на бутона за копиране. Ползвай PDF в JPG, ако ти трябва картината, а не думите.',
      'Можеш да копираш текста или да свалиш .txt. Файлът отбелязва страниците, за да се вижда къде свършва едната.',
    ],
  },
  {
    lang: 'en',
    slug: 'word-to-pdf-on-your-computer',
    metaTitle: 'Turn Word into PDF on your computer | PDFDaVinci',
    metaDescription: 'This site does not convert Word to PDF. Use the print or export command in Word or LibreOffice so the file never needs a website.',
    h1: 'Turn a Word file into a PDF on your computer',
    relatedHref: '/en/pdf-to-word/',
    relatedLabel: 'PDF to Word, the other direction',
    paragraphs: [
      'PDFDaVinci does not offer Word to PDF. A weak conversion would mislead people who need a faithful file, so the tool is not listed.',
      'In Microsoft Word, choose File, then Export or Save as PDF. In LibreOffice Writer, choose Export as PDF. The program on your computer does the work, and the document does not need to be sent to this site.',
      'The other direction, PDF to Word, is available when the PDF already contains text. It is a different job.',
    ],
  },
  {
    lang: 'bg',
    slug: 'word-v-pdf-na-kompiutara',
    metaTitle: 'От Word към PDF на компютъра | PDFDaVinci',
    metaDescription: 'Този сайт не превръща Word в PDF. Ползвай печата или експорта в Word или LibreOffice, за да не минава файлът през сайт.',
    h1: 'Направи PDF от Word на компютъра си',
    relatedHref: '/bg/pdf-v-word/',
    relatedLabel: 'PDF в Word, обратната посока',
    paragraphs: [
      'PDFDaVinci не предлага Word към PDF. Слабо преобразуване би подвело човек, който иска верен файл, затова инструментът го няма в списъка.',
      'В Microsoft Word избери Файл, после Експорт или Запиши като PDF. В LibreOffice Writer избери Експорт като PDF. Програмата на компютъра върши работата и документът не трябва да идва на този сайт.',
      'Обратната посока, PDF в Word, е налична, когато в PDF вече има текст. Това е друга задача.',
    ],
  },
];

export function guidesFor(lang: 'en' | 'bg'): Guide[] {
  return GUIDES.filter((guide) => guide.lang === lang);
}

const GUIDE_PAIRS: Record<string, string> = {
  'is-it-safe': 'bezopasno-li-e',
  'which-dpi': 'koi-dpi',
  'pdf-to-word': 'pdf-v-word',
  'pdf-to-text': 'pdf-v-tekst',
  'word-to-pdf-on-your-computer': 'word-v-pdf-na-kompiutara',
};

const GUIDE_PAIRS_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(GUIDE_PAIRS).map(([en, bg]) => [bg, en])
);

export function guideBySlug(lang: 'en' | 'bg', slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.lang === lang && guide.slug === slug);
}

export function pairedGuide(guide: Guide): Guide | undefined {
  const otherSlug = guide.lang === 'en' ? GUIDE_PAIRS[guide.slug] : GUIDE_PAIRS_REVERSE[guide.slug];
  if (!otherSlug) return undefined;
  return guideBySlug(guide.lang === 'en' ? 'bg' : 'en', otherSlug);
}
