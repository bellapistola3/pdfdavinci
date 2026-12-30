import type { SupportedLang } from '@/lib/tools/registry';
import { SITE_CONFIG } from '@/lib/siteConfig';

export interface SitePage {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  paragraphs: string[];
  noindex?: boolean;
  contactForm?: boolean;
  alternate?: { en: string; bg: string };
}

const op = SITE_CONFIG.operator;

const pages: Record<string, SitePage> = {
  'en/about': {
    metaTitle: 'About DimoFF Solution – Free Browser PDF Tools | PDFDaVinci',
    metaDescription: 'PDFDaVinci is built by DimoFF Solution, an independent team of software engineers. Free browser PDF tools, no upload, files stay on your device.',
    h1: 'About',
    alternate: { en: '/en/about/', bg: '/bg/za-nas/' },
    paragraphs: [
      'PDFDaVinci is built by DimoFF Solution, an independent team of software engineers, est. 2025.',
      `Contact: ${op.contactEmail}. Support: ${op.supportEmail}.`,
      'The tools process files in the visitor’s browser. This site does not offer a server-side conversion API.',
    ],
  },
  'bg/za-nas': {
    metaTitle: 'За DimoFF Solution – безплатни PDF инструменти | PDFDaVinci',
    metaDescription: 'PDFDaVinci е създаден от DimoFF Solution, независим екип от софтуерни инженери. Безплатни PDF инструменти в браузъра, без качване на файлове.',
    h1: 'За нас',
    alternate: { en: '/en/about/', bg: '/bg/za-nas/' },
    paragraphs: [
      'PDFDaVinci е създаден от DimoFF Solution, независим екип от софтуерни инженери, основан през 2025 г.',
      `Връзка: ${op.contactEmail}. Поддръжка: ${op.supportEmail}.`,
      'Инструментите обработват файловете в браузъра на посетителя. Сайтът няма сървърна услуга за конвертиране.',
    ],
  },
  'en/privacy': {
    metaTitle: 'Privacy Policy – Files Stay in Your Browser | PDFDaVinci',
    metaDescription: 'What PDFDaVinci stores: consent choice on your device, host logs, and optional ads or analytics only after you allow them. Files stay in the browser.',
    h1: 'Privacy',
    alternate: { en: '/en/privacy/', bg: '/bg/poveritelnost/' },
    paragraphs: [
      'PDF files, images, names of files, and text extracted from them are processed in your browser. They are not sent to our servers and are not written into our logs by the tools.',
      `The host that serves the static pages may keep ordinary connection logs (IP address, user agent, URL, time) for security and operations. We do not control that log’s exact retention; ask the host if you need a copy.`,
      'A consent choice is stored in localStorage on your device under the key pdfdavinci_consent_v1. It is not a copy of your file. You can reject analytics and ads, and you can reopen the choice from the footer.',
      'If you allow advertising, Google AdSense may set cookies and receive the page URL. If you allow analytics and an analytics domain has been configured, only coarse events are sent: which tool, a count, a duration bucket. File names and sizes are not included.',
      'Google Drive is optional. If you open a file from Drive or save a result there, the site asks only for the drive.file permission, which covers files you pick and files this site saves for you. The access token stays in the browser memory and is not stored in cookies or localStorage. The file moves between your browser and Google Drive. It is not sent to our servers.',
      `You can email ${op.contactEmail} to ask what we hold about you. The supervisory authority is ${op.dpaAuthority} (${SITE_CONFIG.operator.dpaAuthorityUrl}).`,
      `Governing law: ${op.governingLaw}. Courts: ${op.jurisdictionCourts}.`,
    ],
  },
  'bg/poveritelnost': {
    metaTitle: 'Политика за поверителност – файловете в браузъра | PDFDaVinci',
    metaDescription: 'Какво се пази: изборът за бисквитки на устройството ти, логове на хоста и по желание реклами или статистика. Файловете остават в браузъра.',
    h1: 'Поверителност',
    alternate: { en: '/en/privacy/', bg: '/bg/poveritelnost/' },
    paragraphs: [
      'PDF файловете, снимките, имената на файловете и извлеченият текст се обработват в браузъра ти. Инструментите не ги изпращат към наши сървъри и не ги записват в наши дневници.',
      'Хостът, който сервира статичните страници, може да пази обичайни логове за връзката (IP адрес, браузър, адрес на страницата, час) заради сигурност и работа на сайта. Точният срок на съхранение зависи от хоста.',
      'Изборът за съгласие се пази в localStorage на устройството ти под ключа pdfdavinci_consent_v1. Това не е копие на файла. Можеш да откажеш статистика и реклами и да отвориш избора отново от долния колонтитул.',
      'Ако позволиш реклами, Google AdSense може да сложи бисквитки и да получи адреса на страницата. Ако позволиш статистика и има настроен домейн, се изпращат само груби събития: кой инструмент, брой, група за време. Имената и размерите на файловете не влизат.',
      'Google Drive е по желание. Ако отвориш файл от Drive или запазиш резултат там, сайтът иска само разрешението drive.file — то покрива файловете, които избереш, и файловете, които този сайт запазва за теб. Токенът за достъп остава в паметта на браузъра и не се пази в бисквитки или localStorage. Файлът минава между браузъра ти и Google Drive. Не се изпраща към наши сървъри.',
      `Можеш да пишеш на ${op.contactEmail}, за да попиташ какво държим за теб. Надзорният орган е ${op.dpaAuthority} (${op.dpaAuthorityUrl}).`,
      `Приложимо право: ${op.governingLawBg}. Съдилища: ${op.jurisdictionCourtsBg}.`,
    ],
  },
  'en/terms': {
    metaTitle: 'Terms of Use for Free Browser PDF Tools | PDFDaVinci',
    metaDescription: 'The tools are free and run in your browser. Results depend on the file. You need the right to use each document you open.',
    h1: 'Terms',
    alternate: { en: '/en/terms/', bg: '/bg/usloviya/' },
    paragraphs: [
      'You may use the tools for files you have the right to open. Do not use Unlock on a PDF whose password you are not allowed to use. The tool does not guess passwords.',
      'Output quality depends on the file. PDF to Word works best when the PDF already contains text. Grayscale, and the Maximum compression level, redraw pages as images. A visual signature is not a qualified electronic signature.',
      'The tools are provided as they are, free of charge. We do not promise that a particular file will convert, that a result will be accepted by a third party, or that the site will be available without interruption.',
      `${op.governingLaw} applies. The courts named on the About page have jurisdiction. Contact ${op.contactEmail}.`,
    ],
  },
  'bg/usloviya': {
    metaTitle: 'Условия за ползване на безплатни PDF инструменти | PDFDaVinci',
    metaDescription: 'Инструментите са безплатни и работят в браузъра без качване. Резултатът зависи от файла. Трябва да имаш право да отвориш документа, който ползваш.',
    h1: 'Условия',
    alternate: { en: '/en/terms/', bg: '/bg/usloviya/' },
    paragraphs: [
      'Ползваш инструментите за файлове, които имаш право да отвориш. Не ползвай Отключване върху PDF, чиято парола нямаш право да въведеш. Инструментът не налучква пароли.',
      'Качеството зависи от файла. PDF в Word работи най-добре, когато в PDF вече има текст. Сивият режим и нивото „Максимално“ при компресия прерисуват страниците като изображения. Визуалният подпис не е квалифициран електронен подпис.',
      'Инструментите се дават както са, безплатно. Не обещаваме, че всеки файл ще се преработи, че трета страна ще приеме резултата, или че сайтът ще е достъпен без прекъсване.',
      `Приложимо е правото на ${op.governingLawBg}. Компетентни са съдилищата, посочени на страницата За нас. Връзка: ${op.contactEmail}.`,
    ],
  },
  'en/contact': {
    metaTitle: 'Contact PDFDaVinci – Support and Feedback | PDFDaVinci',
    metaDescription: 'Email office@pdfdavinci.com for legal questions and support@pdfdavinci.com for help with a tool. Do not send confidential files by email.',
    h1: 'Contact',
    contactForm: true,
    alternate: { en: '/en/contact/', bg: '/bg/kontakti/' },
    paragraphs: [
      `PDFDaVinci is built by ${op.legalName}.`,
      `Legal and privacy: ${op.contactEmail}. Tool help: ${op.supportEmail}.`,
      'Do not attach confidential PDFs to an email. The tools never needed the file to leave your browser, and an email inbox is a different place.',
    ],
  },
  'bg/kontakti': {
    metaTitle: 'Контакти с PDFDaVinci – поддръжка и обратна връзка',
    metaDescription: 'Пиши на office@pdfdavinci.com за правни въпроси и на support@pdfdavinci.com за помощ с инструмент. Не пращай поверителни файлове по пощата.',
    h1: 'Контакти',
    contactForm: true,
    alternate: { en: '/en/contact/', bg: '/bg/kontakti/' },
    paragraphs: [
      `PDFDaVinci е разработен от ${op.legalNameBg}.`,
      `Правни въпроси и поверителност: ${op.contactEmail}. Помощ за инструмент: ${op.supportEmail}.`,
      'Не прикачвай поверителни PDF файлове към писмо. Инструментите не искат файлът да напуска браузъра, а пощенската кутия е друго място.',
    ],
  },
  'en/security': {
    metaTitle: 'PDFDaVinci Security Notes – Files Stay on Device',
    metaDescription: 'See how to check in your browser that a PDF stays on your device, what this free site can promise, and where to report a problem. No upload of files.',
    h1: 'Security',
    alternate: { en: '/en/security/', bg: '/bg/sigurnost/' },
    paragraphs: [
      'The honest check is the Network tab: run a tool and see whether the file leaves your machine. It should not.',
      'The page cannot promise a certification, a security audit badge, or that every browser bug is impossible. Report a problem to support@pdfdavinci.com.',
      'A content security policy is shipped with the static host configuration. On GitHub Pages, headers such as HSTS are not available; they are described for the Cloudflare Pages configuration in the repository.',
    ],
  },
  'bg/sigurnost': {
    metaTitle: 'Сигурност в PDFDaVinci – провери, че файлът остава локално',
    metaDescription: 'Виж как да провериш в браузъра, че PDF остава на устройството, какво може да обещае този безплатен сайт и къде да съобщиш проблем. Без качване.',
    h1: 'Сигурност',
    alternate: { en: '/en/security/', bg: '/bg/sigurnost/' },
    paragraphs: [
      'Честната проверка е разделът Network: пусни инструмент и виж дали файлът напуска устройството. Не бива.',
      'Страницата не обещава сертификат, значка от одит или че всяка грешка в браузъра е невъзможна. Пиши за проблем на support@pdfdavinci.com.',
      'Политика за съдържанието е описана за хоста. При GitHub Pages заглавия като HSTS не са налични; те са в конфигурацията за Cloudflare Pages в хранилището.',
    ],
  },
  'en/cookies': {
    metaTitle: 'Cookie Policy – Consent, Ads and Analytics | PDFDaVinci',
    metaDescription: 'The free PDF tools do not need cookies. A consent choice is stored locally in your browser. Ads and analytics load only after you allow them. No upload.',
    h1: 'Cookies',
    alternate: { en: '/en/cookies/', bg: '/bg/biskvitki/' },
    paragraphs: [
      'Running a tool does not require a cookie. The consent banner stores your choice in localStorage.',
      'If you choose Reject, analytics and ads stay unloaded. If you choose Accept, Google AdSense may load, and analytics may load when a domain is configured.',
      'You can change the choice from Cookie settings in the footer.',
    ],
  },
  'bg/biskvitki': {
    metaTitle: 'Политика за бисквитки – съгласие и реклами | PDFDaVinci',
    metaDescription: 'Инструментите не искат бисквитки. Изборът за съгласие се пази локално. Реклами и статистика се зареждат само след позволение.',
    h1: 'Бисквитки',
    alternate: { en: '/en/cookies/', bg: '/bg/biskvitki/' },
    paragraphs: [
      'Инструментът не иска бисквитка, за да работи. Банерът пази избора в localStorage.',
      'Ако избереш отказ, статистиката и рекламите не се зареждат. Ако приемеш, Google AdSense може да се зареди, а статистиката — когато има настроен домейн.',
      'Можеш да смениш избора от „Настройки на бисквитките“ в долния колонтитул.',
    ],
  },
  'en/licenses': {
    metaTitle: 'Open-Source Licences Used by PDFDaVinci Tools',
    metaDescription: 'Libraries used in the free browser PDF tools and their licences: MIT, Apache-2.0, ISC and BSD. No AGPL component is shipped. Processing stays local.',
    h1: 'Licences',
    alternate: { en: '/en/licenses/', bg: '/bg/licenzi/' },
    paragraphs: [
      'pdf.js (Apache-2.0) reads and draws PDFs. pdf-lib (MIT) copies, rotates and writes PDFs. @pdf-lib/fontkit (MIT) embeds a font for Cyrillic page numbers and watermarks.',
      'docx (MIT) writes .docx files. JSZip (MIT, dual-licensed; we use the MIT terms) builds zip archives. SheetJS Community Edition (Apache-2.0) reads and writes spreadsheets. Lucide (ISC) provides icons. Next.js and React (MIT) build the pages.',
      'Liberation Sans, shipped for standard font data and for embedding, is used under the SIL Open Font License. No AGPL or GPL-only library is included in the client bundle. MuPDF and Ghostscript builds were not added.',
    ],
  },
  'bg/licenzi': {
    metaTitle: 'Лицензи на отворения код в инструментите | PDFDaVinci',
    metaDescription: 'Библиотеките в безплатните PDF инструменти в браузъра и лицензите им: MIT, Apache-2.0, ISC и BSD. AGPL компонент не се доставя. Без качване на файлове.',
    h1: 'Лицензи',
    alternate: { en: '/en/licenses/', bg: '/bg/licenzi/' },
    paragraphs: [
      'pdf.js (Apache-2.0) чете и рисува PDF. pdf-lib (MIT) копира, върти и записва PDF. @pdf-lib/fontkit (MIT) вгражда шрифт за кирилица при номера и водни знаци.',
      'docx (MIT) записва .docx. JSZip (MIT; пакетът е с двоен лиценз и ползваме MIT) прави zip архиви. SheetJS Community Edition (Apache-2.0) чете и записва таблици. Lucide (ISC) дава иконите. Next.js и React (MIT) изграждат страниците.',
      'Liberation Sans, доставен за стандартни шрифтове и за вграждане, се ползва под SIL Open Font License. В клиентския пакет няма AGPL или само GPL библиотека. MuPDF и Ghostscript не са добавени.',
    ],
  },
  'en/tools': {
    metaTitle: 'All Free PDF Tools – Merge, Split and Convert | PDFDaVinci',
    metaDescription: 'Every PDF tool on PDFDaVinci, grouped by what it does. Each one runs in your browser and has its own page in English and Bulgarian.',
    h1: 'All tools',
    alternate: { en: '/en/tools/', bg: '/bg/instrumenti/' },
    paragraphs: [
      'These free PDF tools run in your browser. You can merge, split, compress, convert, number, watermark and unlock files without an upload to PDFDaVinci. Pick a tool below, choose a file on your device, and download the result. If a task is not listed, it is not offered.',
      'Every tool listed on this site has a working page. If a task is not listed, it is not offered.',
    ],
  },
  'bg/instrumenti': {
    metaTitle: 'Безплатни онлайн PDF инструменти – 26 в браузъра | PDFDaVinci',
    metaDescription: 'Всеки PDF инструмент в PDFDaVinci, подреден по това какво прави. Работи в браузъра и има своя страница на български и английски.',
    h1: 'Всички инструменти',
    alternate: { en: '/en/tools/', bg: '/bg/instrumenti/' },
    paragraphs: [
      'Тези безплатни PDF инструменти работят в браузъра. Можеш да обединяваш, разделяш, компресираш, конвертираш, номерираш, слагаш воден знак и отключваш файлове без качване към PDFDaVinci. Избери инструмент по-долу, посочи файл от устройството си и изтегли резултата. Ако дадена задача я няма в списъка, тя не се предлага.',
      'Всеки инструмент в този списък има работеща страница. Ако дадена задача я няма в списъка, тя не се предлага.',
    ],
  },
  'en/verify': {
    metaTitle: 'Check that files stay in the browser | PDFDaVinci',
    metaDescription: 'Confirm in the Network tab, free and in your browser, that a PDF you select is not uploaded to a server while a PDFDaVinci tool runs on your device.',
    h1: 'Check it yourself',
    alternate: { en: '/en/verify/', bg: '/bg/proverka/' },
    paragraphs: [
      'Open this site in Chrome, Edge or Firefox. Open developer tools, then the Network tab. You can filter by Fetch/XHR.',
      'Choose a tool, select a small PDF you can afford to use as a test, and run it. Watch the request list while the result appears.',
      'You should see requests for this site’s own scripts, fonts and images. You should not see a request whose body is your PDF, and you should not see a new request to a conversion API.',
      'Before you choose Accept on the consent banner, you also should not see requests to Google advertising domains. After Reject, those stay absent. After Accept, ad or analytics requests may appear, and they still should not contain the file.',
      'This check is something you can repeat. It is not a certificate, and it does not describe other websites.',
    ],
  },
  'bg/proverka': {
    metaTitle: 'Провери, че файлът остава в браузъра | PDFDaVinci',
    metaDescription: 'Провери безплатно в браузъра, в раздела Network, че избраният PDF не се качва към сървър, докато инструмент на PDFDaVinci работи на устройството.',
    h1: 'Провери сам',
    alternate: { en: '/en/verify/', bg: '/bg/proverka/' },
    paragraphs: [
      'Отвори сайта в Chrome, Edge или Firefox. Отвори инструментите за разработчици и раздела Network. Можеш да филтрираш по Fetch/XHR.',
      'Избери инструмент, посочи малък PDF, който можеш да ползваш за проба, и го пусни. Гледай списъка със заявки, докато резултатът се появи.',
      'Трябва да видиш заявки към скриптове, шрифтове и картинки на този сайт. Не трябва да видиш заявка, чието тяло е твоят PDF, нито заявка към чужд конвертор.',
      'Преди да натиснеш Приеми на банера не трябва да има и заявки към рекламни домейни на Google. След отказ те остават изключени. След приемане може да се появят заявки за реклама или статистика, но и те не трябва да съдържат файла.',
      'Проверката можеш да повториш. Тя не е сертификат и не описва други сайтове.',
    ],
  },
};

export function getSitePage(lang: SupportedLang, slug: string): SitePage | undefined {
  return pages[`${lang}/${slug}`];
}

export function sitePageParams(lang: SupportedLang): { slug: string }[] {
  return Object.keys(pages)
    .filter((key) => key.startsWith(`${lang}/`))
    .map((key) => ({ slug: key.slice(lang.length + 1) }));
}
