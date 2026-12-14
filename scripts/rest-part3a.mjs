import { fromParas } from './article-factory.mjs';

const S = (a, b, c, d, e, f) => [
  { name: a, text: b },
  { name: c, text: d },
  { name: e, text: f },
];

const moreEn = (text) => text;
const moreBg = (text) => text;

export const part3a = [
  fromParas('delete-pdf-pages', {
    enHeads: ['How deletion works', 'What remains', 'Checks and limits'],
    bgHeads: ['Как става изтриването', 'Какво остава', 'Проверки и граници'],
    enSteps: S('Select one PDF', 'The page lists every page number after it reads the file.', 'Tick pages', 'Each row has a Delete checkbox. Leave at least one page unticked.', 'Download', 'The new file contains only the pages you did not tick. The name ends with -pages-removed.pdf.'),
    bgSteps: S('Избери един PDF', 'Страницата показва номерата, след като прочете файла.', 'Отметни страници', 'Всеки ред има поле „Изтрий“. Остави поне една страница без отметка.', 'Изтегли', 'Новият файл съдържа само неотметнатите страници. Името завършва с -pages-removed.pdf.'),
    enFaq: [
      { q: 'Can I delete every page?', a: 'No. The tool stops if nothing would remain. A PDF with zero pages is not a useful file.' },
      { q: 'Is the original overwritten?', a: 'No. You download a new file. The one you selected stays on disk until you delete it yourself.' },
      { q: 'Do page numbers inside the document update?', a: 'Numbers that were already drawn as part of the page art stay as they were. This tool does not reprint them. Use Add page numbers on the result if you need a fresh series.' },
      { q: 'Can I undo a tick?', a: 'Yes, clear the checkbox before you run the tool. After download, start over from the original if you removed the wrong page.' },
      { q: 'What about a password?', a: 'Unlock first. Delete does not guess passwords.' },
      { q: 'Will the kept pages stay selectable?', a: 'Yes. They are copied, not redrawn.' },
    ],
    bgFaq: [
      { q: 'Мога ли да изтрия всички страници?', a: 'Не. Инструментът спира, ако нищо не би останало. PDF без страници не е полезен файл.' },
      { q: 'Оригиналът презаписва ли се?', a: 'Не. Сваляш нов файл. Избраният остава на диска, докато сам не го изтриеш.' },
      { q: 'Номерата в документа обновяват ли се?', a: 'Номера, които вече са нарисувани като част от страницата, си остават. Този инструмент не ги печата наново. Ползвай номериране върху резултата, ако ти трябва нова поредица.' },
      { q: 'Мога ли да махна отметка?', a: 'Да, изчисти полето, преди да пуснеш инструмента. След сваляне тръгни пак от оригинала, ако си махнал грешна страница.' },
      { q: 'А паролата?', a: 'Първо отключи. Тук няма налучкване.' },
      { q: 'Останалите страници избираеми ли са?', a: 'Да. Копират се, не се прерисуват.' },
    ],
    enParas: [
      'Delete PDF pages removes the pages you tick and writes a new PDF with everything else, in the original order. It is the direct tool when a scan picked up a blank sheet or a cover you do not want to send.',
      'The list appears only after the file is read, so you see the real page count rather than a guess from the file name. Tick Delete on each page that should go. Pages you leave clear stay, and their relative order does not change.',
      'At least one page must remain. If you tick every row, the tool stops and says so. That is safer than producing an empty document that looks like a success.',
      'The browser test uses a two-page file with different page sizes. It ticks page 1, downloads, and checks that one page remains and that its width is the smaller second page. The check runs in both languages and at both the wide and the 390-pixel layout.',
      'Text on the kept pages stays selectable because the pages are copied. A password-protected file is refused until you unlock it. A file that is not a PDF, including one that was merely renamed, is refused after the header check.',
      'Above about 200 MB you get a warning. The limit is the memory of the tab. The site does not receive the file, does not store the result, and does not keep the list of page numbers you ticked.',
      'If you also need a new order, delete first and then organize, or the other way around, using Continue with after a download so the file stays in memory for the next tool.',
      'Compare the page count of the download with the number of boxes you left clear before you send it. A quick look at the first and last page catches a tick on the wrong row.',
    ],
    bgParas: [
      'Изтриването на страници маха отметнатите и записва нов PDF с всичко останало, в първоначалния ред. Това е прекият инструмент, когато сканът е взел празен лист или корица, която не искаш да пращаш.',
      'Списъкът се появява едва след като файлът е прочетен, така че виждаш истинския брой, а не догадка от името. Отметни „Изтрий“ на всяка страница, която трябва да изчезне. Неотметнатите остават и редът помежду им не се променя.',
      'Поне една страница трябва да остане. Ако отметнеш всички редове, инструментът спира и го казва. Това е по-безопасно от празен документ, който изглежда като успех.',
      'Браузърният тест ползва файл с две страници с различен размер. Отмята страница 1, сваля и проверява, че е останала една страница и че ширината ѝ е на по-малката втора. Проверката минава на двата езика и при широк прозорец, и при 390 пиксела.',
      'Текстът върху останалите страници се избира, защото страниците се копират. Файл с парола се отказва, докато не го отключиш. Файл, който не е PDF, включително само преименуван, се отказва след проверката на заглавката.',
      'Над около 200 MB има предупреждение. Границата е паметта на раздела. Сайтът не получава файла, не пази резултата и не пази списъка с отметките.',
      'Ако ти трябва и нов ред, първо изтрий и после подреди, или обратното, чрез „Продължи с“ след сваляне, за да остане файлът в паметта за следващия инструмент.',
      'Сравни броя страници на сваленото с броя полета, които си оставил празни, преди да пратиш файла. Поглед към първата и последната страница хваща отметка на грешен ред.',
    ],
    enMore: moreEn('Deletion does not renumber captions that were painted into the page, and it does not close up a table of contents that still cites the old page numbers. If the document has such a table, either edit it elsewhere or tell the reader the pages shifted. Blank pages are not detected automatically: you choose them. A page that looks blank in a thumbnail can still hold an image or a white text box, so open the download if the matter is sensitive. The checkbox is a normal form control, large enough to hit on a phone, and it has a visible label. You can clear it before running. After the file is written, the only undo is to start again from the original, which is why the original is never replaced in place.'),
    bgMore: moreBg('Изтриването не преномерира надписи, които са били нарисувани в страницата, и не оправя съдържание, което още сочи старите номера. Ако документът има такова съдържание, или го оправи другаде, или кажи на читателя, че страниците са се изместили. Празните страници не се познават автоматично: ти ги избираш. Страница, която изглежда празна в умален вид, може да крие картина или бял текст, затова отвори сваленото, ако материята е деликатна. Полето е обикновен контрол, достатъчно голям за телефон, и има видим надпис. Можеш да го изчистиш, преди да пуснеш. След като файлът е записан, единственото връщане е да започнеш пак от оригинала, затова оригиналът никога не се заменя на място.'),
  }),
];
