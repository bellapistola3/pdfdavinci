import { fromParas } from './article-factory.mjs';

const S = (a, b, c, d, e, f) => [{ name: a, text: b }, { name: c, text: d }, { name: e, text: f }];
const faq = (pairs) => pairs.map(([q, a]) => ({ q, a }));

function tool(id, enHeads, bgHeads, enSteps, bgSteps, enFaq, bgFaq, enParas, bgParas, enExtra, bgExtra) {
  return fromParas(id, { enHeads, bgHeads, enSteps, bgSteps, enFaq, bgFaq, enParas, bgParas, enExtra, bgExtra });
}

const headsE = ['What it does', 'What we checked', 'Limits'];
const headsB = ['Какво прави', 'Какво проверихме', 'Граници'];

export const part3d = [
  tool(
    'compress-pdf',
    headsE, headsB,
    S('Select one PDF', 'Light is the default, so a small text file is not redrawn by accident.', 'Choose a level', 'Light rewrites structure only. Recommended and Strong redraw pages as images. Strong warns that text will not stay selectable.', 'Download', 'If the new file would be larger, you get the original bytes and the line says it was already optimized.'),
    S('Избери един PDF', 'Лекото ниво е по подразбиране, за да не се прерисува малък текстов файл случайно.', 'Избери ниво', 'Лекото пипа само структурата. Препоръчаното и силното прерисуват страниците като картинки. Силното казва, че текстът няма да се избира.', 'Изтегли', 'Ако новият файл би станал по-голям, получаваш оригиналните байтове и редът казва, че вече е оптимизиран.'),
    faq([
      ['Does Light always get smaller?', 'No. On an already tidy file the structural rewrite can be larger, and then you are given the original instead.'],
      ['Will Recommended keep selectable text?', 'No. Recommended redraws pages as JPEG images at 150 DPI. Only Light keeps the original text layer.'],
      ['What does Strong change?', 'It redraws at 72 DPI with heavier JPEG compression and says plainly that text will not be selectable.'],
      ['Is there a target size such as under 1 MB?', 'Not on this page. You see the before and after size when the copy is actually smaller.'],
      ['Can I compress several files at once?', 'No. One PDF at a time. Merge first if you need a single attachment, then compress that.'],
      ['Where does the file go?', 'It stays in the browser. The test downloads a PDF and checks that it still has the same page count.'],
    ]),
    faq([
      ['Лекото винаги ли смалява?', 'Не. При вече подреден файл презаписът може да е по-голям и тогава получаваш оригинала.'],
      ['Препоръчаното пази ли избираем текст?', 'Не. То прерисува страниците като JPEG на 150 DPI. Само лекото пази текстовия слой.'],
      ['Какво променя силното?', 'Прерисува на 72 DPI с по-тежка JPEG компресия и казва ясно, че текстът няма да се избира.'],
      ['Има ли цел като под 1 MB?', 'Не на тази страница. Виждаш размера преди и след, когато копието наистина е по-малко.'],
      ['Мога ли да компресирам няколко файла наведнъж?', 'Не. По един PDF. Първо обедини, ако ти трябва един файл, после го компресирай.'],
      ['Къде отива файлът?', 'Остава в браузъра. Тестът сваля PDF и проверява, че броят страници е същият.'],
    ]),
    [
      'Compress PDF tries to make a smaller copy of one file. It never returns a larger file. If the attempt does not shrink the bytes, the download is the original and the summary says it was already optimized.',
      'Light mode only rewrites the PDF structure and clears document info fields. Text stays selectable. It is the right first try for a text contract. On the five-page fixture it often cannot beat the original, and that result is a success, not a failure.',
      'Recommended redraws each page as a JPEG around 150 DPI and rebuilds the PDF. Strong does the same at 72 DPI with a lower JPEG quality. Both modes turn the page into a picture, so you cannot select the text afterwards. The menu says that before you run it.',
      'The browser test uses Light on the five-page A4 fixture, downloads, and checks that the PDF still opens with 5 pages. It does not claim a percentage, because this particular file has little to strip. A scanned, image-heavy file is where Recommended and Strong show a real drop.',
      'Page size is taken from the PDF, not assumed to be A4, so a landscape page stays landscape when it is redrawn. A password-protected file must be unlocked first. A non-PDF is refused at the header.',
      'There is no slider for “under 2 MB”. If you need a specific ceiling, try Recommended, look at the size, and try Strong only if you can accept pictures instead of text. The site does not keep either copy.',
      'Above about 200 MB the page warns you. Redrawing a long file needs memory for each page image. If the tab becomes unresponsive, start over with Light or with fewer pages via Extract first.',
      'After a smaller file downloads, you can continue with merge or rotate. The hand-off is in memory only. Refreshing the page clears it.',
    ],
    [
      'Компресирането се опитва да направи по-малко копие на един файл. Никога не връща по-голям файл. Ако опитът не смали байтовете, сваленото е оригиналът и редът казва, че вече е оптимизиран.',
      'Лекият режим презаписва само структурата и изчиства инфо полетата. Текстът остава избираем. Това е първият опит за текстов договор. Върху пробния файл с пет страници често не бие оригинала и този резултат е успех, не провал.',
      'Препоръчаното прерисува всяка страница като JPEG около 150 DPI и сглобява PDF наново. Силното прави същото на 72 DPI с по-ниско JPEG качество. И двата режима правят страницата на картинка, така че текстът после не се избира. Менюто го казва, преди да пуснеш.',
      'Браузърният тест ползва лекото ниво върху пробния A4 файл с пет страници, сваля и проверява, че PDF се отваря с 5 страници. Не обещава процент, защото този файл няма много за махане. Сканиран файл с много картинки е мястото, където препоръчаното и силното показват реален спад.',
      'Размерът на страницата се взима от PDF, не се предполага A4, затова хоризонтална страница си остава такава, когато се прерисува. Файл с парола първо се отключва. Файл, който не е PDF, се отказва по заглавката.',
      'Няма плъзгач „под 2 MB“. Ако ти трябва таван, пробвай препоръчаното, виж размера и пробвай силното само ако приемаш картинки вместо текст. Сайтът не пази нито едното копие.',
      'Над около 200 MB има предупреждение. Прерисуването на дълъг файл иска памет за всяка картинка. Ако разделът спре да отговаря, започни пак с лекото или с по-малко страници през извличане.',
      'След като по-малкият файл се свали, можеш да продължиш с обединяване или завъртане. Предаването е само в паметта. Презареждането го изчиства.',
    ],
    'On a phone the level menu is under the file and the button stays in the bottom bar. Light is preselected so a quick tap does not rasterize a contract. Read the option text before you change it. The summary line is the only size claim this page makes, and only after the bytes are known.',
    'На телефона менюто за нивото е под файла, а бутонът стои в лентата отдолу. Лекото е избрано предварително, за да не превърнеш договор в картинки с едно натискане. Прочети текста на опцията, преди да я смениш. Редът с размера е единственото твърдение за големина и то идва едва след като байтовете са известни. Оригиналът в папката не се подменя.'
  ),
];
