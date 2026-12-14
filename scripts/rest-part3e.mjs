import { fromParas } from './article-factory.mjs';

const S = (a, b, c, d, e, f) => [{ name: a, text: b }, { name: c, text: d }, { name: e, text: f }];
const faq = (pairs) => pairs.map(([q, a]) => ({ q, a }));
const hE = ['What you get', 'What we checked', 'Limits'];
const hB = ['Какво получаваш', 'Какво проверихме', 'Граници'];

function T(id, enSteps, bgSteps, enFaq, bgFaq, enParas, bgParas, enExtra, bgExtra) {
  return fromParas(id, { enHeads: hE, bgHeads: hB, enSteps, bgSteps, enFaq, bgFaq, enParas, bgParas, enExtra, bgExtra });
}

export const part3e = [
  T('pdf-to-jpg',
    S('Select one PDF', 'The header is checked before any page is drawn.', 'Pick DPI and format', '72, 150 or 300. JPG is the default here; you can switch to PNG. Optional page list uses 1-3,5.', 'Download the zip', 'Each page is an image stamped with the DPI you chose. The name includes the DPI.'),
    S('Избери един PDF', 'Заглавката се проверява, преди страница да се нарисува.', 'Избери DPI и формат', '72, 150 или 300. Тук по подразбиране е JPG; можеш да минеш на PNG. Списъкът със страници ползва 1-3,5.', 'Изтегли zip', 'Всяка страница е картинка с избрания DPI. Името съдържа DPI.'),
    faq([
      ['Is 300 DPI real?', 'On A4 it is 2480 by 3508 pixels unless the page is so large the canvas must shrink to stay under a safe pixel limit. The JPEG is stamped with that density.'],
      ['Why a zip?', 'One page per image. A single-page PDF still arrives in a zip so the DPI is in the file name.'],
      ['Will this OCR the page?', 'No. You get a picture. Words are not read.'],
      ['Does 72 DPI look soft?', 'It is a small preview. Use 150 for a slide and 300 when someone asked for print resolution.'],
      ['Can I do only page 2?', 'Yes. Type 2 in the pages box.'],
      ['Where is the file processed?', 'In the browser. The test opens the zip and reads the pixel size and the DPI mark.'],
    ]),
    faq([
      ['300 DPI истински ли е?', 'Върху A4 това е 2480 на 3508 пиксела, освен ако страницата е толкова голяма, че платното трябва да се смали. JPEG получава тази плътност.'],
      ['Защо zip?', 'По една картинка на страница. Дори едностраничен PDF идва в zip, за да е DPI в името.'],
      ['Това чете ли думите?', 'Не. Получаваш картина. Думите не се разчитат.'],
      ['72 DPI меко ли е?', 'Това е малък преглед. Ползвай 150 за слайд и 300, когато някой е поискал резолюция за печат.'],
      ['Мога ли само страница 2?', 'Да. Напиши 2 в полето за страници.'],
      ['Къде се обработва файлът?', 'В браузъра. Тестът отваря zip и чете размера в пиксели и отметката за DPI.'],
    ]),
    [
      'PDF to JPG draws each page and saves it as a JPEG, or as PNG if you switch the format. The DPI control is 72, 150 or 300. Those numbers are the pixels per inch of the page, not a label on a button that does nothing.',
      'An A4 page is about 8.27 by 11.69 inches. At 72 DPI the picture is about 595 by 842 pixels. At 150 it is about 1240 by 1754. At 300 it is 2480 by 3508. A huge page is scaled down if the pixel count would pass a safe canvas limit used to avoid crashing a phone.',
      'The JPEG file carries a JFIF density segment so another program can read the DPI back. PNG files get a pHYs chunk. The browser test at 72 DPI opens the zip, finds a JPEG, and checks both the pixel width and the stamped density.',
      'The same test runs in English and Bulgarian and at 1440 and 390 pixels. The default on this page is JPG at 72 DPI so a phone test stays small. You can raise it. Higher DPI means a larger zip and more memory, not more detail than the PDF contained.',
      'Scanned pages and text pages are both just pictures after this step. If you need the words, use PDF to text or PDF to Word on a file that already has a text layer.',
      'A password-protected PDF must be unlocked first. A file that is not a PDF is refused. The original is not changed. The site does not receive the images.',
      'Optional pages use the same range syntax as Split. Empty means every page. A bad number stops the run with the valid range in the message.',
      'Above about 200 MB, or a long file at 300 DPI, the tab can run out of memory. Start with 72 or with a page range if that happens. There is no server quota hiding behind the warning.',
    ],
    [
      'PDF в JPG рисува всяка страница и я записва като JPEG или като PNG, ако смениш формата. DPI е 72, 150 или 300. Това са пиксели на инч от страницата, не надпис върху бутон, който нищо не прави.',
      'A4 е около 8,27 на 11,69 инча. При 72 DPI картинката е около 595 на 842 пиксела. При 150 е около 1240 на 1754. При 300 е 2480 на 3508. Огромна страница се смалява, ако пикселите минат безопасна граница на платното, за да не падне телефонът.',
      'JPEG файлът носи JFIF плътност, за да може друга програма да прочете DPI. PNG получава къс pHYs. Браузърният тест при 72 DPI отваря zip, намира JPEG и проверява и ширината в пиксели, и отметката за плътност.',
      'Същият тест минава на български и английски и при 1440 и 390 пиксела. Тук по подразбиране е JPG на 72 DPI, за да остане телефонният тест малък. Можеш да го вдигнеш. По-висок DPI значи по-голям zip и повече памет, не повече детайл, отколкото е имало в PDF.',
      'И сканирани, и текстови страници след тази стъпка са само картинки. Ако ти трябват думите, ползвай PDF в текст или PDF в Word върху файл, който вече има текстов слой.',
      'PDF с парола първо се отключва. Файл, който не е PDF, се отказва. Оригиналът не се променя. Сайтът не получава картинките.',
      'Страниците по избор ползват същия запис като разделянето. Празно значи всички. Грешен номер спира пускането и казва валидния обхват.',
      'Над около 200 MB или дълъг файл на 300 DPI разделът може да остане без памет. Започни със 72 или с диапазон, ако стане така. Зад предупреждението няма скрита сървърна квота.',
    ],
    'The format menu on this page starts at JPG. Switching it to PNG uses the same DPI rules and still packs a zip. Look at one image before you send a 300 DPI zip of a long document: the size adds up quickly, and that is the file you are about to attach.',
    'Менюто за формат на тази страница тръгва от JPG. Превключването към PNG ползва същите правила за DPI и пак прави zip. Погледни една картинка, преди да пратиш zip на 300 DPI от дълъг документ: размерът расте бързо и това е файлът, който ще прикачиш. Оригиналът PDF остава в папката непроменен.'
  ),
  T('pdf-to-png',
    S('Select one PDF', 'Same drawing path as PDF to JPG, with PNG selected at the start.', 'Set DPI', '72, 150 or 300. You can switch the format to JPG if you change your mind.', 'Download the zip', 'PNG files are checked for a PNG signature. Transparency is kept where the page has it.'),
    S('Избери един PDF', 'Същият път на рисуване като PDF в JPG, като PNG е избрано отначало.', 'Задай DPI', '72, 150 или 300. Можеш да смениш формата на JPG, ако размислиш.', 'Изтегли zip', 'PNG файловете се познават по PNG подписа. Прозрачността се пази, където страницата я има.'),
    faq([
      ['Why a separate page from JPG?', 'So someone looking for PNG lands on a page that starts in PNG, with its own address in English and Bulgarian.'],
      ['Is the DPI the same math?', 'Yes. A4 at 72 DPI is about 595 by 842 pixels. The PNG is marked with pixels per metre for that density.'],
      ['Will text be selectable in the PNG?', 'No. A PNG is a picture.'],
      ['Does this make a smaller file than JPG?', 'Often the opposite. PNG is lossless and can be larger. Use JPG when size matters more than exact pixels.'],
      ['Can I export one page?', 'Yes. Type the page number.'],
      ['Is 300 DPI claimed on pages that cannot do it?', 'Only the JPG and PNG tools offer that control. Other pages do not say it.'],
    ]),
    faq([
      ['Защо отделна страница от JPG?', 'За да попадне човек, който търси PNG, на страница, която тръгва от PNG, със свой адрес на български и английски.'],
      ['DPI същото ли е?', 'Да. A4 при 72 DPI е около 595 на 842 пиксела. PNG е отбелязан с пиксели на метър за тази плътност.'],
      ['Текстът в PNG избираем ли е?', 'Не. PNG е картина.'],
      ['PNG по-малък ли е от JPG?', 'Често е обратното. PNG е без загуба и може да е по-голям. Ползвай JPG, когато размерът е по-важен от точните пиксели.'],
      ['Мога ли една страница?', 'Да. Напиши номера.'],
      ['300 DPI пише ли се на страници, които не го могат?', 'Само инструментите за JPG и PNG имат този избор. Другите страници не го твърдят.'],
    ]),
    [
      'PDF to PNG is the same drawing engine as PDF to JPG, opened with PNG already chosen. It exists so the address and the first option match the thing you asked for.',
      'PNG keeps a lossless picture. Fine lines and flat colors stay sharper than a JPEG at the same pixel size. The file is often larger. If you only need a small preview, switch the format to JPG or drop to 72 DPI.',
      'The browser test forces PNG and 72 DPI, downloads the zip, and checks that the image bytes start with the PNG signature. It does not pretend a JPEG check applies to this file.',
      'DPI math matches the JPG page. A4 at 300 DPI is 2480 by 3508 pixels when the canvas can hold it. A page that would exceed the safe pixel budget is scaled down and the tool does not claim the unscaled size.',
      'There is no text extraction here. A scan and a text page both become pictures. Use PDF to text when you need the words.',
      'Password-protected files are refused until unlocked. The original PDF stays where it was. Images are not uploaded.',
      'The pages box uses 1-3,5 syntax. Empty means all pages. A zip of a long document at 300 DPI can be heavy. Try one page first if you are on a phone.',
      'English and Bulgarian tests both run at desktop width and at 390 pixels, because the button has to stay on the first screen.',
    ],
    [
      'PDF в PNG е същият двигател за рисуване като PDF в JPG, отворен с вече избрано PNG. Страницата съществува, за да съвпадат адресът и първата опция с това, което търсиш.',
      'PNG пази картина без загуба. Тънки линии и плоски цветове остават по-остри от JPEG при същия брой пиксели. Файлът често е по-голям. Ако ти трябва само малък преглед, смени формата на JPG или свали на 72 DPI.',
      'Браузърният тест задава PNG и 72 DPI, сваля zip и проверява, че байтовете на картинката започват с PNG подпис. Не се преструва, че проверката за JPEG важи за този файл.',
      'Сметката за DPI съвпада със страницата за JPG. A4 при 300 DPI е 2480 на 3508 пиксела, когато платното ги побира. Страница, която би минала безопасния бюджет пиксели, се смалява и инструментът не твърди несмаления размер.',
      'Тук няма извличане на текст. И скан, и текстова страница стават картинки. Ползвай PDF в текст, когато ти трябват думите.',
      'Файлове с парола се отказват, докато не се отключат. Оригиналният PDF остава, където е бил. Картинките не се пращат никъде.',
      'Полето за страници ползва записа 1-3,5. Празно значи всички. Zip от дълъг документ на 300 DPI може да е тежък. Пробвай една страница, ако си на телефон.',
      'Тестовете на български и английски минават и на широчина за бюро, и на 390 пиксела, защото бутонът трябва да е на първия екран.',
    ],
    'This page starts on PNG so you do not have to notice a format menu before the first run. You can still switch to JPG. Either way the zip is the download, and the original PDF is not replaced.',
    'Тази страница тръгва от PNG, за да не се налага да забележиш менюто за формат преди първото пускане. Пак можеш да минеш на JPG. И в двата случая сваляш zip, а оригиналният PDF не се подменя. На телефона изборът на DPI е под файла, не е скрит зад друг екран.'
  ),
];
