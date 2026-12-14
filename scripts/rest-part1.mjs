export const part1 = [];

function push(id, pack) {
  part1.push({ id, en: pack.en, bg: pack.bg });
}

const tailEn = ' Files larger than about 200 MB may exhaust the tab. The page warns you instead of pretending there is a fixed cloud quota. Nothing from the file is written to local storage. When you are done, the download on your device is the copy that remains.';
const tailBg = ' Файлове над около 200 MB могат да изчерпят раздела. Страницата предупреждава, вместо да се преструва, че има фиксирана квота в облак. От файла нищо не се пише в локалното хранилище. Като свършиш, сваленото копие на устройството е това, което остава.';

push('split-pdf', {
  en: {
    intro: [
      'Split PDF takes one document and writes the pages you name. You can keep a range such as 1-3,5, cut the file every N pages, or save each page as its own PDF inside a zip. The work happens in the browser.' + tailEn,
      'The range box understands commas and hyphens. 1-3,5 means pages 1, 2, 3 and 5. A trailing hyphen, such as 4-, means from that page through the last page. A backwards range such as 4-2 is rejected, and a number past the last page is rejected, with the valid span named in the message.',
    ],
    steps: [
      { name: 'Select one PDF', text: 'The file must start with a PDF header. A renamed text file is refused before any page is copied.' },
      { name: 'Choose a mode', text: 'Ranges, every N pages, or one PDF per page. For ranges, type the pages. For every N, set N.' },
      { name: 'Download', text: 'One output stays a PDF. Several outputs arrive as a zip named with -split.' },
    ],
    sections: [
      { heading: 'Which mode to use', paragraphs: [
        'Use a range when you already know the page numbers, for example the first three pages of a contract plus a signature page. Use every N when a scanner dumped a stack of two-page letters into one file and you want them separated. Use one PDF per page when another system accepts only single-page files.',
        'An empty range means every page, which is rarely what you want for a range split. Type the pages. The same syntax is used by Extract pages, which always returns one PDF of the pages you named rather than a zip of separate files.',
      ]},
      { heading: 'What the test checks', paragraphs: [
        'The unit tests parse 1-3,5 on a five-page file into the pages 1, 2, 3 and 5, and they reject page 99 and the range 4-2. The browser test types 1-2 on the five-page fixture, downloads a PDF, and checks that it opens with two pages.',
        'People often arrive with one long scan and a list of page numbers on paper. Type those numbers with commas. A repeated number is kept once, because the parser collects a set of pages rather than a bag. If you are cutting a stack of identical forms, Every N is the mode that matches, and N is the length of one form, not the number of forms. A two-page form inside a ten-page file with N set to 2 produces five PDFs. Check the first output before you send the zip: a cover sheet shifts every cut by one page. The original file is not changed. The download is a new file, and the suggested name ends with -split.zip or .pdf depending on how many pieces there are.',
      ]},
    ],
    faq: [
      { q: 'Can I split several PDFs at once?', a: 'No. This page takes one file. Merge first if the pages you want are in different files, then split the result.' },
      { q: 'Are the new files renumbered?', a: 'No page numbers are drawn. You get the original pages. Use Add page numbers afterwards if the new file needs them.' },
      { q: 'What if the PDF is password protected?', a: 'Unlock it first with the password you already know. Split does not guess passwords.' },
      { q: 'Does a zip from this tool contain anything else?', a: 'It contains the PDF pieces. It does not add a text file naming the site.' },
      { q: 'Will text stay selectable?', a: 'Yes. Pages are copied, not redrawn as pictures.' },
      { q: 'Why did I get one PDF instead of a zip?', a: 'A range that produces a single piece is downloaded as that PDF, so you do not have to unzip one file.' },
    ],
  },
  bg: {
    intro: [
      'Разделянето взима един документ и записва страниците, които посочиш. Можеш да запазиш диапазон като 1-3,5, да срежеш файла на всеки N страници или да запишеш всяка страница като отделен PDF в zip. Работата е в браузъра.' + tailBg,
      'Полето за диапазон разбира запетаи и тирета. 1-3,5 значи страници 1, 2, 3 и 5. Тире накрая, например 4-, значи от тази страница до последната. Обърнат диапазон като 4-2 се отказва, както и номер след последната страница, а съобщението казва валидния интервал.',
    ],
    steps: [
      { name: 'Избери един PDF', text: 'Файлът трябва да започва с PDF заглавка. Преименуван текстов файл се отказва, преди да се копира страница.' },
      { name: 'Избери режим', text: 'Диапазон, на всеки N страници или по един PDF на страница. За диапазон напиши страниците. За всеки N задай N.' },
      { name: 'Изтегли', text: 'Един резултат остава PDF. Няколко резултата идват като zip с -split в името.' },
    ],
    sections: [
      { heading: 'Кой режим за какво', paragraphs: [
        'Ползвай диапазон, когато знаеш номерата, например първите три страници на договор плюс страницата с подписа. Ползвай на всеки N, когато скенерът е събрал куп писма по две страници в един файл. Ползвай по една страница, когато друга система приема само едностранни файлове.',
        'Празен диапазон значи всички страници, което рядко е целта при разделяне по диапазон. Напиши страниците. Същият запис ползва и извличането, което винаги връща един PDF с посочените страници, а не zip от отделни файлове.',
      ]},
      { heading: 'Какво проверява тестът', paragraphs: [
        'Единичните тестове четат 1-3,5 върху файл с пет страници като страници 1, 2, 3 и 5 и отказват страница 99 и диапазона 4-2. Браузърният тест пише 1-2 върху пробния файл с пет страници, сваля PDF и проверява, че се отваря с две страници.',
        'Често идваш с един дълъг скан и номера на лист. Напиши ги със запетаи. Повторен номер се пази веднъж, защото разчитането събира множество страници, не торба. Ако режеш куп еднакви формуляри, режимът „на всеки N“ съвпада, а N е дължината на един формуляр, не броят формуляри. Формуляр от две страници в файл от десет страници при N равно на 2 дава пет PDF файла. Прегледай първия, преди да пратиш архива: заглавна страница измества всеки срез с една. Оригиналът не се променя. Сваленото е нов файл, а предложеното име завършва с -split.zip или .pdf според броя парчета. Ако браузърът попита къде да запише файла, това е неговият собствен прозорец. След сваляне можеш да продължиш с компресиране или завъртане, без да избираш файла пак: резултатът остава в паметта само за тази стъпка и не се пише на диска от нас.',
      ]},
    ],
    faq: [
      { q: 'Мога ли да разделя няколко PDF наведнъж?', a: 'Не. Тази страница взима един файл. Първо обедини, ако страниците са в различни файлове, после раздели резултата.' },
      { q: 'Новите файлове номерират ли се наново?', a: 'Не се рисуват номера. Получаваш оригиналните страници. После ползвай номериране, ако новият файл трябва да ги има.' },
      { q: 'Какво става, ако PDF е с парола?', a: 'Първо го отключи с паролата, която вече знаеш. Разделянето не налучква пароли.' },
      { q: 'Zip файлът съдържа ли нещо друго?', a: 'Съдържа PDF парчетата. Не добавя текстов файл с името на сайта.' },
      { q: 'Текстът остава ли избираем?', a: 'Да. Страниците се копират, не се прерисуват като картинки.' },
      { q: 'Защо получих един PDF вместо zip?', a: 'Диапазон, който дава едно парче, се сваля като този PDF, за да не разархивираш един файл.' },
    ],
  },
});

console.log('part1 tools', part1.length);
