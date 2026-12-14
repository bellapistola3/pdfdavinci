import { fromParas } from './article-factory.mjs';

const S = (a, b, c, d, e, f) => [
  { name: a, text: b },
  { name: c, text: d },
  { name: e, text: f },
];

export const part3c = [
  fromParas('rotate-pdf', {
    enHeads: ['What changes', 'What we checked', 'Limits'],
    bgHeads: ['Какво се променя', 'Какво проверихме', 'Граници'],
    enSteps: S('Select one PDF', 'The header is checked before any page is turned.', 'Pick an angle', '90, 180 or 270 degrees is added to the rotation the page already has.', 'Download', 'The file is named with -rotated. Open it and confirm the first page faces the way you wanted.'),
    bgSteps: S('Избери един PDF', 'Заглавката се проверява, преди страница да се завърти.', 'Избери ъгъл', '90, 180 или 270 градуса се добавят към завъртането, което страницата вече има.', 'Изтегли', 'Името е с -rotated. Отвори файла и виж дали първата страница гледа накъдето искаш.'),
    enFaq: [
      { q: 'Can I turn a single page?', a: 'This page turns every page by the same angle. To reorder as well, use Organize after or before.' },
      { q: 'Does 90 degrees clockwise match the menu?', a: 'The control adds 90, 180 or 270 degrees in the PDF rotation field. The browser test expects 90 degrees on a page that started at 0.' },
      { q: 'Is the text still selectable?', a: 'Yes. Rotation does not redraw the page as a picture.' },
      { q: 'What if the page was already sideways?', a: 'The angle is added to the current rotation, not forced to an absolute direction. A page that was already at 90 becomes 180 when you add 90.' },
      { q: 'Will this shrink the file?', a: 'No. Use Compress if size is the problem.' },
      { q: 'Does a phone layout hide the angle?', a: 'No. The menu is under the file, and the button stays reachable. The same download is checked at 390 pixels wide.' },
    ],
    bgFaq: [
      { q: 'Мога ли да завъртя само една страница?', a: 'Тази страница завърта всички с един и същ ъгъл. За ред ползвай подреждане преди или след това.' },
      { q: '90 градуса съвпадат ли с менюто?', a: 'Контролът добавя 90, 180 или 270 градуса към полето за завъртане. Тестът очаква 90 градуса върху страница, която е тръгнала от 0.' },
      { q: 'Текстът остава ли избираем?', a: 'Да. Завъртането не прерисува страницата като картинка.' },
      { q: 'Ако страницата вече е настрани?', a: 'Ъгълът се добавя към текущото завъртане. Страница, която вече е на 90, става на 180, ако добавиш още 90.' },
      { q: 'Файлът смалява ли се?', a: 'Не. За размер ползвай компресиране.' },
      { q: 'На телефона ъгълът скрива ли се?', a: 'Не. Менюто е под файла, а бутонът се стига. Същото сваляне се проверява при ширина 390 пиксела.' },
    ],
    enParas: [
      'Rotate PDF turns every page of one file by 90, 180 or 270 degrees. Use it when a phone scan came out sideways or a landscape drawing was saved as portrait. The pages stay real PDF pages. They are not flattened into images.',
      'The angle is added to whatever rotation the page already stores. If you run 90 degrees twice, you have turned the page 180 degrees in total. Start over from the original if you overshoot, because the download is a new file and the original is untouched.',
      'There is no per-page angle on this screen. Every page receives the same turn. If only the cover is wrong, rotate the whole file and then, if needed, split the cover off, rotate it back with a second pass, and merge. That is clumsier than a per-page tool, and it is the honest limit of this page.',
      'The browser test opens the five-page A4 fixture, leaves the angle at 90, downloads, and reads the rotation of the first page. It must be 90 degrees, and the page count must stay 5. The same steps run in English and Bulgarian, on a 1440-pixel window and a 390-pixel window.',
      'A password-protected file is refused until you unlock it. A renamed non-PDF is refused at the header. Nothing is sent to a server while the pages turn. You can watch the Network tab if you want to confirm that for yourself.',
      'Text, vector lines and embedded images keep their place on the page. A stamp that was drawn upright will turn with the page, which is what you want for a sideways scan and what you should check if the stamp was meant to stay level.',
      'Large files are limited by the tab’s memory. Above about 200 MB the page warns you. The result is not stored by the site. Download it if you want to keep it, then you can continue with compress or merge without picking the file from disk again.',
      'If the download still looks wrong, open it beside the original. Compare page 1 only. A mismatch usually means the page already had a rotation and the angle was added, not that the file was skipped.',
    ],
    bgParas: [
      'Завъртането обръща всяка страница на един файл с 90, 180 или 270 градуса. Ползва се, когато скан от телефона е излязъл настрани или чертежът е записан като портрет. Страниците остават истински PDF страници. Не се сплескват в картинки.',
      'Ъгълът се добавя към завъртането, което страницата вече пази. Ако пуснеш 90 градуса два пъти, общо си я обърнал на 180. Тръгни пак от оригинала, ако прекали, защото сваленото е нов файл, а оригиналът не е пипан.',
      'На този екран няма отделен ъгъл за всяка страница. Всички получават едно и също завъртане. Ако само корицата е грешна, завърти целия файл, после при нужда отдели корицата, върни я с второ минаване и обедини. Това е по-тромаво от инструмент за една страница и е честната граница на тази страница.',
      'Браузърният тест отваря пробния файл с пет страници A4, оставя ъгъла на 90, сваля и чете завъртането на първата страница. Трябва да е 90 градуса, а броят страници да остане 5. Същите стъпки минават на български и английски, при 1440 и при 390 пиксела.',
      'Файл с парола се отказва, докато не го отключиш. Преименуван файл, който не е PDF, се отказва по заглавката. Докато страниците се въртят, нищо не се праща към сървър. Можеш да гледаш раздела Network, ако искаш да се увериш.',
      'Текстът, векторните линии и вградените картинки остават на местата си върху страницата. Печат, който е бил изправен, се завърта заедно със страницата. Това е желаното при крив скан и това, което трябва да провериш, ако печатът е трябвало да стои прав.',
      'Големите файлове опират до паметта на раздела. Над около 200 MB има предупреждение. Сайтът не пази резултата. Изтегли го, ако искаш да остане, и после можеш да продължиш с компресиране или обединяване, без да избираш файла пак от диска.',
      'Ако сваленото пак изглежда грешно, отвори го до оригинала. Сравни само първата страница. Разминаване обикновено значи, че страницата вече е имала завъртане и ъгълът се е добавил, а не че файлът е прескочен.',
    ],
    enExtra: 'The angle menu is a normal select, so it works with a keyboard and a screen reader. There is no gesture you must perform. On a phone the select sits under the file name and the primary button stays in the bottom bar after the file is chosen. If you need the opposite direction, 270 degrees is the other way from 90. 180 degrees is upside down. Pick one, download, and look before you send the file on.',
    bgExtra: 'Менюто за ъгъла е обикновен избор, затова работи с клавиатура и с четец на екрана. Няма жест, който си длъжен да направиш. На телефона изборът е под името на файла, а основният бутон стои в лентата отдолу, след като файлът е избран. Ако ти трябва обратната посока, 270 градуса са другият път спрямо 90. 180 градуса са с главата надолу. Избери едно, изтегли и погледни, преди да пратиш файла нататък. Оригиналът в папката не се подменя от този бутон. Ако след сваляне страницата пак е настрани, значи към старото завъртане се е добавил новият ъгъл, а не че файлът е останал непроменен.',
  }),
];
