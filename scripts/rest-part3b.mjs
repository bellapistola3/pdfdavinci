import { fromParas } from './article-factory.mjs';

const S = (a, b, c, d, e, f) => [
  { name: a, text: b },
  { name: c, text: d },
  { name: e, text: f },
];

export const part3b = [
  fromParas('extract-pdf-pages', {
    enHeads: ['How the range works', 'Extract versus split', 'What we checked'],
    bgHeads: ['Как се чете диапазонът', 'Извличане или разделяне', 'Какво проверихме'],
    enSteps: S('Select one PDF', 'The file is checked for a PDF header before any page is copied.', 'Type the pages', 'Use the same syntax as Split: 1-3,5 or 4- for “from here to the end”.', 'Download one PDF', 'You always get a single PDF of those pages, in the order you typed them.'),
    bgSteps: S('Избери един PDF', 'Файлът се проверява за PDF заглавка, преди да се копира страница.', 'Напиши страниците', 'Същият запис като при разделяне: 1-3,5 или 4- за „оттук до края“.', 'Изтегли един PDF', 'Винаги получаваш един PDF с тези страници, в реда, в който си ги написал.'),
    enFaq: [
      { q: 'Can the pages come out in a new order?', a: 'Yes. The order you type is the order in the download. 3,1 copies page 3 and then page 1.' },
      { q: 'Why not use Split?', a: 'Split can hand you a zip of many files. Extract always hands you one PDF, which is what you want when the pages belong together.' },
      { q: 'What if I leave the box empty?', a: 'An empty range means every page, so the download matches the original page count. Type the pages you actually want.' },
      { q: 'Are pages redrawn?', a: 'No. They are copied, so text stays selectable.' },
      { q: 'What if a number is too high?', a: 'The tool stops and tells you the last valid page. Nothing is downloaded.' },
      { q: 'Does this work on a phone?', a: 'Yes. The range field and the button sit in the page, and the same check runs at a 390-pixel width.' },
    ],
    bgFaq: [
      { q: 'Страниците могат ли да излязат в нов ред?', a: 'Да. Редът, в който ги пишеш, е редът в сваленото. 3,1 копира страница 3 и после страница 1.' },
      { q: 'Защо не ползвам разделяне?', a: 'Разделянето може да даде zip с много файлове. Извличането винаги дава един PDF, когато страниците трябва да останат заедно.' },
      { q: 'Какво става, ако оставя полето празно?', a: 'Празен диапазон значи всички страници, така че сваленото повтаря броя на оригинала. Напиши страниците, които наистина искаш.' },
      { q: 'Страниците прерисуват ли се?', a: 'Не. Копират се и текстът остава избираем.' },
      { q: 'Какво става при твърде голям номер?', a: 'Инструментът спира и казва последната валидна страница. Нищо не се сваля.' },
      { q: 'Работи ли на телефон?', a: 'Да. Полето и бутонът са на страницата, а същата проверка минава при ширина 390 пиксела.' },
    ],
    enParas: [
      'Extract pages copies the pages you name into one new PDF. It is the tool for “send only pages 2 and 4” when those pages should stay a single attachment rather than a pile of files.',
      'The range uses commas and hyphens. 1-3,5 is pages 1, 2, 3 and 5. A number past the end is an error, not a silent skip. A range written backwards, such as 4-2, is an error too.',
      'The browser test opens a two-page file whose second page is smaller, types 2, downloads, and checks that the file has one page and that the page is the small one. That proves the number you type is the page you get, not merely a label.',
      'English and Bulgarian pages share the syntax, because page numbers are digits. The Bulgarian slug is the phrase for pulling pages out of a PDF. The button says extract, not upload.',
      'Password-protected files are refused until you unlock them. Renamed files that are not PDFs are refused at the header. The original file is not modified. The site does not keep the download.',
      'If you need every page as its own file, use Split in the “each page” mode instead. Extract is the wrong tool for that job, and the page says so in the comparison above.',
      'Very large files depend on the memory of the tab. Above about 200 MB you are warned. Closing the tab drops the result. Download is the copy you keep.',
      'After you download, Continue with can send that smaller PDF to compress or rotate without you picking the file from the disk again. The hand-off stays in memory.',
    ],
    bgParas: [
      'Извличането копира посочените страници в един нов PDF. Това е инструментът за „прати само страници 2 и 4“, когато те трябва да останат един файл, а не куп отделни.',
      'Диапазонът ползва запетаи и тирета. 1-3,5 са страници 1, 2, 3 и 5. Номер след края е грешка, не тихо прескачане. Диапазон наобратно, като 4-2, също е грешка.',
      'Браузърният тест отваря файл с две страници, от които втората е по-малка, пише 2, сваля и проверява, че файлът има една страница и че тя е малката. Така номерът, който пишеш, е страницата, която получаваш.',
      'Българската и английската страница делят същия запис, защото номерата са цифри. Българският адрес е за изваждане на страници от PDF. Бутонът казва извлечи, не качи.',
      'Файлове с парола се отказват, докато не ги отключиш. Преименувани файлове, които не са PDF, се отказват по заглавката. Оригиналът не се променя. Сайтът не пази сваленото.',
      'Ако всяка страница трябва да е отделен файл, ползвай разделяне в режима „всяка страница“. Извличането не е за тази работа.',
      'Много големите файлове опират до паметта на раздела. Над около 200 MB има предупреждение. Затварянето на раздела маха резултата. Сваленото е копието, което пазиш.',
      'След сваляне „Продължи с“ може да прати по-малкия PDF към компресиране или завъртане, без да го избираш пак от диска. Предаването остава в паметта.',
    ],
    enMore: 'People mix this up with delete. Delete throws pages away and keeps the rest in their old order. Extract builds a new file from the pages you listed, and it can repeat a page if you type the number twice only when the parser keeps a set — it does not. Typing 2,2 still yields page 2 once. If you need two copies, run the tool twice or merge the download with itself. Check the page count of the download against how many distinct numbers you typed before you send it to someone else.',
    bgMore: 'Хората го бъркат с изтриването. Изтриването маха страници и пази останалите в стария ред. Извличането прави нов файл от изброените страници. Повторен номер се пази веднъж: 2,2 пак дава страница 2 един път. Ако ти трябват две копия, пусни инструмента два пъти или обедини сваленото със себе си. Свери броя страници на сваленото с броя различни номера, преди да го пратиш на някого.',
    enExtra: 'On a 390-pixel-wide screen the file button sits high on the page, under a short heading, and the primary button stays in a bar at the bottom once a file is chosen so you do not hunt for it. The range field is a normal text box. Nothing about this tool is hidden behind a sign-in, and running it does not create a request that carries the PDF. If you are unsure which pages you need, open the PDF in the browser’s own viewer first and note the numbers, then come back. The download name ends with -extract.pdf so it does not overwrite the original if your browser saves into the same folder.',
    bgExtra: 'Полето за страници е обикновен текст, не падащо меню, защото диапазоните са различни при всеки файл. На телефона то стои под избрания файл, а основният бутон е долу на екрана, за да се стига с палец. Ако сбъркаш номера, съобщението казва докъде стига файлът, вместо да мълчи. Няма скрит режим, който праща файла към сървър, докато се извлича. Името на сваленото завършва с -extract.pdf, за да не презапише оригинала, ако браузърът пази в същата папка. Ако не си сигурен в номерата, отвори PDF в собствения четец на браузъра, запиши ги и се върни. След това сравни първата страница на сваленото с номера, който си написал пръв, защото редът в полето е редът във файла. Ако файлът е сканиран и страниците са обърнати, първо ги завърти, после извади нужните.',
  }),
];
