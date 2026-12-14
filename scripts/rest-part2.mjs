import { fromParas } from './article-factory.mjs';

const P = (id, spec) => fromParas(id, spec);
const steps3 = (a, b, c, d, e, f) => [
  { name: a, text: b },
  { name: c, text: d },
  { name: e, text: f },
];

export const part2 = [
  P('organize-pdf', {
    enHeads: ['What the buttons do', 'What we checked', 'Limits'],
    bgHeads: ['Какво правят бутоните', 'Какво проверихме', 'Граници'],
    enSteps: steps3(
      'Select one PDF', 'The page reads the page count and lists Page 1, Page 2 and so on.',
      'Move pages', 'Use Move up and Move down. There is no drag-only path, so a keyboard can do the whole job.',
      'Save the order', 'Download a new PDF. The original file is left where it was.'
    ),
    bgSteps: steps3(
      'Избери един PDF', 'Страницата прочита броя и показва Страница 1, Страница 2 и нататък.',
      'Премести страници', 'Ползвай „Премести нагоре“ и „Премести надолу“. Няма действие, което става само с влачене.',
      'Запази реда', 'Изтегли нов PDF. Оригиналът остава, където си е бил.'
    ),
    enFaq: [
      { q: 'Can I drag pages?', a: 'The reliable control is the buttons. They meet the need to reorder without a pointer.' },
      { q: 'Does this rotate pages?', a: 'No. Order and rotation are different. Use Rotate PDF for a turn.' },
      { q: 'Can I repeat a page?', a: 'Not from this list. The list is a permutation of the pages you already have. Extract can copy a range into a new file.' },
      { q: 'What if the file is encrypted?', a: 'Unlock it first. Organize does not ask for a password and does not guess one.' },
      { q: 'Will text stay selectable?', a: 'Yes. Pages are copied, not photographed.' },
      { q: 'How do I know the order stuck?', a: 'The browser test uses a two-page file whose pages have different sizes. After moving page 2 up, the first page of the download is the smaller one.' },
    ],
    bgFaq: [
      { q: 'Мога ли да влача страници?', a: 'Сигурното управление са бутоните. С тях редът се сменя и без мишка.' },
      { q: 'Това върти ли страниците?', a: 'Не. Редът и завъртането са различни. За завъртане ползвай съответния инструмент.' },
      { q: 'Мога ли да повторя страница?', a: 'Не от този списък. Той е подредба на страниците, които вече имаш.' },
      { q: 'Какво става със заключен файл?', a: 'Първо го отключи. Тук няма поле за парола и няма налучкване.' },
      { q: 'Текстът остава ли избираем?', a: 'Да. Страниците се копират, не се снимат.' },
      { q: 'Как се вижда, че редът е верен?', a: 'Тестът ползва файл с две страници с различен размер. След като втората се качи нагоре, първата страница на сваленото е по-малката.' },
    ],
    enParas: [
      'Organize PDF changes the order of pages inside one file. You do not pick a second document. The list shows every page as a number, and the buttons move that number up or down. The top of the list becomes page 1 of the download.',
      'This is the tool for a packet that was scanned back to front, or for a cover that landed at the end. It is not the tool for joining two PDFs. That is Merge. It is not the tool for throwing pages away. That is Delete pages.',
      'Each row is one page. Move up swaps it with the row above. Move down swaps it with the row below. The buttons stay available when a page is not already first or last. A screen reader gets the same names as the visible labels.',
      'You can walk the whole list with the keyboard. There is no step that exists only as a drag. If a future version adds dragging, the buttons will remain, because some people cannot drag.',
      'The automated check builds a PDF whose first page is about A4 and whose second page is much smaller. The test moves the second row up, downloads, and reads the page size. The first page of the result is the small one, so the order is not a cosmetic label.',
      'The same check runs in English and in Bulgarian, on a wide window and on a 390-pixel-wide window. The Bulgarian page uses the slug for ordering pages, and the buttons use Bulgarian names.',
      'Page size and rotation travel with the page. A landscape page stays landscape when you move it. Text that could be selected still can. Annotations are copied only as far as the PDF library copies them with the page.',
      'A password-protected file is refused with a message to unlock it first. A damaged file is refused with a message that it could not be read. Above about 200 MB the page warns you, because the limit is the memory of the tab, not a quota on a server. The result is not stored by the site. Download it if you want to keep it.',
    ],
    bgParas: [
      'Подреждането сменя реда на страниците в един файл. Не избираш втори документ. Списъкът показва всяка страница с номер, а бутоните местят този номер нагоре или надолу. Върхът на списъка става първа страница на сваленото.',
      'Това е инструментът за пакет, сканиран наобратно, или за корица, която е излязла накрая. Не е инструментът за събиране на два PDF файла. Това е обединяването. Не е инструментът за изхвърляне на страници. Това е изтриването.',
      'Всеки ред е една страница. „Премести нагоре“ я разменя с горния ред. „Премести надолу“ я разменя с долния. Бутоните са налични, когато страницата не е вече първа или последна. Четецът на екрана получава същите имена като видимите надписи.',
      'Целият списък се минава от клавиатурата. Няма стъпка, която съществува само като влачене. Ако по-късно се появи влачене, бутоните остават, защото не всеки може да влачи.',
      'Автоматичната проверка прави PDF, чиято първа страница е около A4, а втората е много по-малка. Тестът качва втория ред нагоре, сваля файла и чете размера. Първата страница на резултата е малката, така че редът не е само етикет.',
      'Същата проверка минава на български и на английски, на широк прозорец и на прозорец широк 390 пиксела. Българската страница ползва адреса за подреждане на страници, а бутоните са с български имена.',
      'Размерът и завъртането пътуват със страницата. Хоризонтална страница си остава хоризонтална, като я преместиш. Текстът, който се е избирал, пак се избира. Бележките се копират само доколкото библиотеката ги носи заедно със страницата.',
      'Файл с парола се отказва със съобщение първо да го отключиш. Повреден файл се отказва със съобщение, че не е прочетен. Над около 200 MB страницата предупреждава, защото границата е паметта на раздела, не квота на сървър. Сайтът не пази резултата. Изтегли го, ако искаш да остане при теб.',
    ],
    enMore: 'Work through the list once and then download, rather than moving the same page several times without looking. The numbers in the list are the original page numbers, so after you move page 5 to the top the label still says 5 until you read the new file. That is deliberate: it tells you which source page landed where. Open the download and confirm the first page is the one you wanted before you attach it to an email. If the packet also needs a turn, rotate after organizing, using Continue with, so you do not hunt for the file on disk. Continue with keeps the result in memory only. Refreshing the page clears it. If the list never appears, the file was not a readable PDF; the message on the page says what to do next, usually to pick another file or to unlock this one. Two people can run the tool on two computers and get the same bytes from the same input, because there is no account and no server copy that could diverge.',
    bgMore: 'Мини списъка веднъж и после изтегли, вместо да местиш една и съща страница много пъти, без да гледаш. Номерата в списъка са оригиналните, така че след като качиш страница 5 най-отгоре, етикетът пак казва 5, докато не отвориш новия файл. Това е нарочно: показва коя изходна страница къде е отишла. Отвори сваленото и провери, че първата страница е тази, която искаш, преди да я пратиш по пощата. Ако пакетът трябва и да се завърти, завърти след подреждането чрез „Продължи с“, за да не търсиш файла на диска. „Продължи с“ държи резултата само в паметта. Презареждането на страницата го изчиства. Ако списъкът изобщо не се появи, файлът не е бил четим PDF; съобщението казва какво следва, обикновено да избереш друг файл или първо да отключиш този. Двама души на два компютъра получават същите байтове от един и същ вход, защото няма профил и няма сървърно копие, което да се разминава. Запази и оригинала, докато не сравниш първата и последната страница.',
  }),
];
