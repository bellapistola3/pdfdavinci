export interface Guide {
  lang: 'en' | 'bg';
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  paragraphs: string[];
  sections: { heading: string; paragraphs: string[] }[];
  faq: { q: string; a: string }[];
  toolsMentioned: { href: string; label: string }[];
  relatedHref: string;
  relatedLabel: string;
  datePublished: string;
  dateModified: string;
}

const PUBLISHED = '2026-12-14';
const MODIFIED = '2026-12-23';

export const GUIDES: Guide[] = [
  {
    lang: 'en',
    slug: 'is-it-safe',
    metaTitle: 'Is an online PDF tool safe to use? | PDFDaVinci',
    metaDescription: 'A practical way to see whether a PDF tool sends your file anywhere. Watch the Network tab while the tool runs, before and after consent.',
    h1: 'Is it safe to use an online PDF tool?',
    relatedHref: '/en/verify/',
    relatedLabel: 'Open the check',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      '“Online” only means the page loaded from a website. It does not tell you whether the file stays on your computer. Some sites send the PDF to a server. This one is built not to. The useful question is not the marketing line on the home page. It is what the browser actually does after you choose a file.',
      'A contract, a payslip, a scan of an identity page, or a draft with comments can all sit in a PDF. If that file is posted to a conversion service, a copy now exists somewhere you do not control. Browser-local tools avoid that hop. They still run inside a website, so you should check the claim instead of trusting it.',
    ],
    sections: [
      {
        heading: 'How to check a tool in the Network tab',
        paragraphs: [
          'Open the page in Chrome, Edge or Firefox. Open developer tools and choose the Network tab. You can filter by Fetch/XHR if the list is busy. Select a small PDF you are willing to use as a test, then run the tool and watch the request list while the result appears.',
          'Look for a request whose size is close to the file, a multipart form post, or a call to a conversion host you do not recognise. On PDFDaVinci you should see this site’s own scripts, fonts and images. You should not see the PDF leave. The Verify page walks through the same steps with screenshots of what to look for.',
          'Repeat the check twice: once before you answer the consent banner, and once after you reject ads and analytics. Before consent, advertising domains should stay absent. After reject, that stays true. After accept, ad or analytics requests may appear, and they still should not contain the file.',
        ],
      },
      {
        heading: 'What a quiet Network tab does and does not prove',
        paragraphs: [
          'A quiet Network tab is evidence about this visit, on this browser, with this file. It is not a certificate, and it does not describe a different website. It also does not replace reading the result before you share it. A tool can keep the file local and still produce a weaker conversion than you hoped.',
          'The host that serves the static pages may keep ordinary connection logs: IP address, user agent, URL and time. That is separate from the PDF bytes. The tools do not write file names or extracted text into those logs. If you need the host’s retention details, ask the host.',
        ],
      },
      {
        heading: 'Practical habits before you process a sensitive file',
        paragraphs: [
          'Use a test file first if the document is confidential. Confirm the Network tab, then run the real file. Close the tab when you finish: the in-memory result is gone, and the download on your device is the copy you keep. Do not email the confidential PDF to support; the tools never needed the file to leave the browser.',
          'If a site asks you to create an account before it will touch the file, that is a separate choice. These tools do not ask for one. If a site asks you to wait for an email with a download link, the file has almost certainly left your machine.',
          'Unlock PDF only with a password you are allowed to use. The tool does not guess passwords. Remove metadata if a file still carries an author name you do not want to send onward. Flatten a form if you need annotations baked into the page before you share it.',
        ],
      },
      {
        heading: 'When a local tool is the wrong choice',
        paragraphs: [
          'A scan with no text layer will not become searchable Word or plain text here, because OCR is not offered. A very large file can exhaust the memory of the tab; the page warns above about 200 MB. A damaged PDF may stop with an error instead of a partial result. In those cases the honest outcome is to stop, not to send the file to an unknown converter.',
          'If you need a qualified electronic signature, a visual name on the last page is not that. If you need a guaranteed archival PDF/A conversion, this site does not claim that either. Use the tool that matches the job, and keep a copy of the original.',
        ],
      },
    ],
    faq: [
      { q: 'Does “runs in the browser” mean the site never loads anything?', a: 'No. The page still loads its own scripts, fonts and images. The check is whether your PDF is among the requests.' },
      { q: 'Should I accept cookies before I test?', a: 'Test once before you choose, and once after Reject. Advertising requests after Accept still should not contain the file.' },
      { q: 'Can I send a confidential PDF to support?', a: 'No. Write to support with a description of the problem. Do not attach the confidential file.' },
      { q: 'Is a visual signature a qualified electronic signature?', a: 'No. Sign PDF places a typed name. It is not a qualified electronic signature.' },
    ],
    toolsMentioned: [
      { href: '/en/verify/', label: 'Check that files stay in the browser' },
      { href: '/en/unlock-pdf/', label: 'Unlock PDF' },
      { href: '/en/remove-pdf-metadata/', label: 'Remove PDF metadata' },
      { href: '/en/flatten-pdf/', label: 'Flatten PDF' },
      { href: '/en/sign-pdf/', label: 'Sign PDF' },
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
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      '„Онлайн“ значи само, че страницата е дошла от сайт. Не казва дали файлът остава на компютъра. Някои сайтове пращат PDF към сървър. Този е направен да не го прави. Полезният въпрос не е редът на началната страница, а какво прави браузърът, след като избереш файл.',
      'Договор, фиш за заплата, скан на документ или чернова с бележки могат да стоят в PDF. Ако файлът тръгне към услуга за конвертиране, вече има копие, което не контролираш. Инструментите в браузъра избягват тази стъпка. Пак работят в сайт, затова твърдението трябва да се провери, а не само да се повярва.',
    ],
    sections: [
      {
        heading: 'Как да провериш инструмент в раздела Network',
        paragraphs: [
          'Отвори страницата в Chrome, Edge или Firefox. Отвори инструментите за разработчици и избери Network. Можеш да филтрираш по Fetch/XHR, ако списъкът е натоварен. Посочи малък PDF, който можеш да ползваш за проба, пусни инструмента и гледай заявките, докато резултатът се появи.',
          'Търси заявка с размер близък до файла, изпращане на формуляр или повикване към непознат конвертор. В PDFDaVinci трябва да видиш скриптовете, шрифтовете и картинките на този сайт. Файлът не бива да тръгва. Страницата Проверка описва същите стъпки.',
          'Повтори проверката два пъти: веднъж преди да отговориш на банера за съгласие и веднъж след отказ на реклами и статистика. Преди съгласие рекламните домейни трябва да липсват. След отказ това остава така. След приемане може да се появят заявки за реклама или статистика, но и те не трябва да съдържат файла.',
        ],
      },
      {
        heading: 'Какво доказва тихият раздел Network и какво не',
        paragraphs: [
          'Тихият раздел Network е доказателство за това посещение, в този браузър, с този файл. Не е сертификат и не описва друг сайт. Не замества и прочита на резултата, преди да го споделиш. Инструментът може да пази файла локално и пак да даде по-слабо преобразуване от очакваното.',
          'Хостът, който сервира статичните страници, може да пази обичайни логове: IP адрес, браузър, адрес на страницата и час. Това е отделно от байтовете на PDF. Инструментите не записват имена на файлове или извлечен текст в тези логове.',
        ],
      },
      {
        heading: 'Практични навици преди поверителен файл',
        paragraphs: [
          'Първо ползвай пробен файл, ако документът е поверителен. Потвърди Network, после пусни истинския файл. Затвори раздела, когато приключиш: резултатът в паметта изчезва, а сваленият файл е копието, което пазиш. Не пращай поверителния PDF на поддръжката; инструментите не искат файлът да напуска браузъра.',
          'Ако сайт поиска профил, преди да пипне файла, това е отделен избор. Тези инструменти не искат профил. Ако сайт поиска да чакаш писмо с връзка за сваляне, файлът почти сигурно е напуснал устройството.',
          'Отключвай PDF само с парола, която имаш право да ползваш. Инструментът не налучква пароли. Премахни метаданните, ако файлът още носи име на автор, което не искаш да пращаш нататък. Изглади формуляр, ако анотациите трябва да останат върху страницата, преди да я споделиш.',
        ],
      },
      {
        heading: 'Кога локалният инструмент не е верният избор',
        paragraphs: [
          'Скан без текстов слой няма да стане Word или обикновен текст тук, защото OCR не се предлага. Много голям файл може да изчерпи паметта на раздела; страницата предупреждава над около 200 MB. Повреден PDF може да спре с грешка вместо с частичен резултат. Тогава честният изход е да спреш, а не да пратиш файла към непознат конвертор.',
          'Ако ти трябва квалифициран електронен подпис, написаното име на последната страница не е това. Ако ти трябва гарантиран архивен PDF/A, сайтът не твърди и това. Ползвай инструмента, който отговаря на задачата, и пази копие на оригинала.',
          'Преди да споделиш резултата, отвори го в отделен четец и сравни първата и последната страница с оригинала. Ако инструментът е махнал страници, завъртял е лист или е изчистил метаданни, това трябва да се вижда веднага. Ако нещо липсва, не пращай файла; пусни инструмента отново с копие, не с единствения оригинал.',
          'Работи с копие, когато документът е важен. Така грешна стъпка не унищожава единствения файл. След успешна проверка можеш да продължиш с друг инструмент в същия браузър. Резултатът се подава само в паметта на раздела и изчезва при презареждане.',
        ],
      },
    ],
    faq: [
      { q: '„Работи в браузъра“ значи ли, че сайтът нищо не зарежда?', a: 'Не. Страницата пак зарежда своите скриптове, шрифтове и картинки. Проверката е дали твоят PDF е сред заявките.' },
      { q: 'Трябва ли да приема бисквитки, преди да тествам?', a: 'Тествай веднъж преди избора и веднъж след отказ. Рекламните заявки след приемане пак не трябва да съдържат файла.' },
      { q: 'Мога ли да пратя поверителен PDF на поддръжката?', a: 'Не. Пиши с описание на проблема. Не прикачвай поверителния файл.' },
      { q: 'Визуалният подпис квалифициран електронен подпис ли е?', a: 'Не. Подписването слага написано име. Това не е квалифициран електронен подпис.' },
    ],
    toolsMentioned: [
      { href: '/bg/proverka/', label: 'Провери, че файлът остава в браузъра' },
      { href: '/bg/otklyuchvane-na-pdf/', label: 'Отключване на PDF' },
      { href: '/bg/premahvane-na-metadanni-ot-pdf/', label: 'Премахване на метаданни' },
      { href: '/bg/izglazhdane-na-pdf/', label: 'Изглаждане на PDF' },
      { href: '/bg/podpisvane-na-pdf/', label: 'Подписване на PDF' },
    ],
  },
  {
    lang: 'en',
    slug: 'which-dpi',
    metaTitle: 'Which Resolution for PDF Images – 72 to 300 DPI | PDFDaVinci',
    metaDescription: 'How 72, 150 and 300 dots per inch change the pixel size of an A4 page, and when a lower setting is the practical choice.',
    h1: 'Which resolution for a PDF image?',
    relatedHref: '/en/pdf-to-jpg/',
    relatedLabel: 'Open PDF to JPG',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'DPI here means how many pixels the tool draws for each inch of the page. An A4 page is about 8.27 by 11.69 inches. At 72 dots per inch that is about 595 by 842 pixels. At 150 it is about 1240 by 1754. At 300 it is 2480 by 3508, unless the page is so large that the browser must shrink the canvas to stay under a safe pixel limit.',
      'A higher number is a larger zip, and it does not invent detail that was never in the PDF. If the source is a low-resolution scan, 300 DPI only stores a bigger picture of the same blur. Pick the number that matches the next step: a preview, a slide, a web image, or a print shop.',
    ],
    sections: [
      {
        heading: 'Step by step: export pages at the right DPI',
        paragraphs: [
          'Open PDF to JPG or PDF to PNG. Choose the file. If you only need a few pages, type a range such as 1-3 or 5 so the zip stays small. Pick 72, 150 or 300. Run the tool and download the zip. Open one image and check that small text is readable at the size you will actually use.',
          'JPG is the usual choice for photographs and mixed pages. PNG is the better choice when you need sharp lines, screenshots, or a transparent-looking diagram on a white page. Both tools can switch format. The English and Bulgarian pages share the same DPI control.',
        ],
      },
      {
        heading: 'When 72, 150 or 300 is the practical choice',
        paragraphs: [
          'Use 72 when you only need a preview, a thumbnail, or a small attachment. The file stays light, and a phone can open the zip without strain. Use 150 for a slide, a web image, or a page you will read on a laptop. Text is usually clear enough, and the zip is still manageable for a short document.',
          'Use 300 when a print shop asked for that number, or when you will crop a small region and still need readable type. A 20-page file at 300 DPI is a large download. If the tab becomes slow, export fewer pages, or drop to 150 and check the result before you send it.',
        ],
      },
      {
        heading: 'What the number does not change',
        paragraphs: [
          'DPI does not add OCR. A scan stays a picture. DPI does not repair a blurry source. It also does not change the PDF itself; the original file stays on your device. The JPG or PNG is stamped with the chosen density so a viewer can read it back.',
          'If you later need those images as a PDF again, JPG to PDF can place them on A4, Letter, or a page fitted to the picture. Compress PDF is a separate step if the rebuilt file is heavier than you want. Grayscale PDF redraws pages as gray images at 72 DPI and is a different job from a colour export.',
        ],
      },
      {
        heading: 'On a phone and in a zip',
        paragraphs: [
          'On a phone, start with 72 or 150. A 300 DPI export of many pages can fill memory and make the tab reload. Download the zip, then share only the images you need. If a portal asks for one JPG, export that page alone instead of the whole document.',
          'Name the zip after the job, not after a private file name you do not want in a shared folder. The tools do not send the images to PDFDaVinci. The copy you keep is the download.',
          'If a page is landscape, the image stays landscape. Check one landscape page before you send a mixed file to a printer. If the zip is too large for email, drop to 150 DPI or export fewer pages rather than compressing the pictures twice and losing more detail.',
          'Keep the original PDF. The images are a working copy for slides, portals and print. When the job is done, you can delete the zip from a shared folder so page pictures of a private document do not linger.',
        ],
      },
    ],
    faq: [
      { q: 'Does 300 DPI make a blurry scan sharp?', a: 'No. It stores more pixels of the same source. Detail that was never in the PDF does not appear.' },
      { q: 'Should I use JPG or PNG?', a: 'JPG is smaller for photos and mixed pages. PNG keeps sharp lines and screenshots cleaner.' },
      { q: 'Can I export only some pages?', a: 'Yes. Type a range so the zip contains only the pages you need.' },
      { q: 'Will the original PDF change?', a: 'No. The tool writes new images. The PDF you selected stays as it was.' },
    ],
    toolsMentioned: [
      { href: '/en/pdf-to-jpg/', label: 'PDF to JPG' },
      { href: '/en/pdf-to-png/', label: 'PDF to PNG' },
      { href: '/en/jpg-to-pdf/', label: 'JPG to PDF' },
      { href: '/en/compress-pdf/', label: 'Compress PDF' },
      { href: '/en/grayscale-pdf/', label: 'Grayscale PDF' },
    ],
  },
  {
    lang: 'bg',
    slug: 'koi-dpi',
    metaTitle: 'Коя резолюция за снимка от PDF – 72 до 300 DPI | PDFDaVinci',
    metaDescription: 'Как 72, 150 и 300 точки на инч променят пикселите на страница A4 и кога по-ниската стойност е практичният избор в браузъра. Безплатно, без качване.',
    h1: 'Коя резолюция за снимка от PDF?',
    relatedHref: '/bg/pdf-v-jpg/',
    relatedLabel: 'Отвори PDF в JPG',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'DPI тук значи колко пиксела се рисуват за всеки инч от страницата. A4 е около 8,27 на 11,69 инча. При 72 точки на инч това е около 595 на 842 пиксела. При 150 е около 1240 на 1754. При 300 е 2480 на 3508, освен ако страницата е толкова голяма, че браузърът трябва да смали платното.',
      'По-голямото число прави по-голям zip и не измисля детайл, който го е нямало в PDF. Ако източникът е слаб скан, 300 DPI само пази по-голяма снимка на същото размазване. Избери числото според следващата стъпка: преглед, слайд, картинка в мрежата или печат.',
    ],
    sections: [
      {
        heading: 'Стъпка по стъпка: изнеси страниците с вярното DPI',
        paragraphs: [
          'Отвори PDF в JPG или PDF в PNG. Избери файла. Ако ти трябват само няколко страници, напиши диапазон като 1-3 или 5, за да остане zip малък. Избери 72, 150 или 300. Пусни инструмента и свали zip. Отвори една снимка и виж дали дребният текст се чете в размера, който реално ще ползваш.',
          'JPG е обичайният избор за снимки и смесени страници. PNG е по-добър при остри линии, екранни снимки или схема върху бяла страница. И двата инструмента могат да сменят формата. Българската и английската страница имат един и същ избор за DPI.',
        ],
      },
      {
        heading: 'Кога 72, 150 или 300 е практичният избор',
        paragraphs: [
          'Ползвай 72 за преглед, миниатюра или малък прикачен файл. Файлът остава лек и телефонът отваря zip без усилие. Ползвай 150 за слайд, картинка в мрежата или страница, която ще четеш на лаптоп. Текстът обикновено е достатъчно ясен, а zip още е управляем при кратък документ.',
          'Ползвай 300, когато печатарят е поискал това число, или когато ще изрежеш малка област и пак ти трябва четим шрифт. Файл от 20 страници на 300 DPI е голямо сваляне. Ако разделът стане бавен, изнеси по-малко страници или слез на 150 и провери резултата, преди да го пратиш.',
        ],
      },
      {
        heading: 'Какво числото не променя',
        paragraphs: [
          'DPI не добавя OCR. Сканът остава картина. DPI не поправя размазан източник. Не променя и самия PDF; оригиналният файл остава на устройството. JPG или PNG получава избраната плътност, за да може програма да я прочете.',
          'Ако после пак ти трябват тези снимки като PDF, JPG в PDF може да ги сложи върху A4, Letter или страница по размера на изображението. Компресирането е отделна стъпка, ако новият файл е по-тежък, отколкото искаш. Сивият PDF прерисува страниците на 72 DPI и е друга задача от цветния износ.',
        ],
      },
      {
        heading: 'На телефон и в zip',
        paragraphs: [
          'На телефон започни с 72 или 150. Износ на много страници на 300 DPI може да напълни паметта и разделът да се презареди. Свали zip и сподели само снимките, които ти трябват. Ако портал иска един JPG, изнеси само тази страница, а не целия документ.',
          'Кръсти zip по задачата, не по лично име на файл, което не искаш в споделена папка. Инструментите не пращат снимките към PDFDaVinci. Копието, което пазиш, е сваленият файл.',
          'Ако страницата е хоризонтална, снимката остава хоризонтална. Провери една такава страница, преди да пратиш смесен файл към печат. Ако zip е твърде голям за писмо, слез на 150 DPI или изнеси по-малко страници, вместо да компресираш снимките два пъти и да губиш още детайл.',
          'Пази оригиналния PDF. Снимките са работно копие за слайдове, портали и печат. Когато задачата приключи, можеш да изтриеш zip от споделена папка, за да не останат снимки на страници от поверителен документ.',
          'Започни с една страница, ако не си сигурен в числото. Отвори я на екрана, на който ще я ползваш, и едва тогава изнеси целия файл. Така не сваляш голям zip, който после трябва да правиш отново.',
          'Ако порталът иска PDF, а не снимки, не минавай през JPG без нужда. JPG в PDF е полезен, когато вече имаш снимки. За текстов документ оригиналният PDF обикновено е по-малък и текстът остава избираем.',
          'На бавен телефон изчакай zip да се появи, преди да заключиш екрана. Ако разделът се презареди, започни отново с по-малко страници или с 72 DPI. Сваленият файл е единственото копие, което остава след затваряне на раздела.',
        ],
      },
    ],
    faq: [
      { q: '300 DPI прави ли размазан скан остър?', a: 'Не. Пази повече пиксели от същия източник. Детайл, който го е нямало в PDF, не се появява.' },
      { q: 'JPG или PNG да ползвам?', a: 'JPG е по-малък при снимки и смесени страници. PNG пази по-чисто остри линии и екранни снимки.' },
      { q: 'Мога ли да изнеса само някои страници?', a: 'Да. Напиши диапазон, за да съдържа zip само нужните страници.' },
      { q: 'Ще се промени ли оригиналният PDF?', a: 'Не. Инструментът записва нови снимки. Избраният PDF остава какъвто е бил.' },
    ],
    toolsMentioned: [
      { href: '/bg/pdf-v-jpg/', label: 'PDF в JPG' },
      { href: '/bg/pdf-v-png/', label: 'PDF в PNG' },
      { href: '/bg/jpg-v-pdf/', label: 'JPG в PDF' },
      { href: '/bg/kompresirane-na-pdf/', label: 'Компресиране на PDF' },
      { href: '/bg/siv-pdf/', label: 'Сив PDF' },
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
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'The download is a .docx file, the kind Word and LibreOffice open as a document, not a renamed web page. Text that the PDF exposes is written into paragraphs. You can also choose to embed a picture of each page when the layout matters more than flowing text.',
      'A scan is a photograph of paper. This tool does not read photographs. If copy-and-paste in your PDF viewer already gives you nothing, Word will not invent the words. That needs OCR, which is not offered here. Tables and headings are a best effort from the positions of the text. A complex brochure will not become a perfect document. Check the .docx before you send it.',
    ],
    sections: [
      {
        heading: 'Step by step: convert a text PDF to Word',
        paragraphs: [
          'Open PDF to Word and choose a PDF that already contains selectable text. If the file asks for an open password, unlock it first with the password you know. Run the tool and download the .docx. Open it in Word, LibreOffice or Google Docs and read the first page, a middle page and the last page.',
          'If the layout is a form, a stamped letter, or a page where positions matter more than reflow, tick the option to embed a picture of each page. You then have the words and a visual reference in the same file. The picture does not make a scan searchable.',
        ],
      },
      {
        heading: 'What usually survives, and what does not',
        paragraphs: [
          'Plain paragraphs, headings and simple lists usually survive well enough to edit. Multi-column magazines, tight tables, and text wrapped around figures often need cleanup. Footnotes and headers may land in the body. That is a limit of reading positions, not a hidden fee or a missing account.',
          'Fonts are not copied as the original font files. The .docx uses the text. If a character was drawn as a picture, it will not become a letter. Cyrillic and other Unicode text stay as letters when the PDF stored them as text.',
        ],
      },
      {
        heading: 'Privacy while you convert',
        paragraphs: [
          'The PDF is read in your browser. It is not uploaded to PDFDaVinci. You can confirm that in the Network tab with a test file before you convert a contract. Close the tab when you finish. Do not email the confidential PDF to support if something looks wrong; describe the page and the problem instead.',
          'The file does not start with a line naming this site. If you see one, it was already in the PDF. Remove metadata on the source PDF first if the author field should not travel with the next copy.',
        ],
      },
      {
        heading: 'When another tool is the better first step',
        paragraphs: [
          'If you only need the words, PDF to text is simpler: copy UTF-8 or download a .txt. If you need pictures of pages, PDF to JPG or PDF to PNG is the honest export. If the PDF is locked, Unlock PDF comes first. If you later need a PDF again, Word to PDF can write a new PDF from a .docx, with its own layout limits.',
          'Keep the original PDF. Conversion is a working copy. Compare names, dates and figures before you send the .docx onward.',
          'Read the converted file aloud against the PDF for any page that contains a figure, a date, or a name. A missing digit is easier to catch now than after the .docx has been forwarded. If a table arrived as loose lines, rebuild that table in Word rather than sending a confusing copy.',
          'If the PDF has comments or stamps, decide whether they belong in the Word file. Embedded page pictures keep the look of a stamp. Flowing text alone may drop the visual mark. Choose the option before you download, then check page one.',
          'Save the .docx with a clear name that does not include a private file path. The conversion ran in your browser. The copy you share is the file you downloaded, not a link on this site.',
        ],
      },
    ],
    faq: [
      { q: 'Will a scanned PDF become editable Word?', a: 'No. Scanned pages are pictures. This tool does not run OCR.' },
      { q: 'Is the download a real .docx?', a: 'Yes. Word and LibreOffice open it as a document, not as a renamed web page.' },
      { q: 'Does the site add a credit line?', a: 'No. If a credit line appears, it was already in the PDF.' },
      { q: 'Can I keep the visual layout?', a: 'You can embed a picture of each page. The flowing text is still a best effort from positions.' },
    ],
    toolsMentioned: [
      { href: '/en/pdf-to-word/', label: 'PDF to Word' },
      { href: '/en/pdf-to-text/', label: 'PDF to text' },
      { href: '/en/unlock-pdf/', label: 'Unlock PDF' },
      { href: '/en/word-to-pdf/', label: 'Word to PDF' },
      { href: '/en/pdf-to-jpg/', label: 'PDF to JPG' },
    ],
  },
  {
    lang: 'bg',
    slug: 'pdf-v-word',
    metaTitle: 'Какво реално прави PDF в Word – очаквания | PDFDaVinci',
    metaDescription: 'Инструментът записва истински .docx от текста, който PDF вече съдържа. Сканирани страници не се разпознават. Няма добавен ред с името на сайта.',
    h1: 'Какво да очакваш от PDF в Word',
    relatedHref: '/bg/pdf-v-word/',
    relatedLabel: 'Отвори PDF в Word',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'Сваленият файл е .docx — документ, който Word и LibreOffice отварят, а не преименувана уеб страница. Текстът, който PDF показва, влиза в абзаци. Можеш и да вградиш снимка на всяка страница, когато подредбата е по-важна от течащия текст.',
      'Сканът е снимка на хартия. Този инструмент не чете снимки. Ако копирането от PDF четеца вече не дава думи, Word няма да ги измисли. За това трябва OCR, а тук го няма. Таблиците и заглавията са опит по местата на текста. Сложна брошура няма да стане безупречен документ. Прегледай .docx файла, преди да го пратиш.',
    ],
    sections: [
      {
        heading: 'Стъпка по стъпка: от текстов PDF към Word',
        paragraphs: [
          'Отвори PDF в Word и избери PDF, в който текстът вече се избира. Ако файлът поиска парола за отваряне, първо го отключи с паролата, която знаеш. Пусни инструмента и свали .docx. Отвори го в Word, LibreOffice или Google Docs и прочети първата, средна и последна страница.',
          'Ако подредбата е формуляр, писмо с печат или страница, където местата са по-важни от преливането, отметни вграждането на снимка на всяка страница. Тогава имаш думите и визуална справка в същия файл. Снимката не прави скана търсим.',
        ],
      },
      {
        heading: 'Какво обикновено остава и какво не',
        paragraphs: [
          'Обикновени абзаци, заглавия и прости списъци обикновено остават достатъчно добре за редакция. Списания с колони, стегнати таблици и текст около фигури често искат почистване. Бележки под линия и горни колонтитули може да влязат в тялото. Това е граница на четенето по места, не скрита такса и не липсващ профил.',
          'Шрифтовете не се копират като оригиналните файлове. В .docx влиза текстът. Ако знак е нарисуван като картинка, няма да стане буква. Кирилицата и друг Уникод остават букви, когато PDF ги е пазил като текст.',
        ],
      },
      {
        heading: 'Поверителност, докато конвертираш',
        paragraphs: [
          'PDF се чете в браузъра. Не се качва към PDFDaVinci. Можеш да потвърдиш това в раздела Network с пробен файл, преди да конвертираш договор. Затвори раздела, когато приключиш. Не пращай поверителния PDF на поддръжката, ако нещо изглежда грешно; опиши страницата и проблема.',
          'Файлът не започва с ред, който назовава този сайт. Ако видиш такъв, той вече е бил в PDF. Премахни метаданните от изходния PDF, ако полето за автор не трябва да пътува със следващото копие.',
        ],
      },
      {
        heading: 'Кога друг инструмент е по-добрата първа стъпка',
        paragraphs: [
          'Ако ти трябват само думите, PDF в текст е по-просто: копирай UTF-8 или свали .txt. Ако ти трябват снимки на страници, PDF в JPG или PDF в PNG е честният износ. Ако PDF е заключен, първо е Отключване. Ако после пак ти трябва PDF, Word в PDF може да запише нов PDF от .docx, със свои граници на подредбата.',
          'Пази оригиналния PDF. Преобразуването е работно копие. Сравни имена, дати и числа, преди да пратиш .docx нататък.',
          'Прочети преобразувания файл срещу PDF за всяка страница с число, дата или име. Липсваща цифра се хваща по-лесно сега, отколкото след като .docx е препратен. Ако таблица е дошла като свободни редове, сглоби я отново в Word, вместо да пращаш объркващо копие.',
          'Ако PDF има бележки или печати, реши дали трябва да влязат в Word файла. Вградените снимки на страници пазят вида на печата. Само течащият текст може да махне визуалния знак. Избери опцията преди свалянето и провери първата страница.',
          'Запиши .docx с ясно име, без личен път към папка. Преобразуването е станало в браузъра. Копието, което споделяш, е сваленият файл, не връзка към този сайт.',
          'Ако PDF е смесен — текст и сканирани приложения — очаквай текст само там, където вече има текстов слой. Сканираните приложения остават без думи. За тях ползвай PDF в JPG, ако ти трябва картината, и не обещавай на получателя редактируем Word от снимка.',
          'След редакция в Word можеш да направиш нов PDF с Word в PDF или с експорт от Word. Провери новия PDF, преди да го пратиш. Оригиналният PDF остава справката, ако някой попита какво е пишело преди промяната. Ако нещо в .docx изглежда грешно, върни се към PDF и сравни същата страница, вместо да гадаеш.',
        ],
      },
    ],
    faq: [
      { q: 'Сканиран PDF ще стане ли редактируем Word?', a: 'Не. Сканираните страници са картинки. Този инструмент не пуска OCR.' },
      { q: 'Сваленият файл истински .docx ли е?', a: 'Да. Word и LibreOffice го отварят като документ, не като преименувана уеб страница.' },
      { q: 'Сайтът добавя ли ред с името си?', a: 'Не. Ако се появи такъв ред, той вече е бил в PDF.' },
      { q: 'Мога ли да запазя визуалната подредба?', a: 'Можеш да вградиш снимка на всяка страница. Течащият текст пак е опит по местата.' },
    ],
    toolsMentioned: [
      { href: '/bg/pdf-v-word/', label: 'PDF в Word' },
      { href: '/bg/pdf-v-tekst/', label: 'PDF в текст' },
      { href: '/bg/otklyuchvane-na-pdf/', label: 'Отключване на PDF' },
      { href: '/bg/word-v-pdf/', label: 'Word в PDF' },
      { href: '/bg/pdf-v-jpg/', label: 'PDF в JPG' },
    ],
  },
  {
    lang: 'en',
    slug: 'pdf-to-text',
    metaTitle: 'Extract Text from a PDF – What the .txt Contains | PDFDaVinci',
    metaDescription: 'How free PDF text extraction in your browser treats punctuation, paragraphs and scans, and what a .txt file from this tool contains. No upload of the PDF.',
    h1: 'Extract text from a PDF',
    relatedHref: '/en/pdf-to-text/',
    relatedLabel: 'Open PDF to text',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'The tool reads the text layer and writes UTF-8. Words and the punctuation that belongs to them stay together, so you should not see a space before a comma or an exclamation mark that the PDF stored as a separate glyph. A page with no text layer produces little or nothing. That is a scan, not a failure of the copy button.',
      'You can copy the text or download a .txt file. The file marks pages so you can see where one ended. That is useful when you paste into notes, a ticket, or a search index and still need to cite a page.',
    ],
    sections: [
      {
        heading: 'Step by step: extract, check, then copy',
        paragraphs: [
          'Open PDF to text and choose the PDF. If the file is locked, unlock it first with the password you know. Run the tool. Read the first screen of text before you copy everything. Look for missing pages, broken words, or a scan that produced an empty block.',
          'Copy the text, or download the .txt. Paste into a plain editor first if you need to strip leftover headers. Keep the original PDF. Extraction does not change it.',
        ],
      },
      {
        heading: 'Punctuation, paragraphs and reading order',
        paragraphs: [
          'The extractor joins glyphs that belong to the same word and keeps punctuation next to that word. A PDF that stored each letter as a separate drawing can still produce odd spacing; read a paragraph before you trust a long paste. Two-column pages may follow the order stored in the file, which is not always the order a person reads.',
          'Hyphenation at line ends can remain as a hyphen plus a line break. If you need clean prose, join those lines after you paste. Page marks help you find the source again.',
        ],
      },
      {
        heading: 'Scans, pictures and empty pages',
        paragraphs: [
          'If a page is only a photograph, the text layer is empty. Use PDF to JPG if you need the picture. OCR is not offered, so the tool will not guess letters from pixels. A mixed file can give text on some pages and nothing on others; that is expected.',
          'Hidden text that a PDF stored under a picture may still appear. Read the extract before you share it. Remove metadata on the PDF if author fields should not travel, but remember that extracted text is a separate file.',
        ],
      },
      {
        heading: 'Privacy and the next step',
        paragraphs: [
          'The PDF is read in your browser and is not uploaded. Confirm that in the Network tab with a test file if the document is confidential. Close the tab when you finish. The .txt on your device is the copy you keep.',
          'If you need an editable document with paragraphs, PDF to Word is the next tool, with the same scan limit. If you need a smaller archive of the original, Compress PDF is a different job. If you need only a few pages of text, Extract PDF pages first, then extract text from the shorter file.',
          'Paste a short sample into the place you will actually use the text: a note, a ticket, or a search box. If a heading ran into the next paragraph, add a line break yourself. Extraction is a reading aid, not a typeset copy of the PDF.',
          'If the PDF is a form, field values may appear in an order that follows the file, not the printed boxes. Read the extract before you treat it as a completed form. Unlock the file first if it asks for a password you know.',
          'Keep the .txt with a clear name. Do not leave an extract of a private PDF in a shared downloads folder. The tool did not upload the file; the copy on disk is still your responsibility. If you only needed one clause, delete the rest of the extract after you have copied that clause.',
        ],
      },
    ],
    faq: [
      { q: 'Why is the extract empty?', a: 'The page is probably a scan with no text layer. This tool does not run OCR.' },
      { q: 'Does the .txt keep page breaks?', a: 'Yes. The file marks pages so you can see where one ended.' },
      { q: 'Will punctuation stay with the word?', a: 'Yes, when the PDF stored it as text. A space before a comma should not appear for that case.' },
      { q: 'Is the PDF uploaded?', a: 'No. Extraction runs in your browser. The original file stays on your device.' },
    ],
    toolsMentioned: [
      { href: '/en/pdf-to-text/', label: 'PDF to text' },
      { href: '/en/pdf-to-word/', label: 'PDF to Word' },
      { href: '/en/pdf-to-jpg/', label: 'PDF to JPG' },
      { href: '/en/extract-pdf-pages/', label: 'Extract PDF pages' },
      { href: '/en/unlock-pdf/', label: 'Unlock PDF' },
    ],
  },
  {
    lang: 'bg',
    slug: 'pdf-v-tekst',
    metaTitle: 'Извличане на текст от PDF – какво има в .txt | PDFDaVinci',
    metaDescription: 'Как безплатното извличане на текст в браузъра държи пунктуацията и абзаците и какво съдържа .txt файлът от този инструмент. Без качване на PDF.',
    h1: 'Извличане на текст от PDF',
    relatedHref: '/bg/pdf-v-tekst/',
    relatedLabel: 'Отвори PDF в текст',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'Инструментът чете текстовия слой и записва UTF-8. Думите и пунктуацията до тях остават заедно, така че не бива да виждаш интервал преди запетая или удивителна, която PDF е пазил като отделен знак. Страница без текстов слой дава малко или нищо. Това е скан, не повреда на бутона за копиране.',
      'Можеш да копираш текста или да свалиш .txt. Файлът отбелязва страниците, за да се вижда къде свършва едната. Това помага, когато поставяш в бележки, билет или търсене и пак ти трябва цитат на страница.',
    ],
    sections: [
      {
        heading: 'Стъпка по стъпка: извлечи, провери, после копирай',
        paragraphs: [
          'Отвори PDF в текст и избери PDF. Ако файлът е заключен, първо го отключи с паролата, която знаеш. Пусни инструмента. Прочети първия екран текст, преди да копираш всичко. Гледай за липсващи страници, счупени думи или скан, който е дал празен блок.',
          'Копирай текста или свали .txt. Постави първо в обикновен редактор, ако трябва да махнеш останали колонтитули. Пази оригиналния PDF. Извличането не го променя.',
        ],
      },
      {
        heading: 'Пунктуация, абзаци и ред на четене',
        paragraphs: [
          'Извличането събира знаците, които принадлежат на една дума, и държи пунктуацията до нея. PDF, който е пазил всяка буква като отделна рисунка, пак може да даде странни интервали; прочети абзац, преди да се довериш на дълго поставяне. Страници с две колони може да следват реда, записан във файла, който не винаги е редът, по който човек чете.',
          'Сричкопренасянето в края на реда може да остане като тире и нов ред. Ако ти трябва чиста проза, съедини тези редове след поставянето. Отметките за страници помагат да намериш източника отново.',
        ],
      },
      {
        heading: 'Сканове, картинки и празни страници',
        paragraphs: [
          'Ако страницата е само снимка, текстовият слой е празен. Ползвай PDF в JPG, ако ти трябва картината. OCR не се предлага, затова инструментът няма да гадае букви от пиксели. Смесен файл може да даде текст на едни страници и нищо на други; това е очаквано.',
          'Скрит текст, който PDF е пазил под картинка, пак може да се появи. Прочети извлеченото, преди да го споделиш. Премахни метаданните на PDF, ако полетата за автор не трябва да пътуват, но помни, че извлеченият текст е отделен файл.',
        ],
      },
      {
        heading: 'Поверителност и следващата стъпка',
        paragraphs: [
          'PDF се чете в браузъра и не се качва. Потвърди това в раздела Network с пробен файл, ако документът е поверителен. Затвори раздела, когато приключиш. .txt файлът на устройството е копието, което пазиш.',
          'Ако ти трябва редактируем документ с абзаци, следващият инструмент е PDF в Word, със същата граница при сканове. Ако ти трябва по-малък архив на оригинала, компресирането е друга задача. Ако ти трябват само няколко страници текст, първо извлечи страниците, после извлечи текста от по-късия файл.',
          'Постави кратка проба там, където реално ще ползваш текста: бележка, билет или поле за търсене. Ако заглавие е влязло в следващия абзац, сложи нов ред сам. Извличането е помощ за четене, не набран набор на PDF.',
          'Ако PDF е формуляр, стойностите на полетата може да се появят в реда на файла, не в реда на отпечатаните кутии. Прочети извлеченото, преди да го приемеш за попълнен формуляр. Първо отключи файла, ако поиска парола, която знаеш.',
          'Пази .txt с ясно име. Не оставяй извлечен текст от поверителен PDF в споделена папка за сваляния. Инструментът не е качил файла; копието на диска пак е твоя отговорност.',
          'Ако текстът е на кирилица, провери няколко думи след поставянето. UTF-8 пази буквите, но друга програма може да отвори файла с грешна кодировка. Ако видиш разбъркани знаци, отвори .txt като UTF-8, не като стара локална кодировка.',
          'Дълъг документ може да даде дълъг текст. Първо извлечи само нужните страници, ако търсиш една клауза. Така четеш по-малко и не копираш целия договор в чужд прозорец без нужда.',
          'След като намериш нужния пасаж, затвори раздела. Текстът в страницата изчезва. Сваленият .txt или копираният откъс е това, което остава при теб. Ако ти е трябвала само една клауза, изтрий останалия извлечен текст, след като си копирал клаузата. Така в папката остава само нужното.',
        ],
      },
    ],
    faq: [
      { q: 'Защо извлеченото е празно?', a: 'Страницата вероятно е скан без текстов слой. Този инструмент не пуска OCR.' },
      { q: 'Пази ли .txt границите на страниците?', a: 'Да. Файлът отбелязва страниците, за да се вижда къде свършва едната.' },
      { q: 'Пунктуацията остава ли до думата?', a: 'Да, когато PDF я е пазил като текст. Интервал преди запетая не бива да се появява в този случай.' },
      { q: 'Качва ли се PDF?', a: 'Не. Извличането работи в браузъра. Оригиналният файл остава на устройството.' },
    ],
    toolsMentioned: [
      { href: '/bg/pdf-v-tekst/', label: 'PDF в текст' },
      { href: '/bg/pdf-v-word/', label: 'PDF в Word' },
      { href: '/bg/pdf-v-jpg/', label: 'PDF в JPG' },
      { href: '/bg/izvlichane-na-stranitsi-ot-pdf/', label: 'Извличане на страници' },
      { href: '/bg/otklyuchvane-na-pdf/', label: 'Отключване на PDF' },
    ],
  },
  {
    lang: 'en',
    slug: 'word-to-pdf-on-your-computer',
    metaTitle: 'Turn Word into PDF on your computer | PDFDaVinci',
    metaDescription: 'Turn Word into PDF free in your browser with Word to PDF, or export from Word and LibreOffice on your computer. No upload of the document is required.',
    h1: 'Turn a Word file into a PDF on your computer',
    relatedHref: '/en/word-to-pdf/',
    relatedLabel: 'Open Word to PDF',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'You can turn a Word file into a PDF in two honest ways. PDFDaVinci has a Word to PDF tool that reads a .docx in your browser and writes a PDF with selectable text. Microsoft Word and LibreOffice can also export a PDF on your computer, which is often the better choice when the original layout, headers and fonts must stay exact.',
      'The browser tool is free and does not upload the document. It draws body text with Liberation Sans on A4 pages, copies pictures, and writes table cells as lines of text. That is useful for a readable PDF. It is not a pixel-perfect print of a designed brochure. If a recipient asked for the Word layout, export from Word or LibreOffice instead.',
    ],
    sections: [
      {
        heading: 'Step by step: Word to PDF in the browser',
        paragraphs: [
          'Open Word to PDF. Choose a real .docx. A PDF renamed to .docx is refused. Run the tool and download the PDF. Open it and check that the words are selectable, that Cyrillic letters are letters, and that pictures appear near the text they belonged to.',
          'If a table became a line of cells separated by a bar, that is the current layout of this tool. If you need the original table grid, export from Word. If the .docx contains only pictures of pages, those pictures can be copied, but they do not become searchable text.',
        ],
      },
      {
        heading: 'Step by step: export from Word or LibreOffice',
        paragraphs: [
          'In Microsoft Word, choose File, then Export or Save as PDF. In LibreOffice Writer, choose Export as PDF. The program on your computer does the work, and the document does not need to visit a website. This path keeps headers, page numbers, and the fonts installed on that computer more faithfully.',
          'After export, open the PDF and check page breaks. If the file is heavy because of pictures, Compress PDF can make a smaller copy in the browser. If you need to join it with another PDF, Merge PDF is the next step. If you need the other direction later, PDF to Word can rebuild a .docx from a text PDF.',
        ],
      },
      {
        heading: 'Which path to choose',
        paragraphs: [
          'Use the browser tool when you want a free conversion without installing anything, and a readable PDF is enough. Use Word or LibreOffice when the file is a designed document, a form with exact spacing, or a submission that must match the original pages.',
          'Neither path is a qualified signature. If you need a visual name on the PDF, Sign PDF can place a typed name after the file exists. If the PDF should not carry an author field, Remove metadata after export.',
        ],
      },
      {
        heading: 'Privacy and limits',
        paragraphs: [
          'The browser tool reads the .docx on your device. Confirm that in the Network tab if the document is confidential. Word and LibreOffice also stay on your computer when you export locally. Do not upload a confidential .docx to an unknown website just because a search result promised a perfect conversion.',
          'Very large documents can exhaust the memory of the tab. The page warns above about 200 MB. Close the tab when you finish. Keep the original .docx. The PDF is a new file.',
          'Open the PDF in a separate reader and search for a word from the last paragraph. If the word is found, the text layer is present. If a picture is missing, convert again and check that the .docx actually contained that picture, not a linked image that Word stored elsewhere.',
          'If you must send the PDF onward, add page numbers after conversion if the Word file had none and the recipient asked for them. Flatten the PDF only if you later add annotations that should stay fixed on the page. Keep the .docx until the recipient confirms the PDF opened cleanly.',
        ],
      },
    ],
    faq: [
      { q: 'Does PDFDaVinci convert Word to PDF?', a: 'Yes. Word to PDF reads a .docx in your browser and writes a PDF. Layout is simpler than a Word export.' },
      { q: 'When should I export from Word instead?', a: 'When headers, fonts and exact page layout must match the original document.' },
      { q: 'Will Cyrillic stay readable?', a: 'Yes. The browser tool draws text with Liberation Sans, so Bulgarian letters stay letters.' },
      { q: 'Is the .docx uploaded?', a: 'No. The browser tool reads the file on your device. A local Word export also stays on your computer.' },
    ],
    toolsMentioned: [
      { href: '/en/word-to-pdf/', label: 'Word to PDF' },
      { href: '/en/pdf-to-word/', label: 'PDF to Word' },
      { href: '/en/compress-pdf/', label: 'Compress PDF' },
      { href: '/en/merge-pdf/', label: 'Merge PDF' },
      { href: '/en/remove-pdf-metadata/', label: 'Remove PDF metadata' },
    ],
  },
  {
    lang: 'bg',
    slug: 'word-v-pdf-na-kompiutara',
    metaTitle: 'От Word към PDF на компютъра или в браузъра | PDFDaVinci',
    metaDescription: 'Как да направиш PDF от Word безплатно в браузъра с инструмента Word в PDF, или с експорт в Word и LibreOffice, без качване към чужд сървър.',
    h1: 'Направи PDF от Word на компютъра си',
    relatedHref: '/bg/word-v-pdf/',
    relatedLabel: 'Отвори Word в PDF',
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    paragraphs: [
      'Можеш да направиш PDF от Word по два честни начина. PDFDaVinci има инструмент Word в PDF, който чете .docx в браузъра и записва PDF с избираем текст. Microsoft Word и LibreOffice също могат да експортират PDF на компютъра, което често е по-добрият избор, когато оригиналната подредба, колонтитулите и шрифтовете трябва да останат точни.',
      'Инструментът в браузъра е безплатен и не качва документа. Рисува основния текст с Liberation Sans върху страници A4, копира картинки и записва клетките на таблици като редове текст. Това е полезно за четим PDF. Не е точен печат на проектирана брошура. Ако получателят е поискал подредбата от Word, експортирай от Word или LibreOffice.',
    ],
    sections: [
      {
        heading: 'Стъпка по стъпка: Word в PDF в браузъра',
        paragraphs: [
          'Отвори Word в PDF. Избери истински .docx. PDF, преименуван на .docx, се отказва. Пусни инструмента и свали PDF. Отвори го и провери, че думите се избират, че кирилицата е букви и че картинките са близо до текста, към който са принадлежали.',
          'Ако таблица е станала ред от клетки, разделени с черта, това е текущата подредба на този инструмент. Ако ти трябва оригиналната мрежа, експортирай от Word. Ако .docx съдържа само снимки на страници, тези снимки могат да се копират, но не стават търсим текст.',
        ],
      },
      {
        heading: 'Стъпка по стъпка: експорт от Word или LibreOffice',
        paragraphs: [
          'В Microsoft Word избери Файл, после Експорт или Запиши като PDF. В LibreOffice Writer избери Експорт като PDF. Програмата на компютъра върши работата и документът не трябва да минава през сайт. Този път пази по-вярно колонтитули, номера на страници и шрифтовете, инсталирани на този компютър.',
          'След експорта отвори PDF и провери прекъсванията на страници. Ако файлът е тежък заради картинки, Компресиране на PDF може да направи по-малко копие в браузъра. Ако трябва да го съединиш с друг PDF, следващата стъпка е Обединяване. Ако после ти трябва обратната посока, PDF в Word може да сглоби .docx от текстов PDF.',
        ],
      },
      {
        heading: 'Кой път да избереш',
        paragraphs: [
          'Ползвай инструмента в браузъра, когато искаш безплатно преобразуване без инсталация и четим PDF е достатъчен. Ползвай Word или LibreOffice, когато файлът е проектиран документ, формуляр с точни разстояния или подаване, което трябва да съвпада с оригиналните страници.',
          'Нито един път не е квалифициран подпис. Ако ти трябва визуално име върху PDF, Подписване може да сложи написано име, след като файлът съществува. Ако PDF не трябва да носи поле за автор, Премахни метаданните след експорта.',
        ],
      },
      {
        heading: 'Поверителност и граници',
        paragraphs: [
          'Инструментът в браузъра чете .docx на устройството. Потвърди това в раздела Network, ако документът е поверителен. Word и LibreOffice също остават на компютъра, когато експортираш локално. Не качвай поверителен .docx към непознат сайт само защото резултат от търсене е обещал съвършено преобразуване.',
          'Много големи документи могат да изчерпят паметта на раздела. Страницата предупреждава над около 200 MB. Затвори раздела, когато приключиш. Пази оригиналния .docx. PDF е нов файл.',
          'Отвори PDF в отделен четец и потърси дума от последния абзац. Ако думата се намира, текстовият слой е налице. Ако липсва картинка, превърни отново и провери, че .docx наистина е съдържал тази картинка, а не свързано изображение, което Word е пазил другаде.',
          'Ако трябва да пратиш PDF нататък, сложи номера на страници след преобразуването, ако Word файлът не е имал и получателят ги е поискал. Изглади PDF само ако после добавиш анотации, които трябва да останат върху страницата.',
          'На телефон изчакай свалянето, преди да заключиш екрана. Ако разделът се презареди, започни отново с по-къс .docx. Сваленият PDF е копието, което остава след затваряне на раздела.',
          'Ако получателят трябва да редактира текста, прати .docx, не PDF. PDF е за четене и печат. Word в PDF не замества изпращането на работния документ, когато другата страна трябва да пише в него.',
          'Сравни първата страница на PDF с първата страница на Word. Ако заглавие е станало обикновен ред, това е граница на опростената подредба. За точен вид експортирай от Word или LibreOffice.',
        ],
      },
    ],
    faq: [
      { q: 'PDFDaVinci превръща ли Word в PDF?', a: 'Да. Word в PDF чете .docx в браузъра и записва PDF. Подредбата е по-проста от експорт от Word.' },
      { q: 'Кога да експортирам от Word вместо това?', a: 'Когато колонтитулите, шрифтовете и точната подредба трябва да съвпадат с оригиналния документ.' },
      { q: 'Кирилицата ще остане ли четима?', a: 'Да. Инструментът в браузъра рисува текста с Liberation Sans, така че българските букви остават букви.' },
      { q: 'Качва ли се .docx?', a: 'Не. Инструментът в браузъра чете файла на устройството. Локалният експорт от Word също остава на компютъра.' },
    ],
    toolsMentioned: [
      { href: '/bg/word-v-pdf/', label: 'Word в PDF' },
      { href: '/bg/pdf-v-word/', label: 'PDF в Word' },
      { href: '/bg/kompresirane-na-pdf/', label: 'Компресиране на PDF' },
      { href: '/bg/obedinyavane-na-pdf/', label: 'Обединяване на PDF' },
      { href: '/bg/premahvane-na-metadanni-ot-pdf/', label: 'Премахване на метаданни' },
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

export function guideWordCount(guide: Guide): number {
  const bits = [
    ...guide.paragraphs,
    ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...guide.faq.flatMap((item) => [item.q, item.a]),
  ];
  return bits.join(' ').split(/\s+/).filter(Boolean).length;
}
