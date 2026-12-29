import type { SupportedLang } from '@/lib/tools/registry';

export interface AboutPrinciple {
  title: string;
  body: string;
}

export interface AboutPageContent {
  h1: string;
  kicker: string;
  intro: string[];
  whoTitle: string;
  who: string[];
  privacyTitle: string;
  privacy: string[];
  verifyHref: string;
  verifyLabel: string;
  principlesTitle: string;
  principles: AboutPrinciple[];
  offersTitle: string;
  offers: string[];
  toolsHref: string;
  toolsLabel: string;
  guidesHref: string;
  guidesLabel: string;
  contactTitle: string;
  contact: string[];
  contactHref: string;
  contactLabel: string;
}

const ABOUT: Record<SupportedLang, AboutPageContent> = {
  en: {
    h1: 'About',
    kicker: 'DimoFF Solution · est. 2025',
    intro: [
      'PDFDaVinci is the free PDF toolkit built by DimoFF Solution, an independent team of software engineers, est. 2025. We first made these tools to clear everyday PDF work from our own desks. When they were reliable enough for us, we opened them to everyone else at no charge.',
    ],
    whoTitle: 'Who we are — DimoFF Solution',
    who: [
      'DimoFF Solution is a small, independent team of software engineers. We were tired of bloated PDF sites that ask for an account, stamp a watermark on the file, stop you after two documents a day, or upload a contract to a remote server just to turn a page. Those limits get in the way of real work. We wanted a quieter toolkit: open a file, finish the job, download the result, and keep the original on the device in front of you.',
      'So we built the set we needed ourselves: compress, merge, split, convert, sign, unlock, and the other everyday PDF jobs. When the tools were useful enough for our own week, we published PDFDaVinci and kept it free.',
      'We are engineers who still use these pages. The product stays practical: 26 tools, English and Bulgarian, phone, tablet, and desktop, and no account wall.',
    ],
    privacyTitle: 'Why everything runs in your browser',
    privacy: [
      'Privacy here is a design choice. When you pick a file, PDFDaVinci reads it in the browser tab. WebAssembly and modern browser APIs process the document in local memory. The bytes stay on your computer, phone, or tablet. This site does not offer a server-side conversion API, and the tools do not keep a copy of your file after you close the tab.',
      'You can check that yourself. Open the Network tab, run a tool on a file you can spare, and watch the request list. You should see this site’s scripts and fonts. You should not see your PDF uploaded as the body of a request. The step-by-step check lives on the verification page.',
      'This architecture has honest limits. A very large file can exhaust the memory of the tab. PDF to Word and PDF to text read a text layer that is already in the file. A scan without that layer needs the OCR tool.',
    ],
    verifyHref: '/en/verify/',
    verifyLabel: 'Check it yourself in the Network tab',
    principlesTitle: 'Our core principles',
    principles: [
      {
        title: 'Free and accessible',
        body: 'No paywalls, no accounts, no trial traps, and no watermarks. The tools stay free for everyday work.',
      },
      {
        title: 'Privacy first',
        body: 'Contracts, IDs, invoices, and personal files stay on your device. The tools do not send them to our servers.',
      },
      {
        title: 'Built for real work',
        body: '26 practical tools that work cleanly on a phone, a tablet, and a desktop, in English and Bulgarian.',
      },
      {
        title: 'Honest and transparent',
        body: 'No fake ratings, no hidden limits, and clear notes on what each tool can and cannot do.',
      },
    ],
    offersTitle: 'What PDFDaVinci offers today',
    offers: [
      'Today PDFDaVinci offers 26 practical tools in English and Bulgarian. Organizing tools merge, split, reorder, extract, delete, and rotate pages. Conversion tools move between PDF, Word, Excel, PowerPoint, HTML, JPG, PNG, and plain text, and OCR reads a scan. Compression reduces size when the file allows it. Signing and securing tools add a visual signature, unlock a file whose password you already know, flatten annotations, and remove stored metadata.',
      'Each tool has its own page, a short explanation of what it can and cannot do, and a result you can inspect before you download. Start from the tools hub, or read a guide if you want the longer explanation of a workflow.',
    ],
    toolsHref: '/en/tools/',
    toolsLabel: 'Browse all 26 tools',
    guidesHref: '/en/guides/',
    guidesLabel: 'Read the guides',
    contactTitle: 'Get in touch',
    contact: [
      'General inquiries and partnerships: office@pdfdavinci.com. Bug reports, feature ideas, and feedback: support@pdfdavinci.com. You can also use the contact page. Please do not attach confidential PDFs to email. The tools never needed the file to leave your browser.',
      'Governing law is the law of the Republic of Bulgaria and the European Union. The competent courts of the Republic of Bulgaria have jurisdiction.',
    ],
    contactHref: '/en/contact/',
    contactLabel: 'Open the contact page',
  },
  bg: {
    h1: 'За нас',
    kicker: 'DimoFF Solution · основан през 2025 г.',
    intro: [
      'PDFDaVinci е безплатният набор от PDF инструменти на DimoFF Solution — независим екип от софтуерни инженери, основан през 2025 г. Първо направихме тези инструменти, за да си свършим ежедневната работа с PDF файлове. Когато станаха достатъчно надеждни за нас, ги отворихме безплатно и за всички останали.',
    ],
    whoTitle: 'Кои сме ние — DimoFF Solution',
    who: [
      'DimoFF Solution е малък независим екип от софтуерни инженери. Омръзнаха ни сайтовете за PDF, които искат регистрация, слагат воден знак, спират те след два файла на ден или качват договор на чужд сървър само за да завъртиш една страница. Тези ограничения пречат на истинската работа. Искахме по-тих набор: отваряш файла, свършваш задачата, изтегляш резултата и оригиналът остава на устройството пред теб.',
      'Затова събрахме инструментите, които ни трябваха. Компресирай сканиран файл, преди да го пратиш по имейл. Обедини няколко подписани страници. Раздели дълъг доклад. Превърни PDF в Word или Word в PDF. Направи PDF от снимки и снимки от страниците на PDF. Подпиши, отключи, завърти, изрежи, номерирай и изчисти метаданните. Когато инструментите вече вършеха работа през нашата седмица, пуснахме PDFDaVinci и го оставихме безплатен.',
      'Не сме голяма фирма за конвертиране. Ние сме инженери, които още ползват тези страници. Затова продуктът остава практичен: 26 инструмента, на български и английски, на телефон, таблет и компютър, без стена за профил.',
    ],
    privacyTitle: 'Защо всичко работи в браузъра',
    privacy: [
      'Поверителността тук е решение в архитектурата. Когато избереш файл, PDFDaVinci го чете в раздела на браузъра. WebAssembly и съвременните API на браузъра обработват документа в локалната памет. Байтовете остават на компютъра, телефона или таблета. Сайтът няма сървърна услуга за конвертиране, а инструментите не пазят копие на файла, след като затвориш раздела.',
      'Можеш да го провериш сам. Отвори раздела Network, пусни инструмент върху файл, който можеш да ползваш за проба, и гледай списъка със заявки. Трябва да видиш скриптовете и шрифтовете на този сайт. Не трябва да видиш твоя PDF качен като тяло на заявка. Стъпките са на страницата за проверка.',
      'Тази архитектура има честни граници. Много голям файл може да изчерпи паметта на раздела. PDF в Word и PDF в текст четат текстов слой, който вече е във файла. Скан без такъв слой иска инструмента OCR. Предпочитаме да го кажем ясно, вместо да крием качване зад лента за напредък.',
    ],
    verifyHref: '/bg/proverka/',
    verifyLabel: 'Провери сам в раздела Network',
    principlesTitle: 'Основните ни принципи',
    principles: [
      {
        title: 'Безплатно и достъпно',
        body: 'Без платена стена, без профил, без пробен капан и без воден знак. Инструментите остават безплатни за ежедневна работа.',
      },
      {
        title: 'Първо поверителността',
        body: 'Договори, лични документи, фактури и лични файлове остават на устройството. Инструментите не ги пращат към наши сървъри.',
      },
      {
        title: 'Направени за реална работа',
        body: '26 практични инструмента, които работят чисто на телефон, таблет и компютър, на български и английски.',
      },
      {
        title: 'Честно и прозрачно',
        body: 'Без фалшиви оценки, без скрити лимити и с ясни бележки какво може и какво не може всеки инструмент.',
      },
    ],
    offersTitle: 'Какво предлага PDFDaVinci днес',
    offers: [
      'Днес PDFDaVinci предлага 26 практични инструмента на български и английски. Инструментите за подреждане обединяват, разделят, пренареждат, извличат, изтриват и завъртат страници. Конвертирането мести между PDF, Word, Excel, PowerPoint, HTML, JPG, PNG и обикновен текст, а OCR чете скан. Компресията намалява размера, когато файлът го позволява. Подписът и защитата слагат визуален подпис, отключват файл, чиято парола вече знаеш, махат анотации и чистят записаните метаданни.',
      'Всеки инструмент има своя страница, кратко обяснение какво може и какво не може, и резултат, който можеш да прегледаш преди да го изтеглиш. Започни от всички инструменти или прочети ръководство, ако искаш по-дългото обяснение на дадена задача.',
    ],
    toolsHref: '/bg/instrumenti/',
    toolsLabel: 'Виж всичките 26 инструмента',
    guidesHref: '/bg/ruchovodstva/',
    guidesLabel: 'Прочети ръководствата',
    contactTitle: 'Връзка с нас',
    contact: [
      'Общи въпроси и партньорства: office@pdfdavinci.com. Доклади за грешки, идеи и обратна връзка: support@pdfdavinci.com. Можеш да ползваш и страницата за контакти. Моля, не прикачвай поверителни PDF файлове към писмо. Инструментите не искат файлът да напуска браузъра.',
      'Приложимо е правото на Република България и Европейския съюз. Компетентни са съдилищата в Република България.',
    ],
    contactHref: '/bg/kontakti/',
    contactLabel: 'Към страницата за контакти',
  },
};

export function getAboutPage(lang: SupportedLang): AboutPageContent {
  return ABOUT[lang];
}

export function aboutPlainText(lang: SupportedLang): string {
  const page = ABOUT[lang];
  return [
    page.kicker,
    ...page.intro,
    page.whoTitle,
    ...page.who,
    page.privacyTitle,
    ...page.privacy,
    page.principlesTitle,
    ...page.principles.flatMap((item) => [item.title, item.body]),
    page.offersTitle,
    ...page.offers,
    page.contactTitle,
    ...page.contact,
  ].join(' ');
}
