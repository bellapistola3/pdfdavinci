import type { SupportedLang } from '@/lib/tools/registry';
import { NEW_TOOL_ARTICLES } from './newToolArticles';
export interface ToolArticle {
  intro: string[];
  steps: { name: string; text: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  faq: { q: string; a: string }[];
  table?: { caption: string; headers: string[]; rows: string[][] };
}
const ARTICLES: Record<string, Record<SupportedLang, ToolArticle>> = {
  "merge-pdf": {
    "en": {
      "intro": [
        "Merge PDF joins two or more PDF files into one, in the order you set on the page. The bytes are read in your browser. Nothing is posted to PDFDaVinci, so a contract, a scan, or a draft never becomes a request in the Network tab.",
        "Use it when a form, an appendix and a signed page need to travel as one attachment, or when a scanner saved every sheet as its own file. The tool copies pages. It does not retype them, and it does not add a credit line."
      ],
      "steps": [
        {
          "name": "Select the PDFs",
          "text": "Use Select PDFs or drop several files. Each file is checked for a real PDF header, not only a .pdf name."
        },
        {
          "name": "Put them in order",
          "text": "Move a file up or down with the buttons. The top file becomes the first pages of the result."
        },
        {
          "name": "Merge and download",
          "text": "Choose Merge PDFs. When the result appears, choose Download. The name ends with -merged.pdf."
        }
      ],
      "sections": [
        {
          "heading": "What stays the same",
          "paragraphs": [
            "Each page keeps its own size and rotation. An A4 page followed by a landscape drawing stays landscape. Text that was selectable stays selectable, because the pages are copied rather than photographed.",
            "If one file asks for an open password, merge stops and tells you to unlock that file first. Passwords are not guessed, and a locked file is not skipped in silence."
          ]
        },
        {
          "heading": "A check we ran",
          "paragraphs": [
            "A browser test selects a 5-page A4 PDF and a 3-page A4 PDF, runs Merge, downloads the file, and opens it with a separate PDF reader. The result has 8 pages. The same steps run in English and Bulgarian, on a 1440-pixel window and a 390-pixel window."
          ]
        },
        {
          "heading": "When another tool fits better",
          "paragraphs": [
            "If you only need a few pages from one file, Extract pages is the smaller job. If the pages are already in one file but in the wrong order, Organize changes that order without a second file. Merge does not shrink images; Compress is a separate step.",
            "Very large files are limited by the memory of the tab. Above about 200 MB the page warns you. Closing the tab drops the in-memory result. The download on your device is the copy you keep.",
            "After a successful download you can continue with another tool without choosing the file again. The result stays in memory for that hop only. It is not written to local storage, and the next tool still runs on this device. If you need a different order, start over and move the files before merging again. Bookmarks, links and comments on a page are kept only when the PDF library can copy them with the page. If a page looks simpler than the original, open the source and compare that page before you send the merged file."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I add a file after the first selection?",
          "a": "Yes. New files go to the end, and you can move them before you merge."
        },
        {
          "q": "Will fonts be substituted?",
          "a": "No new text is drawn. The original page content is copied, so embedded fonts stay with those pages."
        },
        {
          "q": "Does the site keep a copy?",
          "a": "No. The result lives in the tab until you download it or close the page."
        },
        {
          "q": "Can I merge a PDF with a JPG here?",
          "a": "No. Turn the images into a PDF with JPG to PDF, then merge that PDF with the others."
        },
        {
          "q": "Why might the download be larger than the inputs added together?",
          "a": "Copying pages can rewrite the file structure. The promise is the page count and the order, not a smaller byte size."
        },
        {
          "q": "What if a file is damaged?",
          "a": "The tool stops and names the file it could not read. Remove that file and try the others."
        }
      ]
    },
    "bg": {
      "intro": [
        "Обединяването събира два или повече PDF файла в един, в реда, който подредиш на страницата. Байтовете се четат в браузъра. Нищо не се праща към PDFDaVinci, така че договорът или сканираният документ не става заявка в раздела Network.",
        "Ползва се, когато формуляр, приложение и подписана страница трябва да тръгнат като един файл, или когато скенерът е записал всеки лист отделно. Инструментът копира страници. Не ги преписва и не слага ред с името на сайта."
      ],
      "steps": [
        {
          "name": "Избери PDF файловете",
          "text": "Натисни „Избери PDF файлове“ или ги пусни в полето. Всеки файл се проверява за истинско PDF начало, не само за разширение .pdf."
        },
        {
          "name": "Подреди ги",
          "text": "Мести файл нагоре или надолу с бутоните. Най-горният файл става първите страници на резултата."
        },
        {
          "name": "Обедини и изтегли",
          "text": "Натисни „Обедини PDF“. Когато резултатът се появи, избери „Изтегли“. Името завършва с -merged.pdf."
        }
      ],
      "sections": [
        {
          "heading": "Какво остава същото",
          "paragraphs": [
            "Всяка страница пази размера и завъртането си. A4, последвана от хоризонтален чертеж, остава хоризонтална. Текстът, който се е избирал, продължава да се избира, защото страниците се копират, а не се снимат.",
            "Ако някой файл поиска парола за отваряне, обединяването спира и казва първо да го отключиш. Пароли не се налучкват и заключен файл не се прескача мълчаливо."
          ]
        },
        {
          "heading": "Проверка, която пуснахме",
          "paragraphs": [
            "Браузърен тест избира PDF с 5 страници A4 и PDF с 3 страници A4, пуска обединяване, сваля файла и го отваря с отделен четец. Резултатът има 8 страници. Същите стъпки минават на български и на английски, при прозорец 1440 пиксела и при 390."
          ]
        },
        {
          "heading": "Кога друг инструмент е по-подходящ",
          "paragraphs": [
            "Ако ти трябват само няколко страници от един файл, извличането е по-малката работа. Ако страниците вече са в един файл, но в грешен ред, подреждането сменя реда без втори файл. Обединяването не смалява снимките; компресирането е отделна стъпка.",
            "Много големите файлове опират до паметта на раздела. Над около 200 MB страницата предупреждава. Като затвориш раздела, резултатът в паметта изчезва. Копието, което пазиш, е сваленият файл.",
            "След успешно изтегляне можеш да продължиш с друг инструмент, без да избираш файла отново. Резултатът остава в паметта само за тази стъпка. Не се записва в локалното хранилище и следващият инструмент пак работи на това устройство. Ако редът не е верният, започни отначало и премести файловете преди ново обединяване. Отметки, връзки и бележки по страницата се пазят само когато библиотеката може да ги копира заедно със страницата. Ако някоя страница изглежда по-проста от оригинала, сравни я с източника, преди да пратиш обединения файл."
          ]
        },
        {
          "heading": "Бележка за този инструмент",
          "paragraphs": [
            "След обединяване отвори първата и последната страница на сваленото и ги сравни с първия и последния файл в списъка. Ако някой файл е бил с различна големина на страницата, тя трябва да си остане такава. Не очаквай по-малък файл: копирането не е компресия. Ако ти трябва по-малък размер, пусни компресиране след това."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Подреди файловете още веднъж с бутоните, ако първата страница на сваленото не е тази, която очакваш. Бутоните работят и без мишка. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "Мога ли да добавя файл след първия избор?",
          "a": "Да. Новите файлове отиват накрая и можеш да ги преместиш, преди да обединиш."
        },
        {
          "q": "Шрифтовете сменят ли се?",
          "a": "Не се рисува нов текст. Копира се съдържанието на страницата, затова вградените шрифтове остават с нея."
        },
        {
          "q": "Сайтът пази ли копие?",
          "a": "Не. Резултатът е в раздела, докато не го изтеглиш или не затвориш страницата."
        },
        {
          "q": "Мога ли да обединя PDF със снимка тук?",
          "a": "Не. Първо направи PDF от снимките с JPG в PDF, после го обедини с останалите."
        },
        {
          "q": "Защо сваленият файл понякога е по-голям от сбора на входните?",
          "a": "Копирането може да пренапише структурата. Обещанието е броят страници и редът, не по-малкият размер."
        },
        {
          "q": "Какво става с повреден файл?",
          "a": "Инструментът спира и посочва файла, който не е прочел. Махни го и пробвай останалите."
        }
      ]
    }
  },
  "split-pdf": {
    "en": {
      "intro": [
        "Split PDF takes one document and writes the pages you name. You can keep a range such as 1-3,5, cut the file every N pages, or save each page as its own PDF inside a zip. The work happens in the browser. Files larger than about 200 MB may exhaust the tab. The page warns you instead of pretending there is a fixed cloud quota. Nothing from the file is written to local storage. When you are done, the download on your device is the copy that remains.",
        "The range box understands commas and hyphens. 1-3,5 means pages 1, 2, 3 and 5. A trailing hyphen, such as 4-, means from that page through the last page. A backwards range such as 4-2 is rejected, and a number past the last page is rejected, with the valid span named in the message."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The file must start with a PDF header. A renamed text file is refused before any page is copied."
        },
        {
          "name": "Choose a mode",
          "text": "Ranges, every N pages, or one PDF per page. For ranges, type the pages. For every N, set N."
        },
        {
          "name": "Download",
          "text": "One output stays a PDF. Several outputs arrive as a zip named with -split."
        }
      ],
      "sections": [
        {
          "heading": "Which mode to use",
          "paragraphs": [
            "Use a range when you already know the page numbers, for example the first three pages of a contract plus a signature page. Use every N when a scanner dumped a stack of two-page letters into one file and you want them separated. Use one PDF per page when another system accepts only single-page files.",
            "An empty range means every page, which is rarely what you want for a range split. Type the pages. The same syntax is used by Extract pages, which always returns one PDF of the pages you named rather than a zip of separate files."
          ]
        },
        {
          "heading": "What the test checks",
          "paragraphs": [
            "The unit tests parse 1-3,5 on a five-page file into the pages 1, 2, 3 and 5, and they reject page 99 and the range 4-2. The browser test types 1-2 on the five-page fixture, downloads a PDF, and checks that it opens with two pages.",
            "People often arrive with one long scan and a list of page numbers on paper. Type those numbers with commas. A repeated number is kept once, because the parser collects a set of pages rather than a bag. If you are cutting a stack of identical forms, Every N is the mode that matches, and N is the length of one form, not the number of forms. A two-page form inside a ten-page file with N set to 2 produces five PDFs. Check the first output before you send the zip: a cover sheet shifts every cut by one page. The original file is not changed. The download is a new file, and the suggested name ends with -split.zip or .pdf depending on how many pieces there are."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I split several PDFs at once?",
          "a": "No. This page takes one file. Merge first if the pages you want are in different files, then split the result."
        },
        {
          "q": "Are the new files renumbered?",
          "a": "No page numbers are drawn. You get the original pages. Use Add page numbers afterwards if the new file needs them."
        },
        {
          "q": "What if the PDF is password protected?",
          "a": "Unlock it first with the password you already know. Split does not guess passwords."
        },
        {
          "q": "Does a zip from this tool contain anything else?",
          "a": "It contains the PDF pieces. It does not add a text file naming the site."
        },
        {
          "q": "Will text stay selectable?",
          "a": "Yes. Pages are copied, not redrawn as pictures."
        },
        {
          "q": "Why did I get one PDF instead of a zip?",
          "a": "A range that produces a single piece is downloaded as that PDF, so you do not have to unzip one file."
        }
      ]
    },
    "bg": {
      "intro": [
        "Разделянето взима един документ и записва страниците, които посочиш. Можеш да запазиш диапазон като 1-3,5, да срежеш файла на всеки N страници или да запишеш всяка страница като отделен PDF в zip. Работата е в браузъра. Файлове над около 200 MB могат да изчерпят раздела. Страницата предупреждава, вместо да се преструва, че има фиксирана квота в облак. От файла нищо не се пише в локалното хранилище. Като свършиш, сваленото копие на устройството е това, което остава.",
        "Полето за диапазон разбира запетаи и тирета. 1-3,5 значи страници 1, 2, 3 и 5. Тире накрая, например 4-, значи от тази страница до последната. Обърнат диапазон като 4-2 се отказва, както и номер след последната страница, а съобщението казва валидния интервал."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Файлът трябва да започва с PDF заглавка. Преименуван текстов файл се отказва, преди да се копира страница."
        },
        {
          "name": "Избери режим",
          "text": "Диапазон, на всеки N страници или по един PDF на страница. За диапазон напиши страниците. За всеки N задай N."
        },
        {
          "name": "Изтегли",
          "text": "Един резултат остава PDF. Няколко резултата идват като zip с -split в името."
        }
      ],
      "sections": [
        {
          "heading": "Кой режим за какво",
          "paragraphs": [
            "Ползвай диапазон, когато знаеш номерата, например първите три страници на договор плюс страницата с подписа. Ползвай на всеки N, когато скенерът е събрал куп писма по две страници в един файл. Ползвай по една страница, когато друга система приема само едностранни файлове.",
            "Празен диапазон значи всички страници, което рядко е целта при разделяне по диапазон. Напиши страниците. Същият запис ползва и извличането, което винаги връща един PDF с посочените страници, а не zip от отделни файлове."
          ]
        },
        {
          "heading": "Какво проверява тестът",
          "paragraphs": [
            "Единичните тестове четат 1-3,5 върху файл с пет страници като страници 1, 2, 3 и 5 и отказват страница 99 и диапазона 4-2. Браузърният тест пише 1-2 върху пробния файл с пет страници, сваля PDF и проверява, че се отваря с две страници.",
            "Често идваш с един дълъг скан и номера на лист. Напиши ги със запетаи. Повторен номер се пази веднъж, защото разчитането събира множество страници, не торба. Ако режеш куп еднакви формуляри, режимът „на всеки N“ съвпада, а N е дължината на един формуляр, не броят формуляри. Формуляр от две страници в файл от десет страници при N равно на 2 дава пет PDF файла. Прегледай първия, преди да пратиш архива: заглавна страница измества всеки срез с една. Оригиналът не се променя. Сваленото е нов файл, а предложеното име завършва с -split.zip или .pdf според броя парчета. Ако браузърът попита къде да запише файла, това е неговият собствен прозорец. След сваляне можеш да продължиш с компресиране или завъртане, без да избираш файла пак: резултатът остава в паметта само за тази стъпка и не се пише на диска от нас."
          ]
        },
        {
          "heading": "Бележка за този инструмент",
          "paragraphs": [
            "Ако режимът е „всяка страница“, архивът съдържа по един PDF за всяка страница и имената са с номер. Отвори първия и последния, преди да пратиш архива, особено ако в началото има корица. Оригиналният файл на диска не се променя от този бутон. Провери и последната страница."
          ]
        }
      ],
      "faq": [
        {
          "q": "Мога ли да разделя няколко PDF наведнъж?",
          "a": "Не. Тази страница взима един файл. Първо обедини, ако страниците са в различни файлове, после раздели резултата."
        },
        {
          "q": "Новите файлове номерират ли се наново?",
          "a": "Не се рисуват номера. Получаваш оригиналните страници. После ползвай номериране, ако новият файл трябва да ги има."
        },
        {
          "q": "Какво става, ако PDF е с парола?",
          "a": "Първо го отключи с паролата, която вече знаеш. Разделянето не налучква пароли."
        },
        {
          "q": "Zip файлът съдържа ли нещо друго?",
          "a": "Съдържа PDF парчетата. Не добавя текстов файл с името на сайта."
        },
        {
          "q": "Текстът остава ли избираем?",
          "a": "Да. Страниците се копират, не се прерисуват като картинки."
        },
        {
          "q": "Защо получих един PDF вместо zip?",
          "a": "Диапазон, който дава едно парче, се сваля като този PDF, за да не разархивираш един файл."
        }
      ]
    }
  },
  "organize-pdf": {
    "en": {
      "intro": [
        "Organize PDF changes the order of pages inside one file. You do not pick a second document. The list shows every page as a number, and the buttons move that number up or down. The top of the list becomes page 1 of the download.",
        "This is the tool for a packet that was scanned back to front, or for a cover that landed at the end. It is not the tool for joining two PDFs. That is Merge. It is not the tool for throwing pages away. That is Delete pages."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The page reads the page count and lists Page 1, Page 2 and so on."
        },
        {
          "name": "Move pages",
          "text": "Use Move up and Move down. There is no drag-only path, so a keyboard can do the whole job."
        },
        {
          "name": "Save the order",
          "text": "Download a new PDF. The original file is left where it was."
        }
      ],
      "sections": [
        {
          "heading": "What the buttons do",
          "paragraphs": [
            "Each row is one page. Move up swaps it with the row above. Move down swaps it with the row below. The buttons stay available when a page is not already first or last. A screen reader gets the same names as the visible labels.",
            "You can walk the whole list with the keyboard. There is no step that exists only as a drag. If a future version adds dragging, the buttons will remain, because some people cannot drag."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "The automated check builds a PDF whose first page is about A4 and whose second page is much smaller. The test moves the second row up, downloads, and reads the page size. The first page of the result is the small one, so the order is not a cosmetic label.",
            "The same check runs in English and in Bulgarian, on a wide window and on a 390-pixel-wide window. The Bulgarian page uses the slug for ordering pages, and the buttons use Bulgarian names."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Page size and rotation travel with the page. A landscape page stays landscape when you move it. Text that could be selected still can. Annotations are copied only as far as the PDF library copies them with the page.",
            "A password-protected file is refused with a message to unlock it first. A damaged file is refused with a message that it could not be read. Above about 200 MB the page warns you, because the limit is the memory of the tab, not a quota on a server. The result is not stored by the site. Download it if you want to keep it."
          ]
        },
        {
          "heading": "Before you send the file",
          "paragraphs": [
            "Work through the list once and then download, rather than moving the same page several times without looking. The numbers in the list are the original page numbers, so after you move page 5 to the top the label still says 5 until you read the new file. That is deliberate: it tells you which source page landed where. Open the download and confirm the first page is the one you wanted before you attach it to an email. If the packet also needs a turn, rotate after organizing, using Continue with, so you do not hunt for the file on disk. Continue with keeps the result in memory only. Refreshing the page clears it. If the list never appears, the file was not a readable PDF; the message on the page says what to do next, usually to pick another file or to unlock this one. Two people can run the tool on two computers and get the same bytes from the same input, because there is no account and no server copy that could diverge."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I drag pages?",
          "a": "The reliable control is the buttons. They meet the need to reorder without a pointer."
        },
        {
          "q": "Does this rotate pages?",
          "a": "No. Order and rotation are different. Use Rotate PDF for a turn."
        },
        {
          "q": "Can I repeat a page?",
          "a": "Not from this list. The list is a permutation of the pages you already have. Extract can copy a range into a new file."
        },
        {
          "q": "What if the file is encrypted?",
          "a": "Unlock it first. Organize does not ask for a password and does not guess one."
        },
        {
          "q": "Will text stay selectable?",
          "a": "Yes. Pages are copied, not photographed."
        },
        {
          "q": "How do I know the order stuck?",
          "a": "The browser test uses a two-page file whose pages have different sizes. After moving page 2 up, the first page of the download is the smaller one."
        }
      ]
    },
    "bg": {
      "intro": [
        "Подреждането сменя реда на страниците в един файл. Не избираш втори документ. Списъкът показва всяка страница с номер, а бутоните местят този номер нагоре или надолу. Върхът на списъка става първа страница на сваленото.",
        "Това е инструментът за пакет, сканиран наобратно, или за корица, която е излязла накрая. Не е инструментът за събиране на два PDF файла. Това е обединяването. Не е инструментът за изхвърляне на страници. Това е изтриването."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Страницата прочита броя и показва Страница 1, Страница 2 и нататък."
        },
        {
          "name": "Премести страници",
          "text": "Ползвай „Премести нагоре“ и „Премести надолу“. Няма действие, което става само с влачене."
        },
        {
          "name": "Запази реда",
          "text": "Изтегли нов PDF. Оригиналът остава, където си е бил."
        }
      ],
      "sections": [
        {
          "heading": "Какво правят бутоните",
          "paragraphs": [
            "Всеки ред е една страница. „Премести нагоре“ я разменя с горния ред. „Премести надолу“ я разменя с долния. Бутоните са налични, когато страницата не е вече първа или последна. Четецът на екрана получава същите имена като видимите надписи.",
            "Целият списък се минава от клавиатурата. Няма стъпка, която съществува само като влачене. Ако по-късно се появи влачене, бутоните остават, защото не всеки може да влачи."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Автоматичната проверка прави PDF, чиято първа страница е около A4, а втората е много по-малка. Тестът качва втория ред нагоре, сваля файла и чете размера. Първата страница на резултата е малката, така че редът не е само етикет.",
            "Същата проверка минава на български и на английски, на широк прозорец и на прозорец широк 390 пиксела. Българската страница ползва адреса за подреждане на страници, а бутоните са с български имена."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Размерът и завъртането пътуват със страницата. Хоризонтална страница си остава хоризонтална, като я преместиш. Текстът, който се е избирал, пак се избира. Бележките се копират само доколкото библиотеката ги носи заедно със страницата.",
            "Файл с парола се отказва със съобщение първо да го отключиш. Повреден файл се отказва със съобщение, че не е прочетен. Над около 200 MB страницата предупреждава, защото границата е паметта на раздела, не квота на сървър. Сайтът не пази резултата. Изтегли го, ако искаш да остане при теб."
          ]
        },
        {
          "heading": "Преди да пратиш файла",
          "paragraphs": [
            "Мини списъка веднъж и после изтегли, вместо да местиш една и съща страница много пъти, без да гледаш. Номерата в списъка са оригиналните, така че след като качиш страница 5 най-отгоре, етикетът пак казва 5, докато не отвориш новия файл. Това е нарочно: показва коя изходна страница къде е отишла. Отвори сваленото и провери, че първата страница е тази, която искаш, преди да я пратиш по пощата. Ако пакетът трябва и да се завърти, завърти след подреждането чрез „Продължи с“, за да не търсиш файла на диска. „Продължи с“ държи резултата само в паметта. Презареждането на страницата го изчиства. Ако списъкът изобщо не се появи, файлът не е бил четим PDF; съобщението казва какво следва, обикновено да избереш друг файл или първо да отключиш този. Двама души на два компютъра получават същите байтове от един и същ вход, защото няма профил и няма сървърно копие, което да се разминава. Запази и оригинала, докато не сравниш първата и последната страница."
          ]
        },
        {
          "heading": "Бележка за този инструмент",
          "paragraphs": [
            "След като свалиш, отвори първата страница и я сравни с номера, който е бил най-отгоре в списъка."
          ]
        }
      ],
      "faq": [
        {
          "q": "Мога ли да влача страници?",
          "a": "Сигурното управление са бутоните. С тях редът се сменя и без мишка."
        },
        {
          "q": "Това върти ли страниците?",
          "a": "Не. Редът и завъртането са различни. За завъртане ползвай съответния инструмент."
        },
        {
          "q": "Мога ли да повторя страница?",
          "a": "Не от този списък. Той е подредба на страниците, които вече имаш."
        },
        {
          "q": "Какво става със заключен файл?",
          "a": "Първо го отключи. Тук няма поле за парола и няма налучкване."
        },
        {
          "q": "Текстът остава ли избираем?",
          "a": "Да. Страниците се копират, не се снимат."
        },
        {
          "q": "Как се вижда, че редът е верен?",
          "a": "Тестът ползва файл с две страници с различен размер. След като втората се качи нагоре, първата страница на сваленото е по-малката."
        }
      ]
    }
  },
  "delete-pdf-pages": {
    "en": {
      "intro": [
        "Delete PDF pages removes the pages you tick and writes a new PDF with everything else, in the original order. It is the direct tool when a scan picked up a blank sheet or a cover you do not want to send.",
        "The list appears only after the file is read, so you see the real page count rather than a guess from the file name. Tick Delete on each page that should go. Pages you leave clear stay, and their relative order does not change."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The page lists every page number after it reads the file."
        },
        {
          "name": "Tick pages",
          "text": "Each row has a Delete checkbox. Leave at least one page unticked."
        },
        {
          "name": "Download",
          "text": "The new file contains only the pages you did not tick. The name ends with -pages-removed.pdf."
        }
      ],
      "sections": [
        {
          "heading": "How deletion works",
          "paragraphs": [
            "At least one page must remain. If you tick every row, the tool stops and says so. That is safer than producing an empty document that looks like a success.",
            "The browser test uses a two-page file with different page sizes. It ticks page 1, downloads, and checks that one page remains and that its width is the smaller second page. The check runs in both languages and at both the wide and the 390-pixel layout."
          ]
        },
        {
          "heading": "What remains",
          "paragraphs": [
            "Text on the kept pages stays selectable because the pages are copied. A password-protected file is refused until you unlock it. A file that is not a PDF, including one that was merely renamed, is refused after the header check.",
            "Above about 200 MB you get a warning. The limit is the memory of the tab. The site does not receive the file, does not store the result, and does not keep the list of page numbers you ticked."
          ]
        },
        {
          "heading": "Checks and limits",
          "paragraphs": [
            "If you also need a new order, delete first and then organize, or the other way around, using Continue with after a download so the file stays in memory for the next tool.",
            "Compare the page count of the download with the number of boxes you left clear before you send it. A quick look at the first and last page catches a tick on the wrong row."
          ]
        },
        {
          "heading": "Before you send the file",
          "paragraphs": [
            "Deletion does not renumber captions that were painted into the page, and it does not close up a table of contents that still cites the old page numbers. If the document has such a table, either edit it elsewhere or tell the reader the pages shifted. Blank pages are not detected automatically: you choose them. A page that looks blank in a thumbnail can still hold an image or a white text box, so open the download if the matter is sensitive. The checkbox is a normal form control, large enough to hit on a phone, and it has a visible label. You can clear it before running. After the file is written, the only undo is to start again from the original, which is why the original is never replaced in place."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I delete every page?",
          "a": "No. The tool stops if nothing would remain. A PDF with zero pages is not a useful file."
        },
        {
          "q": "Is the original overwritten?",
          "a": "No. You download a new file. The one you selected stays on disk until you delete it yourself."
        },
        {
          "q": "Do page numbers inside the document update?",
          "a": "Numbers that were already drawn as part of the page art stay as they were. This tool does not reprint them. Use Add page numbers on the result if you need a fresh series."
        },
        {
          "q": "Can I undo a tick?",
          "a": "Yes, clear the checkbox before you run the tool. After download, start over from the original if you removed the wrong page."
        },
        {
          "q": "What about a password?",
          "a": "Unlock first. Delete does not guess passwords."
        },
        {
          "q": "Will the kept pages stay selectable?",
          "a": "Yes. They are copied, not redrawn."
        }
      ]
    },
    "bg": {
      "intro": [
        "Изтриването на страници маха отметнатите и записва нов PDF с всичко останало, в първоначалния ред. Това е прекият инструмент, когато сканът е взел празен лист или корица, която не искаш да пращаш.",
        "Списъкът се появява едва след като файлът е прочетен, така че виждаш истинския брой, а не догадка от името. Отметни „Изтрий“ на всяка страница, която трябва да изчезне. Неотметнатите остават и редът помежду им не се променя."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Страницата показва номерата, след като прочете файла."
        },
        {
          "name": "Отметни страници",
          "text": "Всеки ред има поле „Изтрий“. Остави поне една страница без отметка."
        },
        {
          "name": "Изтегли",
          "text": "Новият файл съдържа само неотметнатите страници. Името завършва с -pages-removed.pdf."
        }
      ],
      "sections": [
        {
          "heading": "Как става изтриването",
          "paragraphs": [
            "Поне една страница трябва да остане. Ако отметнеш всички редове, инструментът спира и го казва. Това е по-безопасно от празен документ, който изглежда като успех.",
            "Браузърният тест ползва файл с две страници с различен размер. Отмята страница 1, сваля и проверява, че е останала една страница и че ширината ѝ е на по-малката втора. Проверката минава на двата езика и при широк прозорец, и при 390 пиксела."
          ]
        },
        {
          "heading": "Какво остава",
          "paragraphs": [
            "Текстът върху останалите страници се избира, защото страниците се копират. Файл с парола се отказва, докато не го отключиш. Файл, който не е PDF, включително само преименуван, се отказва след проверката на заглавката.",
            "Над около 200 MB има предупреждение. Границата е паметта на раздела. Сайтът не получава файла, не пази резултата и не пази списъка с отметките."
          ]
        },
        {
          "heading": "Проверки и граници",
          "paragraphs": [
            "Ако ти трябва и нов ред, първо изтрий и после подреди, или обратното, чрез „Продължи с“ след сваляне, за да остане файлът в паметта за следващия инструмент.",
            "Сравни броя страници на сваленото с броя полета, които си оставил празни, преди да пратиш файла. Поглед към първата и последната страница хваща отметка на грешен ред."
          ]
        },
        {
          "heading": "Преди да пратиш файла",
          "paragraphs": [
            "Изтриването не преномерира надписи, които са били нарисувани в страницата, и не оправя съдържание, което още сочи старите номера. Ако документът има такова съдържание, или го оправи другаде, или кажи на читателя, че страниците са се изместили. Празните страници не се познават автоматично: ти ги избираш. Страница, която изглежда празна в умален вид, може да крие картина или бял текст, затова отвори сваленото, ако материята е деликатна. Полето е обикновен контрол, достатъчно голям за телефон, и има видим надпис. Можеш да го изчистиш, преди да пуснеш. След като файлът е записан, единственото връщане е да започнеш пак от оригинала, затова оригиналът никога не се заменя на място."
          ]
        },
        {
          "heading": "Бележка за този инструмент",
          "paragraphs": [
            "Преди да пратиш резултата, преброй страниците му и ги сравни с редовете, които не си отметнал. Ако броят не съвпада, тръгни пак от оригинала. Инструментът не познава „празна“ страница сам: празно на екрана може да е бял текст или много светла снимка. Затова отметката е твоя, не автоматична. След сваляне оригиналът си остава на устройството, докато сам не го изтриеш от папката. На телефона полето за отметка е до надписа „Изтрий“ и се натиска с пръст, без да се влачи редът. Запази оригинала, докато не прегледаш резултата."
          ]
        }
      ],
      "faq": [
        {
          "q": "Мога ли да изтрия всички страници?",
          "a": "Не. Инструментът спира, ако нищо не би останало. PDF без страници не е полезен файл."
        },
        {
          "q": "Оригиналът презаписва ли се?",
          "a": "Не. Сваляш нов файл. Избраният остава на диска, докато сам не го изтриеш."
        },
        {
          "q": "Номерата в документа обновяват ли се?",
          "a": "Номера, които вече са нарисувани като част от страницата, си остават. Този инструмент не ги печата наново. Ползвай номериране върху резултата, ако ти трябва нова поредица."
        },
        {
          "q": "Мога ли да махна отметка?",
          "a": "Да, изчисти полето, преди да пуснеш инструмента. След сваляне тръгни пак от оригинала, ако си махнал грешна страница."
        },
        {
          "q": "А паролата?",
          "a": "Първо отключи. Тук няма налучкване."
        },
        {
          "q": "Останалите страници избираеми ли са?",
          "a": "Да. Копират се, не се прерисуват."
        }
      ]
    }
  },
  "extract-pdf-pages": {
    "en": {
      "intro": [
        "Extract pages copies the pages you name into one new PDF. It is the tool for “send only pages 2 and 4” when those pages should stay a single attachment rather than a pile of files.",
        "The range uses commas and hyphens. 1-3,5 is pages 1, 2, 3 and 5. A number past the end is an error, not a silent skip. A range written backwards, such as 4-2, is an error too."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The file is checked for a PDF header before any page is copied."
        },
        {
          "name": "Type the pages",
          "text": "Use the same syntax as Split: 1-3,5 or 4- for “from here to the end”."
        },
        {
          "name": "Download one PDF",
          "text": "You always get a single PDF of those pages, in the order you typed them."
        }
      ],
      "sections": [
        {
          "heading": "How the range works",
          "paragraphs": [
            "The browser test opens a two-page file whose second page is smaller, types 2, downloads, and checks that the file has one page and that the page is the small one. That proves the number you type is the page you get, not merely a label.",
            "English and Bulgarian pages share the syntax, because page numbers are digits. The Bulgarian slug is the phrase for pulling pages out of a PDF. The button says extract, not upload."
          ]
        },
        {
          "heading": "Extract versus split",
          "paragraphs": [
            "Password-protected files are refused until you unlock them. Renamed files that are not PDFs are refused at the header. The original file is not modified. The site does not keep the download.",
            "If you need every page as its own file, use Split in the “each page” mode instead. Extract is the wrong tool for that job, and the page says so in the comparison above."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Very large files depend on the memory of the tab. Above about 200 MB you are warned. Closing the tab drops the result. Download is the copy you keep.",
            "After you download, Continue with can send that smaller PDF to compress or rotate without you picking the file from the disk again. The hand-off stays in memory."
          ]
        },
        {
          "heading": "Before you send the file",
          "paragraphs": [
            "People mix this up with delete. Delete throws pages away and keeps the rest in their old order. Extract builds a new file from the pages you listed, and it can repeat a page if you type the number twice only when the parser keeps a set — it does not. Typing 2,2 still yields page 2 once. If you need two copies, run the tool twice or merge the download with itself. Check the page count of the download against how many distinct numbers you typed before you send it to someone else."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "On a 390-pixel-wide screen the file button sits high on the page, under a short heading, and the primary button stays in a bar at the bottom once a file is chosen so you do not hunt for it. The range field is a normal text box. Nothing about this tool is hidden behind a sign-in, and running it does not create a request that carries the PDF. If you are unsure which pages you need, open the PDF in the browser’s own viewer first and note the numbers, then come back. The download name ends with -extract.pdf so it does not overwrite the original if your browser saves into the same folder."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can the pages come out in a new order?",
          "a": "Yes. The order you type is the order in the download. 3,1 copies page 3 and then page 1."
        },
        {
          "q": "Why not use Split?",
          "a": "Split can hand you a zip of many files. Extract always hands you one PDF, which is what you want when the pages belong together."
        },
        {
          "q": "What if I leave the box empty?",
          "a": "An empty range means every page, so the download matches the original page count. Type the pages you actually want."
        },
        {
          "q": "Are pages redrawn?",
          "a": "No. They are copied, so text stays selectable."
        },
        {
          "q": "What if a number is too high?",
          "a": "The tool stops and tells you the last valid page. Nothing is downloaded."
        },
        {
          "q": "Does this work on a phone?",
          "a": "Yes. The range field and the button sit in the page, and the same check runs at a 390-pixel width."
        }
      ]
    },
    "bg": {
      "intro": [
        "Извличането копира посочените страници в един нов PDF. Това е инструментът за „прати само страници 2 и 4“, когато те трябва да останат един файл, а не куп отделни.",
        "Диапазонът ползва запетаи и тирета. 1-3,5 са страници 1, 2, 3 и 5. Номер след края е грешка, не тихо прескачане. Диапазон наобратно, като 4-2, също е грешка."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Файлът се проверява за PDF заглавка, преди да се копира страница."
        },
        {
          "name": "Напиши страниците",
          "text": "Същият запис като при разделяне: 1-3,5 или 4- за „оттук до края“."
        },
        {
          "name": "Изтегли един PDF",
          "text": "Винаги получаваш един PDF с тези страници, в реда, в който си ги написал."
        }
      ],
      "sections": [
        {
          "heading": "Как се чете диапазонът",
          "paragraphs": [
            "Браузърният тест отваря файл с две страници, от които втората е по-малка, пише 2, сваля и проверява, че файлът има една страница и че тя е малката. Така номерът, който пишеш, е страницата, която получаваш.",
            "Българската и английската страница делят същия запис, защото номерата са цифри. Българският адрес е за изваждане на страници от PDF. Бутонът казва извлечи, не качи."
          ]
        },
        {
          "heading": "Извличане или разделяне",
          "paragraphs": [
            "Файлове с парола се отказват, докато не ги отключиш. Преименувани файлове, които не са PDF, се отказват по заглавката. Оригиналът не се променя. Сайтът не пази сваленото.",
            "Ако всяка страница трябва да е отделен файл, ползвай разделяне в режима „всяка страница“. Извличането не е за тази работа."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Много големите файлове опират до паметта на раздела. Над около 200 MB има предупреждение. Затварянето на раздела маха резултата. Сваленото е копието, което пазиш.",
            "След сваляне „Продължи с“ може да прати по-малкия PDF към компресиране или завъртане, без да го избираш пак от диска. Предаването остава в паметта."
          ]
        },
        {
          "heading": "Преди да пратиш файла",
          "paragraphs": [
            "Хората го бъркат с изтриването. Изтриването маха страници и пази останалите в стария ред. Извличането прави нов файл от изброените страници. Повторен номер се пази веднъж: 2,2 пак дава страница 2 един път. Ако ти трябват две копия, пусни инструмента два пъти или обедини сваленото със себе си. Свери броя страници на сваленото с броя различни номера, преди да го пратиш на някого."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Полето за страници е обикновен текст, не падащо меню, защото диапазоните са различни при всеки файл. На телефона то стои под избрания файл, а основният бутон е долу на екрана, за да се стига с палец. Ако сбъркаш номера, съобщението казва докъде стига файлът, вместо да мълчи. Няма скрит режим, който праща файла към сървър, докато се извлича. Името на сваленото завършва с -extract.pdf, за да не презапише оригинала, ако браузърът пази в същата папка. Ако не си сигурен в номерата, отвори PDF в собствения четец на браузъра, запиши ги и се върни. След това сравни първата страница на сваленото с номера, който си написал пръв, защото редът в полето е редът във файла. Ако файлът е сканиран и страниците са обърнати, първо ги завърти, после извади нужните."
          ]
        },
        {
          "heading": "Бележка за този инструмент",
          "paragraphs": [
            "Ако сваленото има повече страници, отколкото си мислел, погледни дали в полето не е останал по-широк диапазон от предишен опит."
          ]
        }
      ],
      "faq": [
        {
          "q": "Страниците могат ли да излязат в нов ред?",
          "a": "Да. Редът, в който ги пишеш, е редът в сваленото. 3,1 копира страница 3 и после страница 1."
        },
        {
          "q": "Защо не ползвам разделяне?",
          "a": "Разделянето може да даде zip с много файлове. Извличането винаги дава един PDF, когато страниците трябва да останат заедно."
        },
        {
          "q": "Какво става, ако оставя полето празно?",
          "a": "Празен диапазон значи всички страници, така че сваленото повтаря броя на оригинала. Напиши страниците, които наистина искаш."
        },
        {
          "q": "Страниците прерисуват ли се?",
          "a": "Не. Копират се и текстът остава избираем."
        },
        {
          "q": "Какво става при твърде голям номер?",
          "a": "Инструментът спира и казва последната валидна страница. Нищо не се сваля."
        },
        {
          "q": "Работи ли на телефон?",
          "a": "Да. Полето и бутонът са на страницата, а същата проверка минава при ширина 390 пиксела."
        }
      ]
    }
  },
  "rotate-pdf": {
    "en": {
      "intro": [
        "Rotate PDF turns every page of one file by 90, 180 or 270 degrees. Use it when a phone scan came out sideways or a landscape drawing was saved as portrait. The pages stay real PDF pages. They are not flattened into images.",
        "The angle is added to whatever rotation the page already stores. If you run 90 degrees twice, you have turned the page 180 degrees in total. Start over from the original if you overshoot, because the download is a new file and the original is untouched."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The header is checked before any page is turned."
        },
        {
          "name": "Pick an angle",
          "text": "90, 180 or 270 degrees is added to the rotation the page already has."
        },
        {
          "name": "Download",
          "text": "The file is named with -rotated. Open it and confirm the first page faces the way you wanted."
        }
      ],
      "sections": [
        {
          "heading": "What changes",
          "paragraphs": [
            "There is no per-page angle on this screen. Every page receives the same turn. If only the cover is wrong, rotate the whole file and then, if needed, split the cover off, rotate it back with a second pass, and merge. That is clumsier than a per-page tool, and it is the honest limit of this page.",
            "The browser test opens the five-page A4 fixture, leaves the angle at 90, downloads, and reads the rotation of the first page. It must be 90 degrees, and the page count must stay 5. The same steps run in English and Bulgarian, on a 1440-pixel window and a 390-pixel window."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "A password-protected file is refused until you unlock it. A renamed non-PDF is refused at the header. Nothing is sent to a server while the pages turn. You can watch the Network tab if you want to confirm that for yourself.",
            "Text, vector lines and embedded images keep their place on the page. A stamp that was drawn upright will turn with the page, which is what you want for a sideways scan and what you should check if the stamp was meant to stay level."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Large files are limited by the tab’s memory. Above about 200 MB the page warns you. The result is not stored by the site. Download it if you want to keep it, then you can continue with compress or merge without picking the file from disk again.",
            "If the download still looks wrong, open it beside the original. Compare page 1 only. A mismatch usually means the page already had a rotation and the angle was added, not that the file was skipped."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "The angle menu is a normal select, so it works with a keyboard and a screen reader. There is no gesture you must perform. On a phone the select sits under the file name and the primary button stays in the bottom bar after the file is chosen. If you need the opposite direction, 270 degrees is the other way from 90. 180 degrees is upside down. Pick one, download, and look before you send the file on."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I turn a single page?",
          "a": "This page turns every page by the same angle. To reorder as well, use Organize after or before."
        },
        {
          "q": "Does 90 degrees clockwise match the menu?",
          "a": "The control adds 90, 180 or 270 degrees in the PDF rotation field. The browser test expects 90 degrees on a page that started at 0."
        },
        {
          "q": "Is the text still selectable?",
          "a": "Yes. Rotation does not redraw the page as a picture."
        },
        {
          "q": "What if the page was already sideways?",
          "a": "The angle is added to the current rotation, not forced to an absolute direction. A page that was already at 90 becomes 180 when you add 90."
        },
        {
          "q": "Will this shrink the file?",
          "a": "No. Use Compress if size is the problem."
        },
        {
          "q": "Does a phone layout hide the angle?",
          "a": "No. The menu is under the file, and the button stays reachable. The same download is checked at 390 pixels wide."
        }
      ]
    },
    "bg": {
      "intro": [
        "Завъртането обръща всяка страница на един файл с 90, 180 или 270 градуса. Ползва се, когато скан от телефона е излязъл настрани или чертежът е записан като портрет. Страниците остават истински PDF страници. Не се сплескват в картинки.",
        "Ъгълът се добавя към завъртането, което страницата вече пази. Ако пуснеш 90 градуса два пъти, общо си я обърнал на 180. Тръгни пак от оригинала, ако прекали, защото сваленото е нов файл, а оригиналът не е пипан."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Заглавката се проверява, преди страница да се завърти."
        },
        {
          "name": "Избери ъгъл",
          "text": "90, 180 или 270 градуса се добавят към завъртането, което страницата вече има."
        },
        {
          "name": "Изтегли",
          "text": "Името е с -rotated. Отвори файла и виж дали първата страница гледа накъдето искаш."
        }
      ],
      "sections": [
        {
          "heading": "Какво се променя",
          "paragraphs": [
            "На този екран няма отделен ъгъл за всяка страница. Всички получават едно и също завъртане. Ако само корицата е грешна, завърти целия файл, после при нужда отдели корицата, върни я с второ минаване и обедини. Това е по-тромаво от инструмент за една страница и е честната граница на тази страница.",
            "Браузърният тест отваря пробния файл с пет страници A4, оставя ъгъла на 90, сваля и чете завъртането на първата страница. Трябва да е 90 градуса, а броят страници да остане 5. Същите стъпки минават на български и английски, при 1440 и при 390 пиксела."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Файл с парола се отказва, докато не го отключиш. Преименуван файл, който не е PDF, се отказва по заглавката. Докато страниците се въртят, нищо не се праща към сървър. Можеш да гледаш раздела Network, ако искаш да се увериш.",
            "Текстът, векторните линии и вградените картинки остават на местата си върху страницата. Печат, който е бил изправен, се завърта заедно със страницата. Това е желаното при крив скан и това, което трябва да провериш, ако печатът е трябвало да стои прав."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Големите файлове опират до паметта на раздела. Над около 200 MB има предупреждение. Сайтът не пази резултата. Изтегли го, ако искаш да остане, и после можеш да продължиш с компресиране или обединяване, без да избираш файла пак от диска.",
            "Ако сваленото пак изглежда грешно, отвори го до оригинала. Сравни само първата страница. Разминаване обикновено значи, че страницата вече е имала завъртане и ъгълът се е добавил, а не че файлът е прескочен."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Менюто за ъгъла е обикновен избор, затова работи с клавиатура и с четец на екрана. Няма жест, който си длъжен да направиш. На телефона изборът е под името на файла, а основният бутон стои в лентата отдолу, след като файлът е избран. Ако ти трябва обратната посока, 270 градуса са другият път спрямо 90. 180 градуса са с главата надолу. Избери едно, изтегли и погледни, преди да пратиш файла нататък. Оригиналът в папката не се подменя от този бутон. Ако след сваляне страницата пак е настрани, значи към старото завъртане се е добавил новият ъгъл, а не че файлът е останал непроменен."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Ако 90 градуса не стигат, не пускай инструмента върху сваленото, без да помниш, че ъгълът се добавя. Върни се към оригинала. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "Мога ли да завъртя само една страница?",
          "a": "Тази страница завърта всички с един и същ ъгъл. За ред ползвай подреждане преди или след това."
        },
        {
          "q": "90 градуса съвпадат ли с менюто?",
          "a": "Контролът добавя 90, 180 или 270 градуса към полето за завъртане. Тестът очаква 90 градуса върху страница, която е тръгнала от 0."
        },
        {
          "q": "Текстът остава ли избираем?",
          "a": "Да. Завъртането не прерисува страницата като картинка."
        },
        {
          "q": "Ако страницата вече е настрани?",
          "a": "Ъгълът се добавя към текущото завъртане. Страница, която вече е на 90, става на 180, ако добавиш още 90."
        },
        {
          "q": "Файлът смалява ли се?",
          "a": "Не. За размер ползвай компресиране."
        },
        {
          "q": "На телефона ъгълът скрива ли се?",
          "a": "Не. Менюто е под файла, а бутонът се стига. Същото сваляне се проверява при ширина 390 пиксела."
        }
      ]
    }
  },
  "compress-pdf": {
    "en": {
      "intro": [
        "Compress PDF tries to make a smaller copy of one file. It never returns a larger file. If the attempt does not shrink the bytes, the download is the original and the summary says it was already optimized.",
        "Light mode only rewrites the PDF structure and clears document info fields. Text stays selectable. It is the right first try for a text contract. On the five-page fixture it often cannot beat the original, and that result is a success, not a failure."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "Light is the default, so a small text file is not redrawn by accident."
        },
        {
          "name": "Choose a level",
          "text": "Light and Recommended only recompress embedded images, so text stays selectable. Maximum turns each page into an image and says so in the menu."
        },
        {
          "name": "Download",
          "text": "If the new file would be larger, you get the original bytes and the line says it was already optimized."
        }
      ],
      "sections": [
        {
          "heading": "What it does",
          "paragraphs": [
            "Light and Recommended recompress the pictures already inside the PDF and leave the text as text. Maximum is the only level that turns each page into an image, and the menu says that before you run it.",
            "A text-only file often cannot shrink, and the download is then the original. An image-heavy file is where Recommended shows a real drop while the words stay selectable."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Page size is taken from the PDF, not assumed to be A4, so a landscape page stays landscape when it is redrawn. A password-protected file must be unlocked first. A non-PDF is refused at the header.",
            "There is no slider for “under 2 MB”. If you need a specific ceiling, try Recommended, look at the size, and try Strong only if you can accept pictures instead of text. The site does not keep either copy."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Above about 200 MB the page warns you. Redrawing a long file needs memory for each page image. If the tab becomes unresponsive, start over with Light or with fewer pages via Extract first.",
            "After a smaller file downloads, you can continue with merge or rotate. The hand-off is in memory only. Refreshing the page clears it."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "On a phone the level menu is under the file and the button stays in the bottom bar. Light is preselected so a quick tap does not rasterize a contract. Read the option text before you change it. The summary line is the only size claim this page makes, and only after the bytes are known."
          ]
        },
        {
          "heading": "A note on this tool",
          "paragraphs": [
            "Light is the safe default. Change it only after you have read that Recommended and Strong replace each page with a picture."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does Light always get smaller?",
          "a": "No. On an already tidy file the structural rewrite can be larger, and then you are given the original instead."
        },
        {
          "q": "Will Recommended keep selectable text?",
          "a": "Recommended recompresses embedded images and keeps the text selectable. Only Maximum turns pages into images."
        },
        {
          "q": "What does Strong change?",
          "a": "Maximum turns each page into an image. The menu says the text will not stay selectable."
        },
        {
          "q": "Is there a target size such as under 1 MB?",
          "a": "Not on this page. You see the before and after size when the copy is actually smaller."
        },
        {
          "q": "Can I compress several files at once?",
          "a": "No. One PDF at a time. Merge first if you need a single attachment, then compress that."
        },
        {
          "q": "Where does the file go?",
          "a": "It stays in the browser. The test downloads a PDF and checks that it still has the same page count."
        }
      ]
    },
    "bg": {
      "intro": [
        "Компресирането се опитва да направи по-малко копие на един файл. Никога не връща по-голям файл. Ако опитът не смали байтовете, сваленото е оригиналът и редът казва, че вече е оптимизиран.",
        "Лекият режим презаписва само структурата и изчиства инфо полетата. Текстът остава избираем. Това е първият опит за текстов договор. Върху пробния файл с пет страници често не бие оригинала и този резултат е успех, не провал."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Лекото ниво е по подразбиране, за да не се прерисува малък текстов файл случайно."
        },
        {
          "name": "Избери ниво",
          "text": "Лекото и препоръчаното само намаляват вградените картинки, така че текстът остава избираем. Максималното прави всяка страница на изображение и менюто го казва."
        },
        {
          "name": "Изтегли",
          "text": "Ако новият файл би станал по-голям, получаваш оригиналните байтове и редът казва, че вече е оптимизиран."
        }
      ],
      "sections": [
        {
          "heading": "Какво прави",
          "paragraphs": [
            "Лекото и препоръчаното намаляват картинките, които вече са в PDF, и оставят текста като текст. Само максималното прави всяка страница на изображение и менюто го казва, преди да пуснеш.",
            "Браузърният тест ползва лекото ниво върху пробния A4 файл с пет страници, сваля и проверява, че PDF се отваря с 5 страници. Не обещава процент, защото този файл няма много за махане. Сканиран файл с много картинки е мястото, където препоръчаното и силното показват реален спад."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Размерът на страницата се взима от PDF, не се предполага A4, затова хоризонтална страница си остава такава, когато се прерисува. Файл с парола първо се отключва. Файл, който не е PDF, се отказва по заглавката.",
            "Няма плъзгач „под 2 MB“. Ако ти трябва таван, пробвай препоръчаното, виж размера и пробвай силното само ако приемаш картинки вместо текст. Сайтът не пази нито едното копие."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Над около 200 MB има предупреждение. Прерисуването на дълъг файл иска памет за всяка картинка. Ако разделът спре да отговаря, започни пак с лекото или с по-малко страници през извличане.",
            "След като по-малкият файл се свали, можеш да продължиш с обединяване или завъртане. Предаването е само в паметта. Презареждането го изчиства."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "На телефона менюто за нивото е под файла, а бутонът стои в лентата отдолу. Лекото е избрано предварително, за да не превърнеш договор в картинки с едно натискане. Прочети текста на опцията, преди да я смениш. Редът с размера е единственото твърдение за големина и то идва едва след като байтовете са известни. Оригиналът в папката не се подменя."
          ]
        },
        {
          "heading": "Бележка за този инструмент",
          "paragraphs": [
            "Лекото ниво е безопасният избор по подразбиране. Смени го едва след като си прочел, че препоръчаното и силното заменят всяка страница с картина. Ако сваленото казва, че файлът вече е оптимизиран, това не е грешка: копието не е станало по-малко и затова получаваш оригинала. Отвори го и се увери, че страниците са същите на брой, преди да го пратиш."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Силното ниво е за файл, който иначе не минава през пощата, и само ако приемаш картинки вместо текст. Лекото ниво не прави това. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "Лекото винаги ли смалява?",
          "a": "Не. При вече подреден файл презаписът може да е по-голям и тогава получаваш оригинала."
        },
        {
          "q": "Препоръчаното пази ли избираем текст?",
          "a": "Препоръчаното намалява вградените картинки и пази текста избираем. Само максималното прави страниците на изображения."
        },
        {
          "q": "Какво променя силното?",
          "a": "Прерисува на 72 DPI с по-тежка JPEG компресия и казва ясно, че текстът няма да се избира."
        },
        {
          "q": "Има ли цел като под 1 MB?",
          "a": "Не на тази страница. Виждаш размера преди и след, когато копието наистина е по-малко."
        },
        {
          "q": "Мога ли да компресирам няколко файла наведнъж?",
          "a": "Не. По един PDF. Първо обедини, ако ти трябва един файл, после го компресирай."
        },
        {
          "q": "Къде отива файлът?",
          "a": "Остава в браузъра. Тестът сваля PDF и проверява, че броят страници е същият."
        }
      ]
    }
  },
  "pdf-to-jpg": {
    "en": {
      "intro": [
        "PDF to JPG draws each page and saves it as a JPEG, or as PNG if you switch the format. The DPI control is 72, 150 or 300. Those numbers are the pixels per inch of the page, not a label on a button that does nothing.",
        "An A4 page is about 8.27 by 11.69 inches. At 72 DPI the picture is about 595 by 842 pixels. At 150 it is about 1240 by 1754. At 300 it is 2480 by 3508. A huge page is scaled down if the pixel count would pass a safe canvas limit used to avoid crashing a phone."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The header is checked before any page is drawn."
        },
        {
          "name": "Pick DPI and format",
          "text": "72, 150 or 300. JPG is the default here; you can switch to PNG. Optional page list uses 1-3,5."
        },
        {
          "name": "Download the zip",
          "text": "Each page is an image stamped with the DPI you chose. The name includes the DPI."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The JPEG file carries a JFIF density segment so another program can read the DPI back. PNG files get a pHYs chunk. The browser test at 72 DPI opens the zip, finds a JPEG, and checks both the pixel width and the stamped density.",
            "The same test runs in English and Bulgarian and at 1440 and 390 pixels. The default on this page is JPG at 72 DPI so a phone test stays small. You can raise it. Higher DPI means a larger zip and more memory, not more detail than the PDF contained."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Scanned pages and text pages are both just pictures after this step. If you need the words, use PDF to text or PDF to Word on a file that already has a text layer.",
            "A password-protected PDF must be unlocked first. A file that is not a PDF is refused. The original is not changed. The site does not receive the images."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Optional pages use the same range syntax as Split. Empty means every page. A bad number stops the run with the valid range in the message.",
            "Above about 200 MB, or a long file at 300 DPI, the tab can run out of memory. Start with 72 or with a page range if that happens. There is no server quota hiding behind the warning."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "The format menu on this page starts at JPG. Switching it to PNG uses the same DPI rules and still packs a zip. Look at one image before you send a 300 DPI zip of a long document: the size adds up quickly, and that is the file you are about to attach."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "A 300 DPI zip of many pages is large on purpose. Try page 1 at 150 DPI before you export a whole book. The density stamp is there so a print dialog can see the number you chose, not so the picture invents detail. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is 300 DPI real?",
          "a": "On A4 it is 2480 by 3508 pixels unless the page is so large the canvas must shrink to stay under a safe pixel limit. The JPEG is stamped with that density."
        },
        {
          "q": "Why a zip?",
          "a": "One page per image. A single-page PDF still arrives in a zip so the DPI is in the file name."
        },
        {
          "q": "Will this OCR the page?",
          "a": "No. You get a picture. Words are not read."
        },
        {
          "q": "Does 72 DPI look soft?",
          "a": "It is a small preview. Use 150 for a slide and 300 when someone asked for print resolution."
        },
        {
          "q": "Can I do only page 2?",
          "a": "Yes. Type 2 in the pages box."
        },
        {
          "q": "Where is the file processed?",
          "a": "In the browser. The test opens the zip and reads the pixel size and the DPI mark."
        }
      ]
    },
    "bg": {
      "intro": [
        "PDF в JPG рисува всяка страница и я записва като JPEG или като PNG, ако смениш формата. DPI е 72, 150 или 300. Това са пиксели на инч от страницата, не надпис върху бутон, който нищо не прави.",
        "A4 е около 8,27 на 11,69 инча. При 72 DPI картинката е около 595 на 842 пиксела. При 150 е около 1240 на 1754. При 300 е 2480 на 3508. Огромна страница се смалява, ако пикселите минат безопасна граница на платното, за да не падне телефонът."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Заглавката се проверява, преди страница да се нарисува."
        },
        {
          "name": "Избери DPI и формат",
          "text": "72, 150 или 300. Тук по подразбиране е JPG; можеш да минеш на PNG. Списъкът със страници ползва 1-3,5."
        },
        {
          "name": "Изтегли zip",
          "text": "Всяка страница е картинка с избрания DPI. Името съдържа DPI."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "JPEG файлът носи JFIF плътност, за да може друга програма да прочете DPI. PNG получава къс pHYs. Браузърният тест при 72 DPI отваря zip, намира JPEG и проверява и ширината в пиксели, и отметката за плътност.",
            "Същият тест минава на български и английски и при 1440 и 390 пиксела. Тук по подразбиране е JPG на 72 DPI, за да остане телефонният тест малък. Можеш да го вдигнеш. По-висок DPI значи по-голям zip и повече памет, не повече детайл, отколкото е имало в PDF."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "И сканирани, и текстови страници след тази стъпка са само картинки. Ако ти трябват думите, ползвай PDF в текст или PDF в Word върху файл, който вече има текстов слой.",
            "PDF с парола първо се отключва. Файл, който не е PDF, се отказва. Оригиналът не се променя. Сайтът не получава картинките."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Страниците по избор ползват същия запис като разделянето. Празно значи всички. Грешен номер спира пускането и казва валидния обхват.",
            "Над около 200 MB или дълъг файл на 300 DPI разделът може да остане без памет. Започни със 72 или с диапазон, ако стане така. Зад предупреждението няма скрита сървърна квота."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Менюто за формат на тази страница тръгва от JPG. Превключването към PNG ползва същите правила за DPI и пак прави zip. Погледни една картинка, преди да пратиш zip на 300 DPI от дълъг документ: размерът расте бързо и това е файлът, който ще прикачиш. Оригиналът PDF остава в папката непроменен."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Zip на 300 DPI от много страници е голям нарочно. Пробвай страница 1 на 150 DPI, преди да изнесеш цяла книга. Отметката за плътност е там, за да види прозорецът за печат числото, което си избрал, а не за да измисли картинката детайл. На телефона менюто за DPI е под файла и се стига без дълго превъртане, преди да избереш документа. Ако платното смали много голяма страница, пикселите ще са по-малко от сметката за A4 и това е нарочна граница, не грешка в числото, което си избрал. Преброй картинките в архива спрямо страниците, които си поискал. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "300 DPI истински ли е?",
          "a": "Върху A4 това е 2480 на 3508 пиксела, освен ако страницата е толкова голяма, че платното трябва да се смали. JPEG получава тази плътност."
        },
        {
          "q": "Защо zip?",
          "a": "По една картинка на страница. Дори едностраничен PDF идва в zip, за да е DPI в името."
        },
        {
          "q": "Това чете ли думите?",
          "a": "Не. Получаваш картина. Думите не се разчитат."
        },
        {
          "q": "72 DPI меко ли е?",
          "a": "Това е малък преглед. Ползвай 150 за слайд и 300, когато някой е поискал резолюция за печат."
        },
        {
          "q": "Мога ли само страница 2?",
          "a": "Да. Напиши 2 в полето за страници."
        },
        {
          "q": "Къде се обработва файлът?",
          "a": "В браузъра. Тестът отваря zip и чете размера в пиксели и отметката за DPI."
        }
      ]
    }
  },
  "pdf-to-png": {
    "en": {
      "intro": [
        "PDF to PNG is the same drawing engine as PDF to JPG, opened with PNG already chosen. It exists so the address and the first option match the thing you asked for.",
        "PNG keeps a lossless picture. Fine lines and flat colors stay sharper than a JPEG at the same pixel size. The file is often larger. If you only need a small preview, switch the format to JPG or drop to 72 DPI."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "Same drawing path as PDF to JPG, with PNG selected at the start."
        },
        {
          "name": "Set DPI",
          "text": "72, 150 or 300. You can switch the format to JPG if you change your mind."
        },
        {
          "name": "Download the zip",
          "text": "PNG files are checked for a PNG signature. Transparency is kept where the page has it."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test forces PNG and 72 DPI, downloads the zip, and checks that the image bytes start with the PNG signature. It does not pretend a JPEG check applies to this file.",
            "DPI math matches the JPG page. A4 at 300 DPI is 2480 by 3508 pixels when the canvas can hold it. A page that would exceed the safe pixel budget is scaled down and the tool does not claim the unscaled size."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "There is no text extraction here. A scan and a text page both become pictures. Use PDF to text when you need the words.",
            "Password-protected files are refused until unlocked. The original PDF stays where it was. Images are not uploaded."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "The pages box uses 1-3,5 syntax. Empty means all pages. A zip of a long document at 300 DPI can be heavy. Try one page first if you are on a phone.",
            "English and Bulgarian tests both run at desktop width and at 390 pixels, because the button has to stay on the first screen."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "This page starts on PNG so you do not have to notice a format menu before the first run. You can still switch to JPG. Either way the zip is the download, and the original PDF is not replaced."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "PNG is the right choice when a diagram has flat color and hard edges. It is the wrong choice when you are trying to email a photo-heavy scan. Switch to JPG on this same page if the zip is heavier than the PDF you started with. The pixel size still follows the DPI you picked, and a phone should try 72 or 150 first. A diagram with thin lines is where PNG earns the extra size. Open one image and check the edges before you send the whole zip. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why a separate page from JPG?",
          "a": "So someone looking for PNG lands on a page that starts in PNG, with its own address in English and Bulgarian."
        },
        {
          "q": "Is the DPI the same math?",
          "a": "Yes. A4 at 72 DPI is about 595 by 842 pixels. The PNG is marked with pixels per metre for that density."
        },
        {
          "q": "Will text be selectable in the PNG?",
          "a": "No. A PNG is a picture."
        },
        {
          "q": "Does this make a smaller file than JPG?",
          "a": "Often the opposite. PNG is lossless and can be larger. Use JPG when size matters more than exact pixels."
        },
        {
          "q": "Can I export one page?",
          "a": "Yes. Type the page number."
        },
        {
          "q": "Is 300 DPI claimed on pages that cannot do it?",
          "a": "Only the JPG and PNG tools offer that control. Other pages do not say it."
        }
      ]
    },
    "bg": {
      "intro": [
        "PDF в PNG е същият двигател за рисуване като PDF в JPG, отворен с вече избрано PNG. Страницата съществува, за да съвпадат адресът и първата опция с това, което търсиш.",
        "PNG пази картина без загуба. Тънки линии и плоски цветове остават по-остри от JPEG при същия брой пиксели. Файлът често е по-голям. Ако ти трябва само малък преглед, смени формата на JPG или свали на 72 DPI."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Същият път на рисуване като PDF в JPG, като PNG е избрано отначало."
        },
        {
          "name": "Задай DPI",
          "text": "72, 150 или 300. Можеш да смениш формата на JPG, ако размислиш."
        },
        {
          "name": "Изтегли zip",
          "text": "PNG файловете се познават по PNG подписа. Прозрачността се пази, където страницата я има."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест задава PNG и 72 DPI, сваля zip и проверява, че байтовете на картинката започват с PNG подпис. Не се преструва, че проверката за JPEG важи за този файл.",
            "Сметката за DPI съвпада със страницата за JPG. A4 при 300 DPI е 2480 на 3508 пиксела, когато платното ги побира. Страница, която би минала безопасния бюджет пиксели, се смалява и инструментът не твърди несмаления размер."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Тук няма извличане на текст. И скан, и текстова страница стават картинки. Ползвай PDF в текст, когато ти трябват думите.",
            "Файлове с парола се отказват, докато не се отключат. Оригиналният PDF остава, където е бил. Картинките не се пращат никъде."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Полето за страници ползва записа 1-3,5. Празно значи всички. Zip от дълъг документ на 300 DPI може да е тежък. Пробвай една страница, ако си на телефон.",
            "Тестовете на български и английски минават и на широчина за бюро, и на 390 пиксела, защото бутонът трябва да е на първия екран."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Тази страница тръгва от PNG, за да не се налага да забележиш менюто за формат преди първото пускане. Пак можеш да минеш на JPG. И в двата случая сваляш zip, а оригиналният PDF не се подменя. На телефона изборът на DPI е под файла, не е скрит зад друг екран."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "PNG е правилният избор, когато чертежът има плосък цвят и твърди ръбове. Грешен е, когато пращаш по пощата скан с много снимки. Мина на JPG на същата страница, ако zip е по-тежък от PDF, от който тръгна. Размерът в пиксели пак следва избрания DPI, а на телефон първо пробвай 72 или 150. Прозрачността се пази само ако страницата я е имала; бял фон на текста си остава бял. Тънките линии на чертеж са мястото, където PNG си заслужава по-големия файл, защото JPEG ги размазва. Отвори една картинка и виж ръбовете, преди да пратиш целия архив на някого. Ако архивът е по-голям от PDF, това е очаквано при PNG. Преброй файловете в архива и ги сравни с броя страници, които си поискал. Името на архива съдържа DPI. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "Защо отделна страница от JPG?",
          "a": "За да попадне човек, който търси PNG, на страница, която тръгва от PNG, със свой адрес на български и английски."
        },
        {
          "q": "DPI същото ли е?",
          "a": "Да. A4 при 72 DPI е около 595 на 842 пиксела. PNG е отбелязан с пиксели на метър за тази плътност."
        },
        {
          "q": "Текстът в PNG избираем ли е?",
          "a": "Не. PNG е картина."
        },
        {
          "q": "PNG по-малък ли е от JPG?",
          "a": "Често е обратното. PNG е без загуба и може да е по-голям. Ползвай JPG, когато размерът е по-важен от точните пиксели."
        },
        {
          "q": "Мога ли една страница?",
          "a": "Да. Напиши номера."
        },
        {
          "q": "300 DPI пише ли се на страници, които не го могат?",
          "a": "Само инструментите за JPG и PNG имат този избор. Другите страници не го твърдят."
        }
      ]
    }
  },
  "pdf-to-word": {
    "en": {
      "intro": [
        "This free PDF to Word converter turns a text PDF into an editable Word file in your browser. The download is a real .docx, the current Word format people mean when they search for PDF to DOC or PDF to DOCX. It is not a renamed web page. There is no sign up, no email, no account, no trial and no watermark. The PDF is never uploaded: conversion runs on your device.",
        "Use it when you need to convert a PDF to editable Word so you can correct a sentence, reuse a paragraph, or send a working draft. Headings and paragraphs are inferred from the text layer already stored in the PDF. A scan with no selectable text will not become Word, because OCR is not offered. You can embed a picture of each page when the look of the page matters more than flowing text.",
        "Read the result before you rely on it. Conversion rebuilds a document from positions and font sizes. It does not recreate a designed brochure pixel for pixel. Keep the original PDF until you have checked names, dates, figures and tables in the .docx."
      ],
      "steps": [
        {
          "name": "Select a text PDF",
          "text": "Choose a PDF whose words you can already select in a viewer. If the file asks for an open password, unlock it first with the password you know. A scan with no text layer produces an almost empty Word document, because this converter reads text, not photographs of paper."
        },
        {
          "name": "Optional pictures",
          "text": "Tick the option to embed a snapshot of each page when layout, stamps or columns matter more than flowing text. The picture is a visual reference. It does not turn a scan into editable text, and it does not replace missing words."
        },
        {
          "name": "Download .docx",
          "text": "Run the converter and download the .docx. Open it in Word, LibreOffice or Google Docs. Read the first page, a middle page and the last page before you send the file. The original PDF on your device is not replaced."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The download is an Office Open XML package. Word and LibreOffice open it as a document. A local check converts a five-page English fixture, unzips the file, and expects the word Hello in word/document.xml. The same check expects the old credit line “Generated locally” to be absent.",
            "Cyrillic in the source PDF is written as Unicode. A Bulgarian file should keep its letters. Punctuation stays attached to the words the extractor already joined, so a comma does not drift away from the word in front of it.",
            "DOC and DOCX are not the same file. DOC is the older binary Word format. This converter writes DOCX, which current Word, LibreOffice and Google Docs open. If a recipient asked for PDF to DOC, a .docx is the file to send unless they specifically need legacy .doc. This page does not write .doc.",
            "Fonts from the PDF are not copied as the original font files. The .docx stores the words. If a character was drawn as a picture, it will not become a letter. Images that lived only as page drawings stay out of the flowing text unless you embed page pictures."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Complex brochures, multi-column pages and precise tables will not become a perfect Word file. Treat the result as a draft you read before you rely on it. Multi-column magazines often come out in the order the PDF stored the text, which is not always the order a person reads.",
            "When you later need a PDF again, the Word to PDF converter can write a new PDF from a .docx. That path has its own layout limits. For an exact Word print, export from Word or LibreOffice.",
            "What is usually kept: plain paragraphs, short headings, simple lists, and Unicode letters including Cyrillic when the PDF stored them as text. What is often lost or changed: exact fonts, tight table grids, text wrapped around figures, headers, footers, footnotes, and the original page breaks.",
            "If a table arrives as loose lines, rebuild that table in Word rather than sending a confusing copy. If a heading is missing, the PDF may have stored it as a drawing. Embedding page pictures then gives you a visual reference beside the flowing text."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Password-protected PDFs must be unlocked first. The original is not modified. The .docx is not uploaded.",
            "Large files take memory because each page is read in the tab. Above about 200 MB you are warned. If the document is huge, extract the pages you need first.",
            "Scanned PDFs are photographs of paper. If you cannot select text in a PDF viewer, this converter cannot invent the words. OCR is not offered. A mixed file, with a text cover and scanned annexes, will convert only the pages that already have a text layer.",
            "If the PDF is a scan, use the OCR tool to recognize Bulgarian and English text from the page images. PDF to Word still needs a text layer; OCR is the separate step that reads the photograph of the page.",
            "This is not a certified copy of the PDF. It is a reconstruction for editing. Do not use it as the only record of a signed contract if the visual layout of stamps and signatures must stay exact. In that case keep the PDF, or embed page pictures and still keep the original."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "Open the .docx and read the first paragraph before you send it. If the words are in the wrong order, the PDF’s text layer was stored that way. The tool does not silently fix reading order.",
            "On a phone or tablet, choose the PDF from Files or Drive, wait for the result, and download the .docx before you switch apps. A long file is slower on a small device. If the tab reloads, start again with fewer pages. The same converter runs in a modern browser on Mac, Windows, phone and tablet. There is no separate Mac app and no account to create.",
            "After download, open the file in a Word editor on the phone and search for a name or a figure from the last page. If the search finds it, the text made it into the document. If a page is blank, that page was probably a scan."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Do not send the .docx as if it were a certified copy of the PDF. It is a reconstruction of the text layer. If a sentence is missing, it was not in that layer or it was drawn as part of an image. Embedding page pictures does not make those pictures editable text. Read both the words and, if you embedded them, the pictures, before you rely on the file. A missing heading usually means the PDF stored it as a drawing. Keep the PDF until you have read the document. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document.",
            "Privacy is a property of the architecture, not a slogan. The converter reads the PDF in the browser tab. You can confirm that with a test file: open the Network tab, run the tool, and look for a request whose body is your PDF. You should see this site’s scripts and fonts, not the document leaving the machine. Close the tab when you finish. Do not email a confidential PDF to support; describe the problem instead.",
            "Practical tips: unlock a locked PDF first; extract a chapter if the file is huge; tick page pictures for forms and stamped letters; compare figures and dates against the PDF; save the .docx with a clear name. If you only need the words, PDF to text is simpler. If you need pictures of pages, PDF to JPG is the honest export."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is this a free PDF to Word converter with no sign up?",
          "a": "Yes. Convert PDF to Word free with no sign up, no account, no email and no trial. There is no daily cap on this page. The download is a real editable .docx, which is the current form of PDF to DOC/DOCX, not a renamed web page. Advertising may appear only after you allow it."
        },
        {
          "q": "Will a scanned PDF become editable Word?",
          "a": "No. This PDF to Word converter does not do OCR. A scanned PDF is a photograph of paper. If you cannot select text in a PDF viewer, Word will not invent the words. You can still embed a picture of each page, but those pictures are not editable text. For a scan, keep the PDF or export page images."
        },
        {
          "q": "Does PDF to Word keep the original formatting?",
          "a": "It keeps a best-effort structure. Headings, paragraphs and simple lists usually survive. Exact fonts are not copied as the original font files. Tables are a best effort from text positions, so a tight grid may become loose lines. Columns, text wrapped around figures, headers and footnotes often need cleanup. Tick page pictures if the look of the page matters more than flowing text, then check the editable Word file before you send it."
        },
        {
          "q": "Is there a watermark on the Word file?",
          "a": "No. The converter does not add a watermark or a credit line. If you see one, it was already in the PDF. The file does not start with the name of this site."
        },
        {
          "q": "Can I open the DOCX on a Mac, phone or in LibreOffice?",
          "a": "Yes. The package is standard .docx. It opens in Word, LibreOffice and Google Docs on Mac, Windows, phone and tablet. The converter itself runs in a modern browser. On a phone, download the .docx before you switch apps, then open it in a Word editor."
        },
        {
          "q": "Does the PDF leave the browser?",
          "a": "No. Files are never uploaded. Convert PDF to Word online free with no email required: choose the file, run the tool, and download the .docx on this page. You can confirm the quiet Network tab with a test file before you convert a contract. Close the tab when you finish; the download on your device is the copy you keep."
        }
      ]
    },
    "bg": {
      "intro": [
        "Този безплатен конвертор PDF в Word превръща текстов PDF в редактируем Word файл в браузъра. Сваляш истински .docx — това е текущият формат, когато някой търси PDF в DOC или PDF в DOCX. Не е преименувана уеб страница. Няма регистрация, имейл, профил, пробен период и воден знак. PDF файлът не се качва: преобразуването става на устройството ти.",
        "Ползвай го, когато трябва от PDF в Word, за да поправиш изречение, да вземеш абзац или да пратиш работна чернова. Заглавията и абзаците се познават от текстовия слой, който PDF вече пази. Скан без избираем текст няма да стане Word, защото OCR не се предлага. Можеш да вградиш снимка на всяка страница, когато видът е по-важен от течащия текст.",
        "Прочети резултата, преди да разчиташ на него. Преобразуването сглобява документ по места и размер на шрифта. Не пресъздава проектирана брошура пиксел по пиксел. Пази оригиналния PDF, докато провериш имена, дати, числа и таблици в .docx."
      ],
      "steps": [
        {
          "name": "Избери текстов PDF",
          "text": "Избери PDF, в който вече можеш да маркираш думите в четец. Ако файлът поиска парола за отваряне, първо го отключи с паролата, която знаеш. Скан без текстов слой дава почти празен Word документ, защото конверторът чете текст, не снимка на хартия."
        },
        {
          "name": "Снимки по избор",
          "text": "Отметни вграждането на снимка на всяка страница, когато подредбата, печатите или колоните са по-важни от течащия текст. Снимката е визуална справка. Тя не прави скана текст за редакция и не замества липсващи думи."
        },
        {
          "name": "Изтегли .docx",
          "text": "Пусни конвертора и свали .docx. Отвори го в Word, LibreOffice или Google Документи. Прочети първата, средна и последна страница, преди да пратиш файла. Оригиналният PDF на устройството не се подменя."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Сваленият файл е пакет Office Open XML. Word и LibreOffice го отварят като документ. Локална проверка превръща пробния английски файл с пет страници, разархивира го и очаква думата Hello в word/document.xml. Същата проверка очаква старият ред „Generated locally“ да го няма.",
            "Кирилицата в изходния PDF се записва като Unicode. Български файл трябва да запази буквите. Пунктуацията остава до думите, които извличането вече е събрало, така че запетаята не се отделя от думата пред нея.",
            "DOC и DOCX не са един и същ файл. DOC е по-старият двоичен формат на Word. Този конвертор записва DOCX, който отварят текущите Word, LibreOffice и Google Документи. Ако някой е поискал PDF в DOC, .docx е файлът за пращане, освен ако изрично трябва стар .doc. Тази страница не записва .doc.",
            "Шрифтовете от PDF не се копират като оригиналните файлове. В .docx влизат думите. Ако знак е нарисуван като картинка, няма да стане буква. Изображения, които са били само рисунка на страницата, не влизат в течащия текст, освен ако вградиш снимки на страниците."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Сложни брошури, колони и точни таблици няма да станат безупречен Word файл. Дръж резултата за чернова, която четеш, преди да разчиташ на нея. Списание с колони често излиза в реда, в който PDF е пазил текста, а той невинаги е редът, в който човек чете.",
            "Когато после пак ти трябва PDF, конверторът Word в PDF може да запише нов PDF от .docx. Този път има свои граници на подредбата. За точен печат от Word експортирай от Word или LibreOffice.",
            "Обикновено остават: обикновени абзаци, кратки заглавия, прости списъци и букви в Уникод, включително кирилица, когато PDF ги е пазил като текст. Често се губят или се променят: точните шрифтове, стегнатата мрежа на таблици, текст около фигури, горни и долни колонтитули, бележки под линия и оригиналните прекъсвания на страници.",
            "Ако таблица дойде като свободни редове, сглоби я отново в Word, вместо да пращаш объркващо копие. Ако липсва заглавие, PDF може да го е пазил като рисунка. Тогава вградените снимки на страници дават визуална справка до течащия текст."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "PDF с парола първо се отключва. Оригиналът не се променя. Файлът .docx не се праща никъде.",
            "Големите файлове искат памет, защото всяка страница се чете в раздела. Над около 200 MB има предупреждение. Ако документът е огромен, първо извлечи нужните страници.",
            "Сканираният PDF е снимка на хартия. Ако в PDF четец не можеш да избереш текст, този конвертор не може да измисли думите. OCR не се предлага. Смесен файл — текстова корица и сканирани приложения — ще превърне само страниците, които вече имат текстов слой.",
            "Ако PDF е скан, ползвай инструмента OCR, за да разпознаеш български и английски текст от изображенията на страниците. PDF в Word пак иска текстов слой; OCR е отделната стъпка, която чете снимката на страницата.",
            "Това не е заверено копие на PDF. Това е възстановка за редакция. Не го ползвай като единствен запис на подписан договор, ако визуалната подредба на печати и подписи трябва да остане точна. В такъв случай пази PDF или вгради снимки на страниците и пак пази оригинала."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Отвори .docx и прочети първия абзац, преди да го пратиш. Ако думите са в грешен ред, текстовият слой на PDF е бил записан така. Инструментът не оправя мълчаливо реда на четене. На телефона отметката за снимки е под файла, а бутонът за сваляне се появява след като документът е готов.",
            "На телефон или таблет избери PDF от Файлове или Drive, изчакай резултата и свали .docx, преди да смениш приложението. Дълъг файл е по-бавен на малко устройство. Ако разделът се презареди, започни отново с по-малко страници. Същият конвертор работи в съвременен браузър на Mac, Windows, телефон и таблет. Няма отделно приложение за Mac и няма профил за създаване.",
            "След свалянето отвори файла в редактор на телефона и потърси име или число от последната страница. Ако търсенето го намира, текстът е влязъл в документа. Ако страница е празна, тя вероятно е била скан."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Не пращай .docx, сякаш е заверено копие на PDF. Това е възстановка на текстовия слой. Ако изречение липсва, не го е имало в слоя или е било нарисувано като част от картинка. Вградените снимки на страници не правят тези картинки текст за редакция. Прочети и думите, и снимките, ако си ги вградил, преди да разчиташ на файла. Кирилицата трябва да се вижда като букви, не като кутии. Липсващо заглавие обикновено значи, че PDF го е пазил като рисунка, не като текст, и тогава вградената снимка на страницата е по-честният запис. Запази PDF файла, докато не прочетеш документа от начало до край и не видиш, че смисълът е същият. Таблиците са опит, не обещание. Ако ред от таблица липсва, той не е бил отделен текст в PDF файла. Няма добавен ред с името на сайта в началото на документа. Сканирана страница няма да се появи като думи въобще. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа.",
            "Поверителността е свойство на начина, по който работи страницата. Конверторът чете PDF в раздела на браузъра. Можеш да потвърдиш това с пробен файл: отвори раздела Network, пусни инструмента и търси заявка, чието тяло е твоят PDF. Трябва да видиш скриптовете и шрифтовете на сайта, не документа да напуска машината. Затвори раздела, когато приключиш. Не пращай поверителен PDF на поддръжката; опиши проблема.",
            "Практични съвети: първо отключи заключен PDF; извлечи глава, ако файлът е огромен; отметни снимките за формуляри и писма с печат; сравни числа и дати с PDF; запиши .docx с ясно име. Ако ти трябват само думите, PDF в текст е по-просто. Ако ти трябват снимки на страници, PDF в JPG е честният износ."
          ]
        }
      ],
      "faq": [
        {
          "q": "Това безплатен конвертор PDF в Word без регистрация ли е?",
          "a": "Да. От PDF в Word безплатно, без регистрация, без профил, без имейл и без пробен период. На тази страница няма дневен лимит. Сваляш истински редактируем .docx — текущата форма на PDF в DOC/DOCX — не преименувана уеб страница. Реклама може да се появи само след като я позволиш."
        },
        {
          "q": "Сканиран PDF става ли редактируем Word?",
          "a": "Не. Този конвертор PDF в Word няма OCR. Сканираният PDF е снимка на хартия. Ако в PDF четец не можеш да избереш текст, Word няма да измисли думите. Можеш да вградиш снимка на всяка страница, но тези снимки не са текст за редакция. За скан пази PDF или изнеси страниците като изображения."
        },
        {
          "q": "PDF в Word пази ли оригиналната подредба?",
          "a": "Пази структура с най-добър опит. Заглавия, абзаци и прости списъци обикновено остават. Точните шрифтове не се копират като оригиналните файлове. Таблиците са опит по местата на текста, така че стегната мрежа може да стане свободни редове. Колони, текст около фигури, колонтитули и бележки под линия често искат почистване. Отметни снимките на страници, ако видът е по-важен от течащия текст, и прегледай редактируемия Word файл, преди да го пратиш."
        },
        {
          "q": "Има ли воден знак върху Word файла?",
          "a": "Не. Конверторът не слага воден знак и не добавя ред с името на сайта. Ако видиш такъв ред, той вече е бил в PDF. Файлът не започва с името на този сайт."
        },
        {
          "q": "Мога ли да отворя DOCX на Mac, телефон или в LibreOffice?",
          "a": "Да. Пакетът е стандартен .docx. Отваря се в Word, LibreOffice и Google Документи на Mac, Windows, телефон и таблет. Самият конвертор работи в съвременен браузър. На телефон свали .docx, преди да смениш приложението, после го отвори в редактор за Word."
        },
        {
          "q": "PDF напуска ли браузъра?",
          "a": "Не. Файловете не се качват. Конвертирането от PDF в Word онлайн е без имейл: избираш файла, пускаш инструмента и сваляш .docx на тази страница. Можеш да потвърдиш тихия раздел Network с пробен файл, преди да конвертираш договор. Затвори раздела, когато приключиш; сваленият файл на устройството е копието, което пазиш."
        }
      ]
    }
  },
  "pdf-to-text": {
    "en": {
      "intro": [
        "PDF to text reads the text layer and gives you UTF-8. You can copy it or download a .txt file. It does not look at pixels and it does not guess words from a photograph.",
        "A common failure in older extractors was a space before punctuation, so “Hello, world!” became “Hello , world !”. This tool joins glyphs using their positions, and the fixture text must come back as “Hello, world!” without that space."
      ],
      "steps": [
        {
          "name": "Select a PDF",
          "text": "Only the text layer is read. Pictures are skipped."
        },
        {
          "name": "Run it",
          "text": "You can copy the text or download a .txt file in UTF-8."
        },
        {
          "name": "Check punctuation",
          "text": "Commas and exclamation marks stay next to the words. A space is not inserted before them."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test downloads the .txt from the five-page English fixture and checks for that phrase. It also checks that the broken spacing is absent. The same run happens in both languages and both viewport sizes.",
            "If the PDF viewer already cannot select text, this page cannot either. That is a scan. Say so to yourself before you assume the tool failed."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Line breaks follow the PDF’s text items. A multi-column page may not read in the order a person would. Read the result before you paste it into an email.",
            "Nothing is sent to a server to be “cleaned up”. The copy button talks only to your clipboard. If the clipboard is blocked, use the download."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Password-protected files must be unlocked first. The original PDF is not edited. The .txt file is plain text with no hidden markup.",
            "Very large text layers still have to sit in the tab’s memory. Above about 200 MB you are warned. Extract the pages you need if the document is a long scan mixed with a few text pages."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "The copy button and the download are both on the result, after the text exists. There is no step that sends the paragraph to an online editor."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Paste the text into a plain editor and look at the first line and the last line. Column layouts often read across the wrong gap. Hyphens at line ends may stay, because the PDF stored them. This page will not rejoin hyphenated words. If you need the visual page, export JPG as well and keep both. The .txt file has no fonts and no layout, which is the point of it. A blank result means the page was a picture, not that the copy button failed. Keep the PDF beside the text until you have checked the last line. The download is plain UTF-8 with no markup and no added credit line. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why did I get almost nothing?",
          "a": "The page is probably a scan. There is no text layer to copy. Use PDF to JPG if you need the picture."
        },
        {
          "q": "Does it fix spelling?",
          "a": "No. You get the characters the PDF stored."
        },
        {
          "q": "Is the text sent anywhere to be copied?",
          "a": "The copy button uses the clipboard on your device. The download is a local .txt file."
        },
        {
          "q": "Are page breaks marked?",
          "a": "The text file can mark where a page ended so you can see the split."
        },
        {
          "q": "What about Cyrillic?",
          "a": "UTF-8 keeps the letters. A space is not added before a comma in „Здравей, свят“."
        },
        {
          "q": "Can I extract one page?",
          "a": "The whole text layer is read. Split or extract pages first if you want a smaller file."
        }
      ]
    },
    "bg": {
      "intro": [
        "PDF в текст чете текстовия слой и дава UTF-8. Можеш да го копираш или да свалиш .txt. Не гледа пиксели и не налучква думи от снимка.",
        "Честа грешка при стари извличания беше интервал преди пунктуацията, така че „Hello, world!“ ставаше „Hello , world !“. Този инструмент събира знаците по местата им и пробният текст трябва да се върне като „Hello, world!“ без този интервал."
      ],
      "steps": [
        {
          "name": "Избери PDF",
          "text": "Чете се само текстовият слой. Картинките се прескачат."
        },
        {
          "name": "Пусни го",
          "text": "Можеш да копираш текста или да свалиш .txt в UTF-8."
        },
        {
          "name": "Провери пунктуацията",
          "text": "Запетаите и удивителните остават до думите. Преди тях не се пъха интервал."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест сваля .txt от английския файл с пет страници и търси този израз. Проверява и че счупеният интервал го няма. Същото пускане минава на двата езика и при двата размера на прозореца.",
            "Ако PDF четецът вече не може да избере текст, тази страница също не може. Това е скан. Кажи си го, преди да решиш, че инструментът е сгрешил."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Новите редове следват текстовите късове на PDF. Страница с колони може да не се чете в реда, в който човек би чел. Прочети резултата, преди да го поставиш в писмо.",
            "Нищо не се праща към сървър, за да се „изчисти“. Бутонът за копиране говори само с клипборда. Ако клипбордът е блокиран, ползвай свалянето."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Файлове с парола първо се отключват. Оригиналният PDF не се редактира. Файлът .txt е чист текст без скрит маркер.",
            "Много голям текстов слой пак трябва да се побере в паметта на раздела. Над около 200 MB има предупреждение. Извлечи нужните страници, ако документът е дълъг скан с няколко текстови страници."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Бутонът за копиране и свалянето са върху резултата, след като текстът вече съществува. Няма стъпка, която праща абзаца към онлайн редактор. На телефона и двата бутона се виждат под съобщението, че обработката е свършила."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Постави текста в обикновен редактор и виж първия и последния ред. Колони често се четат през грешната междина. Тиретата в края на реда може да останат, защото PDF ги е пазил. Тази страница не събира разделени думи. Ако ти трябва визуалната страница, изнеси и JPG и пази и двете. Файлът .txt няма шрифтове и няма оформление и точно това му е смисълът. Интервал преди запетая е грешка, която този инструмент не бива да връща. Празен резултат значи, че страницата е била картина, а не че бутонът за копиране е сгрешил. Запази и PDF файла, докато не видиш, че текстът стига до последното изречение, което очакваш, и че буквите на кирилица не са станали на въпросителни. Сваленото е обикновен UTF-8 без скрит маркер и без добавен ред с името на сайта. Копирането ползва само клипборда на устройството ти. Няма сървър, който оправя текста вместо теб, и няма скрита корекция на правописа или на пунктуацията. Колоните не се подреждат автоматично в човешки ред на четене отляво надясно и отгоре надолу. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "Защо почти нищо не излезе?",
          "a": "Страницата вероятно е скан. Няма текстов слой за копиране. Ползвай PDF в JPG, ако ти трябва картината."
        },
        {
          "q": "Оправя ли правописа?",
          "a": "Не. Получаваш знаците, които PDF е пазил."
        },
        {
          "q": "Текстът праща ли се някъде, за да се копира?",
          "a": "Бутонът за копиране ползва клипборда на устройството. Сваленото е локален .txt файл."
        },
        {
          "q": "Отбелязват ли се краищата на страниците?",
          "a": "Текстовият файл може да отбележи къде е свършила страница, за да видиш срязването."
        },
        {
          "q": "А кирилицата?",
          "a": "UTF-8 пази буквите. Преди запетая в „Здравей, свят“ не се добавя интервал."
        },
        {
          "q": "Мога ли една страница?",
          "a": "Чете се целият текстов слой. Първо раздели или извлечи, ако искаш по-малък файл."
        }
      ]
    }
  },
  "jpg-to-pdf": {
    "en": {
      "intro": [
        "JPG to PDF places one or more JPEG or PNG images onto PDF pages. Use it when a photo or a scan saved as a picture needs to be a document someone can attach. The page size can be A4, US Letter, or fitted to the image.",
        "Files are checked by magic bytes. A text file renamed to .jpg is refused. Several images are allowed, and the move buttons set the order without dragging."
      ],
      "steps": [
        {
          "name": "Select JPG or PNG files",
          "text": "Each file is checked by its header, not by the name. WebP is not accepted on this page."
        },
        {
          "name": "Order them",
          "text": "Move up and move down change the page order. The top image is page 1."
        },
        {
          "name": "Choose a page size",
          "text": "A4, Letter, or a page fitted to the image. Then download one PDF."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test selects the tiny sample PNG, downloads a PDF, and checks that it opens with exactly one page. That is a real file, not a mock. A large photo follows the same path and simply needs more memory.",
            "There is no promise about print sharpness. A small image stays small when you choose Fit, and it is scaled to the page when you choose A4. Scaling up does not add detail."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "The tool does not read words out of the picture. If you need text, this is the wrong page.",
            "The original images stay on disk. The PDF is a new file. It is not sent to a server. You can continue with compress if the PDF is heavier than you wanted."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Above about 200 MB of images the tab may struggle, because each picture is decoded in memory. Add them in batches if a phone warns you.",
            "English and Bulgarian pages both accept the same PNG in the automated test, at desktop width and at 390 pixels."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "The page-size menu defaults to A4. Change it before you run the tool if the picture should not be letterboxed onto A4. The order of the list is the order of the pages."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Put the images in the order a reader should see them before you press the button. A4 will add margins around a wide photo, and Fit will not. A sideways phone picture may stay sideways if the browser did not apply the camera orientation. Rotate the PDF after, or turn the image first. Several small images become several pages, not a collage on one page. A renamed text file is refused before a page is drawn. Check page 1 against the first row in the list before you send it. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does a 1-pixel PNG work?",
          "a": "Yes. The test uses a tiny PNG and expects a one-page PDF. A real photo works the same way, with a larger page."
        },
        {
          "q": "Will the PDF be searchable?",
          "a": "No. The images are drawn onto pages. There is no text layer unless the picture itself shows letters, and those letters are not read."
        },
        {
          "q": "Can I mix JPG and PNG?",
          "a": "Yes, in one list. Each file must be a real JPEG or PNG."
        },
        {
          "q": "What does Fit do?",
          "a": "The page is the image size plus a small margin, instead of squeezing the picture onto A4."
        },
        {
          "q": "Is EXIF rotation applied?",
          "a": "Browsers differ. If a phone photo looks sideways, rotate the PDF afterwards or turn the image before you select it."
        },
        {
          "q": "Are the images uploaded?",
          "a": "No. The PDF is built in the tab and downloaded locally."
        }
      ]
    },
    "bg": {
      "intro": [
        "JPG в PDF слага една или повече JPEG или PNG картинки върху PDF страници. Ползва се, когато снимка или скан, записан като картина, трябва да стане документ за прикачване. Размерът може да е A4, US Letter или според картинката.",
        "Файловете се проверяват по началните байтове. Текстов файл, преименуван на .jpg, се отказва. Няколко картинки са позволени, а бутоните за местене задават реда без влачене."
      ],
      "steps": [
        {
          "name": "Избери JPG или PNG",
          "text": "Всеки файл се проверява по заглавката, не по името. WebP не се приема на тази страница."
        },
        {
          "name": "Подреди ги",
          "text": "Нагоре и надолу сменят реда. Най-горната снимка е страница 1."
        },
        {
          "name": "Избери размер",
          "text": "A4, Letter или страница по снимката. После изтегли един PDF."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест избира мъничкия пробен PNG, сваля PDF и проверява, че се отваря с точно една страница. Това е истински файл, не макет. Голяма снимка минава по същия път и просто иска повече памет.",
            "Няма обещание за острота при печат. Малка картинка си остава малка при „според снимката“ и се мащабира към страницата при A4. Увеличаването не добавя детайл."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Инструментът не чете думи от картинката. Ако ти трябва текст, това не е правилната страница.",
            "Оригиналните снимки остават на диска. PDF е нов файл. Не се праща към сървър. Можеш да продължиш с компресиране, ако PDF е по-тежък, отколкото искаш."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Над около 200 MB картинки разделът може да се затрудни, защото всяка се декодира в паметта. Добавяй ги на части, ако телефонът предупреди.",
            "Българската и английската страница приемат същия PNG в автоматичния тест, при ширина за бюро и при 390 пиксела."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Менюто за размера тръгва от A4. Смени го, преди да пуснеш инструмента, ако картинката не трябва да ляга върху A4 с полета. Редът в списъка е редът на страниците. Бутоните нагоре и надолу са достатъчно големи за пръст и не изискват влачене."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Подреди снимките в реда, в който читателят трябва да ги види, преди да натиснеш бутона. A4 слага полета около широка снимка, а „според снимката“ не. Снимка от телефон настрани може да си остане такава, ако браузърът не е приложил ориентацията на камерата. Завърти PDF после или обърни картинката преди това. Няколко малки снимки стават няколко страници, не колаж на една. Провери първата страница на сваленото спрямо първия ред в списъка. Преименуван текстов файл се отказва, преди да се нарисува страница, защото се гледат началните байтове, не разширението. Ако снимките са много, добавяй ги на части, за да не свърши паметта на телефона наведнъж. Увеличаването върху A4 не добавя детайл, който го е нямало в снимката. Броят страници в PDF трябва да съвпада с броя приети картинки. Няма текстов слой върху тези страници. Сваленото е нов файл, а снимките си остават на диска непроменени и с първоначалните имена. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "PNG от един пиксел работи ли?",
          "a": "Да. Тестът ползва мъничък PNG и очаква PDF с една страница. Истинска снимка минава по същия път, с по-голяма страница."
        },
        {
          "q": "PDF файлът ще се търси ли?",
          "a": "Не. Снимките се рисуват върху страници. Няма текстов слой, освен ако самата картинка показва букви, а те не се четат."
        },
        {
          "q": "Мога ли да смесвам JPG и PNG?",
          "a": "Да, в един списък. Всеки файл трябва да е истински JPEG или PNG."
        },
        {
          "q": "Какво прави „според снимката“?",
          "a": "Страницата е размерът на картинката плюс малко поле, вместо да се мачка върху A4."
        },
        {
          "q": "EXIF завъртането прилага ли се?",
          "a": "Браузърите се различават. Ако снимка от телефон е настрани, завърти PDF после или обърни картинката, преди да я избереш."
        },
        {
          "q": "Снимките качват ли се?",
          "a": "Не. PDF се сглобява в раздела и се сваля локално."
        }
      ]
    }
  },
  "unlock-pdf": {
    "en": {
      "intro": [
        "Unlock PDF is for a file you already have the right to open. If the PDF opens without a password but blocks printing or copying, the page rewrites it so those owner restrictions are gone, when the file structure allows that rewrite.",
        "If the PDF asks for an open password, type the one you know. The page asks PDF.js to open it with that password. A wrong password stops. There is no second guess."
      ],
      "steps": [
        {
          "name": "Select a PDF you are allowed to open",
          "text": "If it opens without a password, owner restrictions are rewritten away when the file allows that."
        },
        {
          "name": "Enter the password only if asked",
          "text": "We do not try other passwords. A wrong one stops with a clear message."
        },
        {
          "name": "Download",
          "text": "The new PDF opens without that password. The text stays selectable."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "A file that only has owner restrictions opens with an empty password. A real open password is decrypted in the browser and the text stays selectable.",
            "The browser test uses sample-locked.pdf, fills secret123, downloads, and loads the PDF with a reader that has no password. The page count must be 5. The same steps run in English and Bulgarian, at 1440 pixels and at 390."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Do not use this on a file whose password you are not allowed to use. The terms say that. The tool will not stop you technically if you type a password you should not have, and that is on you.",
            "A normal PDF that was never encrypted still downloads as a rewritten PDF with the same page count. That path does not redraw pages."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "There is no protect tool beside this one. Adding a new password needs encryption support we did not ship, because the tested path only removes a password you already know.",
            "The password field is not stored and is not sent anywhere. It lives in the page until you start over or leave. The Network tab should not show the file or the password leaving the browser."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "Leave the password blank when the file opens by itself and you only want owner restrictions removed. Fill it only when the PDF refuses to open. The field is a password input, so the letters are hidden while you type."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Type the password yourself. Do not paste it from a message you are not sure you should have. A successful download that says the pages were redrawn is a picture PDF: good enough to open and print, not a substitute for the original text layer. Keep the original if you still need to select text and you can open it with the password in a full PDF reader. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Will this guess a forgotten password?",
          "a": "No. If you do not know it, the tool cannot help. That is deliberate."
        },
        {
          "q": "What does the test use?",
          "a": "A fixture we encrypted ourselves with the password secret123. The download must open in a PDF reader with 5 pages and no password."
        },
        {
          "q": "Why might text stop being selectable?",
          "a": "An open password is decrypted in the browser and the text stays selectable. Owner-only restrictions open with an empty password."
        },
        {
          "q": "Is this a crack?",
          "a": "No. There is no word list and no loop of attempts."
        },
        {
          "q": "Can I protect a PDF here?",
          "a": "No. Setting a new password is not offered. The library in the page does not write AES encryption, and an untested encryptor is not listed."
        },
        {
          "q": "What if the password is wrong?",
          "a": "You get a message to check it. Nothing is downloaded."
        }
      ]
    },
    "bg": {
      "intro": [
        "Отключването е за файл, който вече имаш право да отвориш. Ако PDF се отваря без парола, но спира печата или копирането, страницата го презаписва, така че тези ограничения на собственика отпадат, когато структурата на файла го позволява.",
        "Ако PDF поиска парола за отваряне, напиши тази, която знаеш. Страницата кара PDF.js да го отвори с нея. Грешна парола спира. Няма втори опит."
      ],
      "steps": [
        {
          "name": "Избери PDF, който имаш право да отвориш",
          "text": "Ако се отваря без парола, ограниченията на собственика се махат, когато файлът го позволява."
        },
        {
          "name": "Въведи паролата само ако я поиска",
          "text": "Не пробваме други пароли. Грешна парола спира с ясно съобщение."
        },
        {
          "name": "Изтегли",
          "text": "Новият PDF се отваря без тази парола. Текстът остава избираем."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Файл само с ограничения за собственик се отваря с празна парола. Истинска парола за отваряне се разшифрова в браузъра и текстът остава избираем.",
            "Браузърният тест ползва sample-locked.pdf, попълва secret123, сваля и зарежда PDF с четец без парола. Броят страници трябва да е 5. Същите стъпки минават на български и английски, при 1440 и при 390 пиксела."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Не ползвай това върху файл, чиято парола нямаш право да въведеш. Условията го казват. Инструментът няма да те спре технически, ако напишеш парола, която не бива да имаш, и това остава за теб.",
            "Обикновен PDF, който никога не е бил шифрован, пак се сваля като презаписан PDF със същия брой страници. Този път не прерисува страници."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "До този инструмент няма защита с нова парола. Нова парола иска шифроване, което не е пуснато, защото проверената пътека само маха парола, която вече знаеш.",
            "Полето за паролата не се пази и не се праща никъде. Живее на страницата, докато не започнеш отначало или не я напуснеш. Разделът Network не трябва да показва файла или паролата да напускат браузъра."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Остави паролата празна, когато файлът се отваря сам и искаш само да паднат ограниченията на собственика. Попълни я само когато PDF отказва да се отвори. Полето е за парола, затова буквите са скрити, докато пишеш. На телефона то е под файла, а не в отделен прозорец, който се губи зад клавиатурата."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Напиши паролата сам. Не я поставяй от съобщение, за което не си сигурен, че трябва да го имаш. Успешно сваляне, което казва, че страниците са прерисувани, е PDF от картинки: стига за отваряне и печат, не замества оригиналния текстов слой. Пази оригинала, ако още ти трябва да избираш текст и можеш да го отвориш с паролата в пълен PDF четец. Грешна парола не пуска втори скрит опит. Полето не се записва в браузъра след като напуснеш страницата. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "Това налучква ли забравена парола?",
          "a": "Не. Ако не я знаеш, инструментът не може да помогне. Така е нарочно."
        },
        {
          "q": "Какво ползва тестът?",
          "a": "Файл, който сами сме заключили с паролата secret123. Сваленото трябва да се отвори в PDF четец с 5 страници и без парола."
        },
        {
          "q": "Защо текстът може да спре да се избира?",
          "a": "Паролата за отваряне се разшифрова в браузъра и текстът остава избираем. Ограничения само за собственик се отварят с празна парола."
        },
        {
          "q": "Това разбиване ли е?",
          "a": "Не. Няма списък с думи и няма цикъл от опити."
        },
        {
          "q": "Мога ли да защитя PDF тук?",
          "a": "Не. Нова парола не се предлага. Библиотеката на страницата не записва AES шифроване, а непроверен шифровач не влиза в списъка."
        },
        {
          "q": "Какво става при грешна парола?",
          "a": "Получаваш съобщение да я провериш. Нищо не се сваля."
        }
      ]
    }
  },
  "add-page-numbers": {
    "en": {
      "intro": [
        "Add page numbers draws a number on every page of one PDF. English pages default to “Page 1 of N”. Bulgarian pages default to “Страница 1 от N”. You can switch the style before you run it. The site does not add its own name.",
        "Cyrillic needs a font the PDF did not already have. The page loads Liberation Sans from this site, subsets the characters you use, and embeds that subset. A unit test builds “Страница 1 от 2” and reads those words back with PDF.js."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The page reads the file and will number every page."
        },
        {
          "name": "Pick a style",
          "text": "English pages start on “Page 1 of N”. Bulgarian pages start on “Страница 1 от N”. You can switch."
        },
        {
          "name": "Download",
          "text": "The new file keeps the same page count. The numbers are drawn in a font that includes Cyrillic."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test opens the five-page fixture, downloads, and checks the page count and the number text. English expects “Page 1 of”. Bulgarian expects “Страница 1 от”. Both viewports, 1440 and 390, run the same check.",
            "Numbers already painted into the page art stay. This tool does not find and erase them. If a footer already says “1”, you may see two numbers. Crop or a redesign of the source is the way to clear the old one."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "The original text layer stays selectable. This is not the grayscale tool and not strong compression. A password-protected file is refused until you unlock it.",
            "Position is the bottom centre. There is no drag handle for a custom corner on this page. That keeps the control simple and the same on a phone."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Above about 200 MB the tab may struggle because the whole file is rewritten in memory. Extract the range you need first if the document is huge.",
            "After download you can continue with compress or merge. The numbered file stays in memory for that hop only."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "The style menu is a normal select. Changing it does not upload anything. Download and look at the last page as well as the first: “of N” should match the page count you started with. On a phone the controls sit under the file and the main button stays in the bottom bar after you choose a file. The original in your folder is not replaced. Nothing from the document is sent to a server while this runs."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "After you download, jump to the last page and read the number there. It should agree with the page count of the file you started with, unless you changed the style to a bare 1, 2, 3. A number that was already printed in the footer is still there, so two numbers on one page means the source already had one. The new number is selectable text in Liberation Sans. If a Cyrillic phrase shows boxes instead of letters, the font failed to load from this site and you should reload and try once more before you send the file. The original PDF in your folder is unchanged. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does “Страница 1 от N” actually use Cyrillic?",
          "a": "Yes. The font is Liberation Sans, embedded and subset. A unit test reads “Страница 1 от 2” back out of the PDF."
        },
        {
          "q": "Can I start at a number other than 1?",
          "a": "The engine accepts a start number. This page uses 1 so the visible label matches the page."
        },
        {
          "q": "Will existing numbers be removed?",
          "a": "No. New numbers are drawn on top. If the page already has a number painted into the art, you will see both."
        },
        {
          "q": "Is the text still selectable?",
          "a": "Yes, including the new numbers. Pages are not redrawn as pictures."
        },
        {
          "q": "Where do the numbers sit?",
          "a": "Bottom centre, clear of the very edge, so a printer margin is less likely to clip them."
        },
        {
          "q": "What does the browser test check?",
          "a": "Five pages remain, and the text of the file contains “Page 1 of” in English or “Страница 1 от” in Bulgarian."
        }
      ]
    },
    "bg": {
      "intro": [
        "Номерирането рисува номер на всяка страница на един PDF. Българските страници тръгват от „Страница 1 от N“. Английските тръгват от „Page 1 of N“. Можеш да смениш вида, преди да пуснеш. Сайтът не слага свое име.",
        "Кирилицата иска шрифт, който PDF не е имал. Страницата зарежда Liberation Sans от този сайт, взима само нужните знаци и ги вгражда. Единичен тест прави „Страница 1 от 2“ и чете тези думи обратно с PDF.js."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Страницата чете файла и номерира всяка страница."
        },
        {
          "name": "Избери вид",
          "text": "Българските страници тръгват от „Страница 1 от N“. Английските тръгват от „Page 1 of N“. Можеш да смениш."
        },
        {
          "name": "Изтегли",
          "text": "Новият файл пази същия брой страници. Номерата се рисуват с шрифт, който включва кирилица."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест отваря файла с пет страници, сваля и проверява броя и текста на номера. Английският очаква „Page 1 of“. Българският очаква „Страница 1 от“. И двата прозореца, 1440 и 390, пускат същата проверка.",
            "Номера, които вече са нарисувани в страницата, остават. Този инструмент не ги търси и не ги трие. Ако долу вече пише „1“, може да видиш два номера. Изрязване или нов източник маха стария."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Оригиналният текстов слой остава избираем. Това не е сивият инструмент и не е силната компресия. Файл с парола се отказва, докато не го отключиш.",
            "Мястото е долу в средата. Няма влачене към произволен ъгъл на тази страница. Така контролът е прост и еднакъв на телефон."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Над около 200 MB разделът може да се затрудни, защото целият файл се презаписва в паметта. Ако документът е огромен, първо извлечи диапазона.",
            "След сваляне можеш да продължиш с компресиране или обединяване. Номерираният файл остава в паметта само за тази стъпка."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Менюто за вида е обикновен избор. Смяната му не праща нищо. Изтегли и виж последната страница, не само първата: „от N“ трябва да съвпада с броя, от който тръгна. На телефона контролите са под файла, а основният бутон стои в лентата отдолу, след като избереш файл. Оригиналът в папката не се подменя. Докато това работи, от документа не се праща нищо към сървър."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "След като свалиш, мини на последната страница и прочети номера там. Той трябва да съвпада с броя страници на файла, от който тръгна, освен ако си сменил вида на голо 1, 2, 3. Номер, който вече е бил отпечатан в долния край, си остава, затова два номера на една страница значат, че източникът вече е имал един. Новият номер е избираем текст с Liberation Sans. Ако кирилският израз се вижда като кутии вместо букви, шрифтът не се е заредил от този сайт и презареди, преди да пратиш файла. Оригиналният PDF в папката е непроменен. Няма сървър, който пази номерата, които си избрал. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        },
        {
          "heading": "Още една проверка",
          "paragraphs": [
            "Ако на последната страница номерът не съвпада с броя, не пращай файла. Върни се и пусни инструмента пак от оригинала, без да номерираш вече номерирано копие."
          ]
        }
      ],
      "faq": [
        {
          "q": "„Страница 1 от N“ наистина ли е на кирилица?",
          "a": "Да. Шрифтът е Liberation Sans, вграден и съкратен. Единичен тест чете „Страница 1 от 2“ обратно от PDF."
        },
        {
          "q": "Мога ли да започна от число различно от 1?",
          "a": "Двигателят приема начално число. Тази страница ползва 1, за да съвпада надписът със страницата."
        },
        {
          "q": "Стари номера махат ли се?",
          "a": "Не. Новите се рисуват отгоре. Ако номерът вече е част от рисунката, ще видиш и двата."
        },
        {
          "q": "Текстът остава ли избираем?",
          "a": "Да, включително новите номера. Страниците не се прерисуват като картинки."
        },
        {
          "q": "Къде стоят номерата?",
          "a": "Долу в средата, малко навътре от ръба, за да не ги среже печатът."
        },
        {
          "q": "Какво проверява браузърният тест?",
          "a": "Остават пет страници и текстът съдържа „Page 1 of“ на английски или „Страница 1 от“ на български."
        }
      ]
    }
  },
  "add-watermark": {
    "en": {
      "intro": [
        "The watermark tool draws words you type across every page. The words are yours. This site does not stamp “PDFDaVinci” or any other credit onto the file.",
        "The stamp is light and diagonal so a reader can still see the page. It is not a black box and it is not redaction. If you need text gone, this is the wrong tool."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The file is checked before any words are drawn."
        },
        {
          "name": "Type your own words",
          "text": "The box starts empty. The site does not invent a mark and does not add its name."
        },
        {
          "name": "Download",
          "text": "The same words are drawn across every page, lightly, on a diagonal."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "Cyrillic works because the same embedded font used for page numbers is used here. Type „ЧЕРНОВА“ if that is the word you want. Latin “DRAFT” is what the automated test types.",
            "The browser test fills DRAFT, downloads the five-page fixture, and reads the PDF text back. DRAFT must be there, and the page count must stay 5. English and Bulgarian, desktop and 390 pixels."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "An empty box is an error, not a silent skip. You have to decide the words. Eighty characters is the cap.",
            "Existing page content stays selectable underneath. A password-protected file is refused until you unlock it."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "The stamp is centred and rotated. There is no drag placement on this page. That keeps one clear action.",
            "Large files are rewritten in memory. Above about 200 MB you are warned. The original file on disk is not changed."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "Type the shortest word that still says what you mean. A long sentence at a large size runs off the page even though the tool will accept up to 80 characters. Look at one middle page of the download, not only the first. On a phone the controls sit under the file and the main button stays in the bottom bar after you choose a file. The original in your folder is not replaced. Nothing from the document is sent to a server while this runs."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "A watermark here is words, not a logo file. There is no upload of a picture stamp. The words sit on a diagonal at a light opacity so the page can still be read. If you needed the words to hide a paragraph, this tool will disappoint you on purpose: the paragraph is still selectable underneath. Type a short word, download, and look at a middle page in a normal reader. Eighty characters is the maximum so a sentence does not run off the edge. Cyrillic is drawn with the same embedded font as page numbers. The site name is not added for you. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does the site add its own watermark?",
          "a": "No. If you leave the box empty, the tool stops and asks you to type something."
        },
        {
          "q": "Can I set the opacity?",
          "a": "The page uses a light opacity so the page underneath stays readable. It is not a slider."
        },
        {
          "q": "Is the text selectable?",
          "a": "Yes. The words are real PDF text, including Cyrillic if you type it. The font is Liberation Sans."
        },
        {
          "q": "What does the test type?",
          "a": "The browser test types DRAFT, downloads, and expects that word in the PDF text. The page count stays 5."
        },
        {
          "q": "Will this hide secrets?",
          "a": "No. A light stamp does not redact. Text underneath is still there."
        },
        {
          "q": "How long can the words be?",
          "a": "Up to 80 characters. Longer text is refused so it does not run off the page."
        }
      ]
    },
    "bg": {
      "intro": [
        "Водният знак рисува думите, които напишеш, върху всяка страница. Думите са твои. Този сайт не печата „PDFDaVinci“ или друг кредит във файла.",
        "Печатът е лек и по диагонал, за да се вижда страницата. Не е черно каре и не е заличаване. Ако текстът трябва да изчезне, това не е инструментът."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Файлът се проверява, преди да се нарисуват думи."
        },
        {
          "name": "Напиши своите думи",
          "text": "Полето тръгва празно. Сайтът не измисля знак и не слага името си."
        },
        {
          "name": "Изтегли",
          "text": "Същите думи се рисуват на всяка страница, леко, по диагонал."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Кирилицата работи, защото се ползва същият вграден шрифт като при номерата. Напиши „ЧЕРНОВА“, ако това е думата. Автоматичният тест пише латинското DRAFT.",
            "Браузърният тест попълва DRAFT, сваля файла с пет страници и чете текста обратно. DRAFT трябва да е там, а броят страници да остане 5. Английски и български, бюро и 390 пиксела."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Празно поле е грешка, не тихо прескачане. Ти решаваш думите. Таванът е осемдесет знака.",
            "Съдържанието отдолу остава избираемо. Файл с парола се отказва, докато не го отключиш."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Печатът е в средата и е завъртян. На тази страница няма влачене до произволно място. Така действието е едно.",
            "Големите файлове се презаписват в паметта. Над около 200 MB има предупреждение. Оригиналът на диска не се променя."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Напиши най-кратката дума, която пак казва какво искаш. Дълго изречение с едър размер излиза от страницата, макар инструментът да приема до 80 знака. Виж една средна страница на сваленото, не само първата. На телефона контролите са под файла, а основният бутон стои в лентата отдолу, след като избереш файл. Оригиналът в папката не се подменя. Докато това работи, от документа не се праща нищо към сървър."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Водният знак тук са думи, не файл с лого. Няма избиране на картинка за печат. Думите стоят по диагонал с лека плътност, за да се чете страницата. Ако си искал думите да скрият абзац, този инструмент нарочно ще те разочарова: абзацът отдолу пак се избира. Напиши къса дума, изтегли и виж средна страница в обикновен четец. Осемдесет знака е таванът, за да не излезе изречение от ръба. Кирилицата се рисува със същия вграден шрифт като номерата. Името на сайта не се добавя вместо теб. Оригиналът в папката си остава. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        },
        {
          "heading": "Още една проверка",
          "paragraphs": [
            "Думите трябва да се четат върху съдържанието, не да го закриват. Ако печатът е твърде силен за вкуса ти, това е границата на тази страница: няма плъзгач. Напиши по-къса дума или се откажи. Кирилицата се вгражда с шрифта на сайта. Празно поле не пуска мълчалив файл без знак. Оригиналът без печат остава в папката, докато сам не го изтриеш. Прегледай поне една средна страница, не само корицата, защото всяка страница получава същите думи. Ако думите липсват на сваленото, пусни пак от оригинала и не презаписвай грешното копие отгоре. Не пращай файл, който не си отворил. Провери още веднъж."
          ]
        }
      ],
      "faq": [
        {
          "q": "Сайтът слага ли свой воден знак?",
          "a": "Не. Ако оставиш полето празно, инструментът спира и иска да напишеш нещо."
        },
        {
          "q": "Мога ли да задам плътност?",
          "a": "Страницата ползва лека плътност, за да се чете страницата отдолу. Няма плъзгач."
        },
        {
          "q": "Текстът избираем ли е?",
          "a": "Да. Думите са истински PDF текст, включително кирилица, ако я напишеш. Шрифтът е Liberation Sans."
        },
        {
          "q": "Какво пише тестът?",
          "a": "Браузърният тест пише DRAFT, сваля и очаква тази дума в текста на PDF. Броят страници остава 5."
        },
        {
          "q": "Това скрива ли тайни?",
          "a": "Не. Лек печат не заличава. Текстът отдолу си остава."
        },
        {
          "q": "Колко дълъг може да е текстът?",
          "a": "До 80 знака. По-дълъг текст се отказва, за да не излезе от страницата."
        }
      ]
    }
  },
  "sign-pdf": {
    "en": {
      "intro": [
        "Sign PDF places a typed name on the last page, over a short line. The label on the page says this is a visual signature, not a qualified electronic signature. Do not use it where a law requires a QES.",
        "The name is real text in Liberation Sans, so a Cyrillic name is drawn as Cyrillic, not as missing boxes. The automated test uses the Latin name “A. Petrova” and reads it back from the file."
      ],
      "steps": [
        {
          "name": "Select a PDF you may mark",
          "text": "This draws a name. It does not create a qualified electronic signature."
        },
        {
          "name": "Type the name",
          "text": "It is placed on the last page, above a short line, at the bottom right."
        },
        {
          "name": "Download",
          "text": "Open the last page and read the name. The page count does not change."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test types that name, downloads the five-page fixture, and expects “A. Petrova” in the extracted text. Page count stays 5. English, Bulgarian, 1440 and 390.",
            "There is no ink canvas and no uploaded scan of a signature. If you need a picture of handwriting, this page does not do that. Type the name you want people to read."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "The file is not locked and not certified. Someone can still edit it. Flatten is a separate tool and is not applied automatically.",
            "An empty name is refused. Eighty characters is the limit. A password-protected PDF is refused until you unlock it."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "The original on disk is untouched. The download is a new file whose name ends with -signed.",
            "Nothing about the name is sent to a server. If you close the tab before you download, the name is gone with the page."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "Read the last page of the download before you send it. The line above the name is part of the mark. If the last page is already full, the name may sit on top of existing text. That is a limit of a fixed corner, not a hidden setting. On a phone the controls sit under the file and the main button stays in the bottom bar after you choose a file. The original in your folder is not replaced. Nothing from the document is sent to a server while this runs."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "The name lands on the last page only, at the bottom right, above a short line. It is typed text, not a photo of handwriting and not a qualified electronic signature. A court, a bank, or a registry that asks for a QES will not accept this mark as that thing. The test name is A. Petrova so the download can be checked for those exact letters. A Cyrillic name uses the embedded font. If the last page is crowded, the name can overlap existing text because the corner is fixed. Read that page before you send the file. The page does not store the name after you leave. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is this a qualified electronic signature?",
          "a": "No. It is a visual mark. It is not a QES and it does not prove identity to a court by itself."
        },
        {
          "q": "Which page receives the name?",
          "a": "The last page. There is no page picker on this screen."
        },
        {
          "q": "What does the test check?",
          "a": "It types “A. Petrova”, downloads, and expects that string in the PDF text. Five pages remain."
        },
        {
          "q": "Can I draw with a finger?",
          "a": "Not on this page. The mark is the name you type, set in Liberation Sans, so Cyrillic names work."
        },
        {
          "q": "Does it lock the file?",
          "a": "No. The PDF stays editable. Flatten afterwards if you want annotations dropped."
        },
        {
          "q": "Where is the name stored?",
          "a": "Only inside the PDF you download. The page does not keep a copy of the name."
        }
      ]
    },
    "bg": {
      "intro": [
        "Подписването слага написано име на последната страница, над къса линия. Надписът на страницата казва, че това е визуален подпис, не квалифициран електронен подпис. Не го ползвай там, където законът иска КЕП.",
        "Името е истински текст с Liberation Sans, затова кирилско име се рисува на кирилица, не като празни кутии. Автоматичният тест ползва латинското „A. Petrova“ и го чете обратно от файла."
      ],
      "steps": [
        {
          "name": "Избери PDF, който имаш право да отбележиш",
          "text": "Това рисува име. Не прави квалифициран електронен подпис."
        },
        {
          "name": "Напиши името",
          "text": "Слага се на последната страница, над къса линия, долу вдясно."
        },
        {
          "name": "Изтегли",
          "text": "Отвори последната страница и прочети името. Броят страници не се променя."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест пише това име, сваля файла с пет страници и очаква „A. Petrova“ в извлечения текст. Броят остава 5. Английски, български, 1440 и 390.",
            "Няма платно за мастило и няма качена снимка на подпис. Ако ти трябва снимка на почерк, тази страница не го прави. Напиши името, което хората трябва да прочетат."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Файлът не се заключва и не се заверява. Някой пак може да го редактира. Изглаждането е отделен инструмент и не се пуска само.",
            "Празно име се отказва. Границата е осемдесет знака. PDF с парола се отказва, докато не го отключиш."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Оригиналът на диска не се пипа. Сваленото е нов файл, чието име завършва с -signed.",
            "Нищо от името не се праща към сървър. Ако затвориш раздела, преди да свалиш, името си отива със страницата."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Прочети последната страница на сваленото, преди да го пратиш. Линията над името е част от знака. Ако последната страница вече е пълна, името може да застане върху съществуващ текст. Това е граница на фиксирания ъгъл, не скрита настройка. На телефона контролите са под файла, а основният бутон стои в лентата отдолу, след като избереш файл. Оригиналът в папката не се подменя. Докато това работи, от документа не се праща нищо към сървър."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Името отива само на последната страница, долу вдясно, над къса линия. Това е написан текст, не снимка на почерк и не квалифициран електронен подпис. Съд, банка или регистър, които искат КЕП, няма да приемат този знак за това нещо. Тестовото име е A. Petrova, за да може сваленото да се провери за тези точни букви. Кирилско име ползва вградения шрифт. Ако последната страница е тясна, името може да застъпи съществуващ текст, защото ъгълът е фиксиран. Прочети тази страница, преди да пратиш файла. Страницата не пази името, след като я напуснеш. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        },
        {
          "heading": "Още една проверка",
          "paragraphs": [
            "Името е на последната страница, не на първата. Отвори точно нея. Ако там вече има текст в долния десен ъгъл, името може да го застъпи и това се вижда веднага. Няма чертеж с пръст и няма снимка на подпис. КЕП не се издава тук. Файлът не се заключва. Ако ти трябва и премахване на полета, изглаждането е отделна стъпка след това, не част от този бутон. Ако името го няма на последната страница, пусни инструмента пак от оригинала."
          ]
        }
      ],
      "faq": [
        {
          "q": "Това квалифициран електронен подпис ли е?",
          "a": "Не. Това е визуален знак. Не е КЕП и само по себе си не доказва самоличност пред съд."
        },
        {
          "q": "Коя страница получава името?",
          "a": "Последната. На този екран няма избор на страница."
        },
        {
          "q": "Какво проверява тестът?",
          "a": "Пише „A. Petrova“, сваля и очаква този низ в текста на PDF. Остават пет страници."
        },
        {
          "q": "Мога ли да рисувам с пръст?",
          "a": "Не на тази страница. Знакът е името, което напишеш, с Liberation Sans, затова кирилски имена работят."
        },
        {
          "q": "Заключва ли файла?",
          "a": "Не. PDF остава редактируем. После изглади, ако искаш анотациите да отпаднат."
        },
        {
          "q": "Къде се пази името?",
          "a": "Само в PDF, който сваляш. Страницата не пази копие на името."
        }
      ]
    }
  },
  "crop-pdf": {
    "en": {
      "intro": [
        "Crop PDF trims the same margin, in millimetres, from every edge of every page. It changes the crop box. It does not photograph the page.",
        "Ten millimetres is the starting value. The page converts that to points (72 points per inch) and shrinks the box. The browser test compares the width before and after a 10 mm trim and expects a clearly smaller crop."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "Every page is trimmed by the same amount."
        },
        {
          "name": "Set the margin in millimetres",
          "text": "The page starts at 10 mm. The value is converted to PDF points."
        },
        {
          "name": "Download",
          "text": "The crop box is smaller. Page count stays the same. Text stays selectable."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "A margin that would leave a tiny sliver is refused. You see an error that names the problem. The original file is not written over.",
            "Because this is a crop box, a strict “delete the pixels outside” is not what every reader does. If you need the outside gone for good, that is a different and harsher operation, and this page does not claim it."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Text stays selectable. Rotation and page size differences are kept, then the margin is taken from whatever box the page already had.",
            "Password-protected files are refused until unlocked. Non-PDFs are refused at the header."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Use this for a scanner border or a too-wide margin. Do not use it to hide a paragraph: the paragraph may still be in the file.",
            "Above about 200 MB you are warned. The rewrite happens in the tab. The download name ends with -cropped."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "Look at the download at 100 percent, not only as a thumbnail. A 10 mm trim is modest. Raise the number only after you have seen that the text is still inside the box. On a phone the controls sit under the file and the main button stays in the bottom bar after you choose a file. The original in your folder is not replaced. Nothing from the document is sent to a server while this runs."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Ten millimetres is the starting trim on every edge. The browser test checks that the crop box actually gets narrower, not only that a file downloads. Raising the number cuts more. A value that would leave almost no page is refused with an error instead of a blank sheet. This sets the crop box readers use to display the page. It does not promise that every hidden pixel outside that box has been destroyed. Do not use it to conceal a sentence. Look at the download at full size and confirm headings are still inside the frame. The original file is not overwritten. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        },
        {
          "heading": "One more check",
          "paragraphs": [
            "Confirm the heading on page 1 is still fully visible after the trim. If a letter is cut, lower the millimetres and run again from the original, not from the cropped download."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does this delete the hidden strip?",
          "a": "It sets the crop box. Some readers still keep the uncropped content in the file. It is a view crop, not a guaranteed wipe of the pixels outside the box."
        },
        {
          "q": "What does the test measure?",
          "a": "It records the crop width, trims 10 mm, and expects the new width to be more than 20 points smaller. Five pages remain."
        },
        {
          "q": "Can each edge be different?",
          "a": "No. One number is applied to every edge of every page."
        },
        {
          "q": "What if the margin is huge?",
          "a": "The tool refuses a crop that would leave less than about an inch of page. You get an error instead of a blank file."
        },
        {
          "q": "Is text still selectable?",
          "a": "Yes. Pages are not redrawn."
        },
        {
          "q": "Will this fix a scan with a black border?",
          "a": "It can hide a border if the border sits in the margin you trim. Look at the download."
        }
      ]
    },
    "bg": {
      "intro": [
        "Изрязването орязва еднакво поле, в милиметри, от всеки ръб на всяка страница. Сменя рамката за изрязване. Не снима страницата.",
        "Десет милиметра е началната стойност. Страницата ги превръща в точки (72 точки на инч) и смалява рамката. Браузърният тест сравнява ширината преди и след орязване от 10 мм и очаква ясно по-малка рамка."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Всяка страница се орязва с еднакво количество."
        },
        {
          "name": "Задай полето в милиметри",
          "text": "Страницата тръгва от 10 мм. Стойността се превръща в PDF точки."
        },
        {
          "name": "Изтегли",
          "text": "Рамката за изрязване е по-малка. Броят страници остава. Текстът остава избираем."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Поле, което би оставило тънка ивица, се отказва. Виждаш грешка, която казва проблема. Оригиналът не се презаписва.",
            "Понеже това е рамка за изглед, строго „изтрий пикселите отвън“ не е това, което всеки четец прави. Ако външното трябва да изчезне завинаги, това е друга и по-тежка операция и тази страница не я твърди."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Текстът остава избираем. Завъртането и различните размери се пазят, после полето се взима от рамката, която страницата вече е имала.",
            "Файлове с парола се отказват, докато не се отключат. Файлове, които не са PDF, се отказват по заглавката."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Ползвай това за ръб от скенер или твърде широко поле. Не го ползвай, за да скриеш абзац: абзацът може още да е във файла.",
            "Над около 200 MB има предупреждение. Презаписът е в раздела. Името на сваленото завършва с -cropped."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Гледай сваленото на 100 процента, не само като мъничко изображение. Орязване от 10 мм е скромно. Вдигай числото едва след като видиш, че текстът още е вътре в рамката. На телефона контролите са под файла, а основният бутон стои в лентата отдолу, след като избереш файл. Оригиналът в папката не се подменя. Докато това работи, от документа не се праща нищо към сървър."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Десет милиметра е началното орязване на всеки ръб. Браузърният тест проверява, че рамката наистина става по-тясна, не само че файл се сваля. По-голямо число реже повече. Стойност, която би оставила почти никаква страница, се отказва с грешка вместо празен лист. Това задава рамката, която четците ползват, за да покажат страницата. Не обещава, че всеки скрит пиксел извън рамката е унищожен. Не го ползвай, за да скриеш изречение. Гледай сваленото в пълен размер и се увери, че заглавията още са вътре. Оригиналният файл не се презаписва. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        },
        {
          "heading": "Още една проверка",
          "paragraphs": [
            "Провери, че заглавието на първа страница се вижда цяло след орязването. Ако буква е отрязана, намали милиметрите и пусни пак от оригинала, не от вече орязаното. Рамката е изглед. Не разчитай, че всеки четец е унищожил пикселите извън нея. Затова не крий текст с този инструмент. Десет милиметра е скромно начало. По-голямо число режи повече от всеки ръб наведнъж, на всяка страница еднакво. Ако страницата изглежда празна, числото е било твърде голямо. Върни се към оригинала. Провери още веднъж."
          ]
        }
      ],
      "faq": [
        {
          "q": "Това изтрива ли скритата ивица?",
          "a": "Задава рамката за изрязване. Някои четци пак пазят неизрязаното съдържание във файла. Това е изглед, не гарантирано заличаване на пикселите извън рамката."
        },
        {
          "q": "Какво мери тестът?",
          "a": "Записва ширината, орязва 10 мм и очаква новата ширина да е с повече от 20 точки по-малка. Остават пет страници."
        },
        {
          "q": "Всеки ръб различен ли може да е?",
          "a": "Не. Едно число важи за всеки ръб на всяка страница."
        },
        {
          "q": "Ако полето е огромно?",
          "a": "Инструментът отказва орязване, което би оставило по-малко от около инч страница. Получаваш грешка, не празен файл."
        },
        {
          "q": "Текстът остава ли избираем?",
          "a": "Да. Страниците не се прерисуват."
        },
        {
          "q": "Оправя ли скан с черен ръб?",
          "a": "Може да скрие ръб, ако той е в полето, което орязваш. Виж сваленото."
        }
      ]
    }
  },
  "flatten-pdf": {
    "en": {
      "intro": [
        "Flatten copies every page into a new PDF and deletes annotation dictionaries and the AcroForm entry. The aim is a file that no longer has clickable fields or comment pop-ups.",
        "Text that was already drawn in the page content stays selectable. A unit test builds a page with an annotation and checks that the annotation is gone after flatten. The browser test checks that the five-page fixture still opens with five pages."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "Pages are copied into a new file."
        },
        {
          "name": "Read the note",
          "text": "Annotations and form fields are dropped. Text that was already in the page stays selectable."
        },
        {
          "name": "Download",
          "text": "The page count matches. Interactive widgets are not copied."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "This is not redaction. If a word is in the content stream, it is still there after flatten. Do not use this page to hide a name or a number.",
            "Widgets that existed only as form fields, without being painted into the page, can vanish. That is the trade-off. Look at the download if the form had values you still need to see."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "The original file is not modified. The download name ends with -flattened.",
            "Password-protected files are refused. Non-PDFs are refused. There is no option panel because the operation is one action."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Above about 200 MB the rewrite needs memory in the tab. You are warned. The site does not receive the file.",
            "English and Bulgarian pages describe the same limit, and both are in the browser matrix at 1440 and 390."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "If you needed the form values, copy them out before you flatten. After the download, those widgets are not coming back from this file. On a phone the controls sit under the file and the main button stays in the bottom bar after you choose a file. The original in your folder is not replaced. Nothing from the document is sent to a server while this runs."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Flatten here means the annotation list and the form dictionary are dropped when pages are copied into a new PDF. Comments and clickable fields go away. Text that was already part of the page art stays and can still be selected. A value that lived only inside a form field, and was never painted onto the page, can disappear, so copy those values down first. This is not redaction and it will not erase a name that is real text. A unit test checks that an annotation dictionary is gone. The browser test checks that five pages still open. Keep the original until you have looked. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        },
        {
          "heading": "One more check",
          "paragraphs": [
            "Copy any form answers into your notes first. A value that existed only as a field can vanish when the form dictionary is dropped. The words painted on the page stay."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does this burn a form into the page art?",
          "a": "It drops the annotation list and the form dictionary. Appearance that lived only as a widget can disappear. Text already in the content stream stays."
        },
        {
          "q": "Is this redaction?",
          "a": "No. Hidden text is not scrubbed. Flatten here means “remove interactive objects”, not “erase secrets”."
        },
        {
          "q": "What does the test check?",
          "a": "The five-page fixture still has five pages and still opens. A unit test also checks that an annotation dictionary is gone."
        },
        {
          "q": "Will comments survive?",
          "a": "No. Comments stored as annotations are deleted."
        },
        {
          "q": "Can I undo it?",
          "a": "Only by keeping the original. The download is a new file."
        },
        {
          "q": "Is a password required?",
          "a": "If the PDF asks for one, unlock it first. This page does not guess it."
        }
      ]
    },
    "bg": {
      "intro": [
        "Изглаждането копира всяка страница в нов PDF и трие речниците с анотации и записа AcroForm. Целта е файл без кликаеми полета и без прозорци за коментар.",
        "Текстът, който вече е бил в съдържанието на страницата, остава избираем. Единичен тест прави страница с анотация и проверява, че анотацията я няма след изглаждане. Браузърният тест проверява, че файлът с пет страници пак се отваря с пет."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Страниците се копират в нов файл."
        },
        {
          "name": "Прочети бележката",
          "text": "Анотациите и полетата на формуляра отпадат. Текстът, който вече е бил в страницата, остава избираем."
        },
        {
          "name": "Изтегли",
          "text": "Броят страници съвпада. Интерактивните полета не се копират."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Това не е заличаване. Ако дума е в потока на страницата, тя е там и след изглаждане. Не ползвай тази страница, за да скриеш име или число.",
            "Полета, които са съществували само като формуляр, без да са нарисувани в страницата, могат да изчезнат. Това е цената. Виж сваленото, ако формулярът е имал стойности, които още трябва да виждаш."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Оригиналният файл не се променя. Името на сваленото завършва с -flattened.",
            "Файлове с парола се отказват. Файлове, които не са PDF, се отказват. Няма панел с опции, защото действието е едно."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Над около 200 MB презаписът иска памет в раздела. Има предупреждение. Сайтът не получава файла.",
            "Българската и английската страница описват същата граница и двете са в браузърната матрица при 1440 и 390."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Ако ти трябват стойностите от формуляра, препиши ги, преди да изгладиш. След свалянето тези полета не се връщат от този файл. На телефона контролите са под файла, а основният бутон стои в лентата отдолу, след като избереш файл. Оригиналът в папката не се подменя. Докато това работи, от документа не се праща нищо към сървър."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Изглаждане тук значи, че списъкът с анотации и речникът на формуляра отпадат, когато страниците се копират в нов PDF. Коментарите и кликаемите полета си отиват. Текстът, който вече е бил част от страницата, остава и пак се избира. Стойност, която е живяла само в поле на формуляр и никога не е била нарисувана, може да изчезне, затова препиши тези стойности преди това. Това не е заличаване и няма да изтрие име, което е истински текст. Единичен тест проверява, че речникът с анотация го няма. Браузърният тест проверява, че пет страници пак се отварят. Пази оригинала, докато не погледнеш. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        },
        {
          "heading": "Още една проверка",
          "paragraphs": [
            "Преди да изгладиш, препиши отговорите от формуляра в бележка. Стойност, която е съществувала само като поле, може да изчезне, когато речникът на формуляра отпадне. Думите, нарисувани на страницата, остават. Коментарите си отиват. Това не заличава таен текст. Пази оригинала, докато не сравниш една страница с полета и една без. Сваленото е нов файл с окончание flattened. Ако поле още се клика, пусни инструмента пак от оригинала. Не три файла, преди да сравниш. Провери още веднъж."
          ]
        }
      ],
      "faq": [
        {
          "q": "Това изпича ли формуляра в рисунката?",
          "a": "Маха списъка с анотации и речника на формуляра. Изглед, който е живял само като поле, може да изчезне. Текстът, който вече е в потока на страницата, остава."
        },
        {
          "q": "Това заличаване ли е?",
          "a": "Не. Скрит текст не се изстъргва. Тук изглаждане значи „махни интерактивните неща“, не „изтрий тайни“."
        },
        {
          "q": "Какво проверява тестът?",
          "a": "Пробният файл с пет страници пак има пет и пак се отваря. Единичен тест проверява и че речникът с анотация е изчезнал."
        },
        {
          "q": "Коментарите оцеляват ли?",
          "a": "Не. Коментари, пазени като анотации, се трият."
        },
        {
          "q": "Мога ли да върна?",
          "a": "Само ако пазиш оригинала. Сваленото е нов файл."
        },
        {
          "q": "Трябва ли парола?",
          "a": "Ако PDF я иска, първо отключи. Тази страница не я налучква."
        }
      ]
    }
  },
  "remove-metadata": {
    "en": {
      "intro": [
        "Remove metadata clears the info dictionary: title, author, subject, keywords, producer and creator. If an XMP metadata stream is attached, that stream is deleted too.",
        "Page content is left alone. A sentence on page 3 is still on page 3. This is not crop, not flatten, and not redaction."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "The page reads the document info, not the page pictures."
        },
        {
          "name": "Run it",
          "text": "Title, author, subject, keywords and producer are cleared. An XMP metadata stream is dropped when one is present."
        },
        {
          "name": "Download",
          "text": "Pages and text stay. The test file’s title SECRET-TITLE must be gone."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test uses meta-title.pdf, whose title is SECRET-TITLE. After download, a PDF reader must report an empty title and still see 5 pages. That check runs in English and Bulgarian at both viewport sizes.",
            "A unit test does the same clear and also expects the author field to be empty."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Do not describe this as deleting every trace. Fonts, images and structure can still suggest how the file was made. The page does not claim a forensic clean.",
            "Password-protected files are refused. The original on disk is not overwritten. The download name ends with -metadata."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "There is no options panel. One button clears the fields listed above.",
            "Above about 200 MB you are warned because the file is rewritten in memory. The site never receives the document."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "After you download, open the file’s properties in a reader and look at title and author. Those boxes should be empty. The words on the pages should not be. On a phone the controls sit under the file and the main button stays in the bottom bar after you choose a file. The original in your folder is not replaced. Nothing from the document is sent to a server while this runs."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "The test file is titled SECRET-TITLE on purpose. After the tool, a reader must show an empty title while the five pages of text remain. Author, subject, keywords, producer and creator are cleared too, and an XMP stream is dropped when the file had one. Words printed on the pages are not metadata and are not removed. A comment stuck to a page is an annotation, not this tool’s job. Do not call the result a forensic wipe: fonts and images can still hint at how the file was made. Open properties after you download and look at the title box yourself. The original on disk keeps the old title until you delete that file. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        },
        {
          "heading": "One more check",
          "paragraphs": [
            "Open the file properties after download. Title and author should be blank. A sentence on the page should still be there. This is not a wipe of every trace inside the PDF structure."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does this remove text inside the pages?",
          "a": "No. Only the document info fields. A name written on page 1 is still on page 1."
        },
        {
          "q": "What does the test use?",
          "a": "A copy of the five-page fixture whose title was set to SECRET-TITLE. After the tool, getTitle() is empty and the page count is still 5."
        },
        {
          "q": "Are hidden comments removed?",
          "a": "Not by this tool. Use Flatten if you want annotations dropped. Metadata and annotations are different."
        },
        {
          "q": "Is the producer string gone?",
          "a": "The tool clears producer and creator as well as title, author, subject and keywords."
        },
        {
          "q": "Can a reader still infer the app?",
          "a": "Some PDF features leave traces this clear does not touch. Do not treat the result as a forensic wipe."
        },
        {
          "q": "Is the file uploaded to be cleaned?",
          "a": "No. The rewrite is in the browser."
        }
      ]
    },
    "bg": {
      "intro": [
        "Премахването на метаданни чисти инфо речника: заглавие, автор, тема, ключови думи, програма и създател. Ако има прикачен XMP поток, и той се трие.",
        "Съдържанието на страниците не се пипа. Изречение на страница 3 си остава на страница 3. Това не е изрязване, не е изглаждане и не е заличаване."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Страницата чете инфото на документа, не картинките на страниците."
        },
        {
          "name": "Пусни го",
          "text": "Заглавие, автор, тема, ключови думи и програма се изчистват. XMP поток се маха, когато го има."
        },
        {
          "name": "Изтегли",
          "text": "Страниците и текстът остават. Заглавието SECRET-TITLE на пробния файл трябва да го няма."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест ползва meta-title.pdf, чието заглавие е SECRET-TITLE. След сваляне PDF четец трябва да даде празно заглавие и пак да види 5 страници. Проверката минава на английски и български при двата размера на прозореца.",
            "Единичен тест прави същото чистене и очаква и полето за автор да е празно."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Не описвай това като изтриване на всяка следа. Шрифтове, картинки и структура пак могат да подскажат как е направен файлът. Страницата не твърди съдебно изчистване.",
            "Файлове с парола се отказват. Оригиналът на диска не се презаписва. Името на сваленото завършва с -metadata."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Няма панел с опции. Един бутон чисти полетата, изброени горе.",
            "Над около 200 MB има предупреждение, защото файлът се презаписва в паметта. Сайтът никога не получава документа."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "След като свалиш, отвори свойствата на файла в четец и виж заглавие и автор. Тези полета трябва да са празни. Думите по страниците не трябва да са празни. На телефона контролите са под файла, а основният бутон стои в лентата отдолу, след като избереш файл. Оригиналът в папката не се подменя. Докато това работи, от документа не се праща нищо към сървър."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Пробният файл нарочно е със заглавие SECRET-TITLE. След инструмента четец трябва да покаже празно заглавие, а петте страници текст да останат. Автор, тема, ключови думи, програма и създател също се чистят, а XMP поток се маха, ако файлът е имал такъв. Думите, отпечатани на страниците, не са метаданни и не се махат. Коментар, залепен за страница, е анотация, не работа на този инструмент. Не наричай резултата съдебно изтриване: шрифтове и картинки пак могат да подскажат как е направен файлът. След сваляне отвори свойствата и сам виж полето за заглавие. Оригиналът на диска пази старото заглавие, докато не изтриеш този файл. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        },
        {
          "heading": "Още една проверка",
          "paragraphs": [
            "След сваляне отвори свойствата. Заглавието и авторът трябва да са празни. Изречение на страницата трябва още да е там. Това не е изтриване на всяка следа в структурата на PDF. Шрифтовете и картинките остават. Коментар на страница се маха с изглаждане, не с този бутон. Пробният файл с TITLE се ползва именно за да се види, че заглавието пада, а страниците остават пет. Ако заглавието още се вижда, пусни инструмента пак от оригинала."
          ]
        }
      ],
      "faq": [
        {
          "q": "Това маха ли текста вътре в страниците?",
          "a": "Не. Само инфо полетата на документа. Име, написано на страница 1, си остава на страница 1."
        },
        {
          "q": "Какво ползва тестът?",
          "a": "Копие на файла с пет страници, чието заглавие е SECRET-TITLE. След инструмента getTitle() е празно, а броят страници пак е 5."
        },
        {
          "q": "Скритите коментари махат ли се?",
          "a": "Не с този инструмент. Ползвай изглаждане, ако искаш анотациите да отпаднат. Метаданните и анотациите са различни."
        },
        {
          "q": "Низът за програмата изчезва ли?",
          "a": "Инструментът чисти и програмата, и създателя, заедно със заглавие, автор, тема и ключови думи."
        },
        {
          "q": "Четец пак ли може да познае програмата?",
          "a": "Някои PDF неща оставят следи, които това чистене не пипа. Не дръж резултата за съдебно изтриване."
        },
        {
          "q": "Файлът качва ли се, за да се изчисти?",
          "a": "Не. Презаписът е в браузъра."
        }
      ]
    }
  },
  "grayscale-pdf": {
    "en": {
      "intro": [
        "Grayscale PDF redraws every page as a gray JPEG at 72 DPI and builds a new PDF around those pictures. Colour is gone. Selectable text is gone. The page says both of those things before you press the button.",
        "72 DPI is a deliberate limit so a phone does not try to allocate a print-sized gray bitmap for every page. It is not a hidden “high quality” mode. Thin type can look soft. If you needed the words, use PDF to text on the original first."
      ],
      "steps": [
        {
          "name": "Select one PDF",
          "text": "Every page will be redrawn."
        },
        {
          "name": "Read the warning",
          "text": "Pages become gray pictures at 72 DPI. Text will not be selectable afterwards."
        },
        {
          "name": "Download",
          "text": "The new PDF has the same page count. It is smaller in colour, not a promise of a smaller file."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test runs the five-page fixture through the tool and expects a PDF that still opens with five pages. It does not expect the word Hello to remain selectable, because that would mean the warning was false.",
            "Page size in points is copied from the source, so an A4 page stays A4 in size even though the picture inside is 72 DPI."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "A password-protected file is refused until you unlock it. A non-PDF is refused. The original colour file stays on disk under its old name.",
            "This can make some colour scans easier to read and some harder. Look at page 1 of the download before you delete the original."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Memory use is the whole document as images. Above about 200 MB you are warned. Extract a range first if the file is long.",
            "English and Bulgarian pages carry the same warning, and both are in the 1440 and 390 browser matrix."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "Keep the colour original until you have opened the gray file. There is no control that brings the text layer back. If the gray page looks too soft, this tool is the wrong one and you should stop here. On a phone the controls sit under the file and the main button stays in the bottom bar after you choose a file. The original in your folder is not replaced. Nothing from the document is sent to a server while this runs."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Every page is redrawn as a gray picture at 72 DPI. That number is a limit chosen so a phone tab can finish, not a print specification. Text that you could select before becomes pixels, and the page says so before you run the tool. The browser test only checks that five pages still open, because expecting the words to stay selectable would contradict the warning. Colour does not come back from this file. Keep the original until you have looked at page 1 of the download. Thin lines can look soft. If the gray page is too soft for your purpose, stop and use the colour file. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why 72 DPI?",
          "a": "It keeps the redraw small enough for a phone tab. It is a preview gray, not a print master. Fine lines can look soft."
        },
        {
          "q": "Can I still copy a sentence?",
          "a": "No. The page says so before you run it. The words are now pixels."
        },
        {
          "q": "What does the test check?",
          "a": "The five-page fixture still opens and still has five pages after the gray redraw, in English and Bulgarian, at both sizes."
        },
        {
          "q": "Is this the same as Compress Strong?",
          "a": "They are related. Strong compression also redraws pages. This tool’s only job is gray, at 72 DPI, with that limit stated on the page."
        },
        {
          "q": "Will colours come back?",
          "a": "Not from this file. Keep the original if you still need colour."
        },
        {
          "q": "Does a scan already in gray change?",
          "a": "It is redrawn anyway. You still lose selectable text if the scan had a hidden text layer."
        }
      ]
    },
    "bg": {
      "intro": [
        "Сивият PDF прерисува всяка страница като сив JPEG на 72 DPI и сглобява нов PDF около тези картинки. Цветът го няма. Избираемият текст го няма. Страницата казва и двете, преди да натиснеш бутона.",
        "72 DPI е нарочна граница, за да не се опитва телефон да задели сива картинка с печатен размер за всяка страница. Не е скрит режим „високо качество“. Тънък шрифт може да изглежда мек. Ако ти трябват думите, първо ползвай PDF в текст върху оригинала."
      ],
      "steps": [
        {
          "name": "Избери един PDF",
          "text": "Всяка страница ще се прерисува."
        },
        {
          "name": "Прочети предупреждението",
          "text": "Страниците стават сиви картинки на 72 DPI. Текстът после няма да се избира."
        },
        {
          "name": "Изтегли",
          "text": "Новият PDF има същия брой страници. Цветът е по-малко, не обещание за по-малък файл."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест пуска файла с пет страници през инструмента и очаква PDF, който пак се отваря с пет страници. Не очаква думата Hello да остане избираема, защото това би направило предупреждението лъжа.",
            "Размерът в точки се копира от източника, затова страница A4 си остава A4 по размер, макар картинката вътре да е на 72 DPI."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Файл с парола се отказва, докато не го отключиш. Файл, който не е PDF, се отказва. Цветният оригинал остава на диска под старото си име.",
            "Някои цветни сканове стават по-четими, други по-трудни. Виж страница 1 на сваленото, преди да изтриеш оригинала."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "Паметта е целият документ като картинки. Над около 200 MB има предупреждение. Ако файлът е дълъг, първо извлечи диапазон.",
            "Българската и английската страница носят същото предупреждение и двете са в матрицата при 1440 и 390."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Пази цветния оригинал, докато не отвориш сивия файл. Няма контрол, който връща текстовия слой. Ако сивата страница изглежда твърде мека, този инструмент не е правилният и спри дотук. На телефона контролите са под файла, а основният бутон стои в лентата отдолу, след като избереш файл. Оригиналът в папката не се подменя. Докато това работи, от документа не се праща нищо към сървър."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Всяка страница се прерисува като сива картина на 72 DPI. Това число е граница, избрана за да може раздел на телефон да свърши, не спецификация за печат. Текстът, който преди си избирал, става пиксели и страницата го казва, преди да пуснеш инструмента. Браузърният тест проверява само, че пет страници пак се отварят, защото да се очаква думите да останат избираеми би противоречало на предупреждението. Цветът не се връща от този файл. Пази оригинала, докато не видиш страница 1 на сваленото. Тънки линии могат да изглеждат меки. Ако сивата страница е твърде мека за целта ти, спри и ползвай цветния файл. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        },
        {
          "heading": "Още една проверка",
          "paragraphs": [
            "Сивото е картина на 72 DPI, не печатна матрица. Ако буквите са твърде меки, спри и ползвай цветния оригинал. Текстът не се връща от този файл. Тестът проверява само, че петте страници пак се отварят, защото думите вече не са текст. Пази оригинала в папката."
          ]
        }
      ],
      "faq": [
        {
          "q": "Защо 72 DPI?",
          "a": "Така прерисуването остава поносимо за раздел на телефон. Това е сив преглед, не матрица за печат. Тънки линии могат да изглеждат меки."
        },
        {
          "q": "Мога ли пак да копирам изречение?",
          "a": "Не. Страницата го казва, преди да пуснеш. Думите вече са пиксели."
        },
        {
          "q": "Какво проверява тестът?",
          "a": "Файлът с пет страници пак се отваря и пак има пет страници след сивото прерисуване, на английски и български, при двата размера."
        },
        {
          "q": "Това същото ли е като силната компресия?",
          "a": "Родни са. Силната компресия също прерисува страници. Тук единствената работа е сивото, на 72 DPI, и границата е написана на страницата."
        },
        {
          "q": "Цветовете връщат ли се?",
          "a": "Не от този файл. Пази оригинала, ако още ти трябва цвят."
        },
        {
          "q": "Скан, който вече е сив, променя ли се?",
          "a": "Пак се прерисува. Пак губиш избираем текст, ако сканът е имал скрит текстов слой."
        }
      ]
    }
  },
  "word-to-pdf": {
    "en": {
      "intro": [
        "This free Word to PDF converter turns a .docx into a PDF in your browser. Convert Word to PDF online free with no sign up, no email, no account and no watermark. The document is never uploaded. You choose the file, the page draws it, and you download the PDF.",
        "DOCX to PDF keeps selectable text, pictures and table cells on A4 pages. Older .doc files need to be saved as .docx first. The layout is a readable PDF, not a pixel-perfect print of a designed brochure. If a recipient asked for the original Word layout, export from Word or LibreOffice instead.",
        "Use this converter when you need a PDF you can send, print or archive, and a simpler A4 layout is enough. Keep the original .docx until you have opened the PDF and checked the first page, a middle page and the last page."
      ],
      "steps": [
        {
          "name": "Select a DOCX",
          "text": "Choose a real .docx file. A PDF renamed to .docx is refused. Older .doc files are not opened here; save them as .docx in Word or LibreOffice first, then convert that file."
        },
        {
          "name": "Create the PDF",
          "text": "The page reads the document text, pictures and table cells, then draws them onto A4 pages in this tab. Headings are drawn a little larger than body text. Nothing is posted to a conversion server."
        },
        {
          "name": "Download",
          "text": "Save the PDF and open it. The words from the document should be selectable. Check the first and last page before you send it. The original .docx on your device is not replaced."
        }
      ],
      "sections": [
        {
          "heading": "What it does",
          "paragraphs": [
            "The tool converts the .docx to HTML in the browser, then writes a new PDF. Headings are drawn a little larger than body text. Paragraphs wrap to the page width. Pictures are placed under the text they followed, scaled to fit the page. Table rows become lines of cell text separated by a bar.",
            "The PDF is a new file. The original .docx stays on your device. Fonts from the Word file are not embedded as those same font files. Liberation Sans is used so Latin and Cyrillic letters remain letters you can select and search.",
            "DOC and DOCX are different inputs. DOCX to PDF is supported directly. A legacy .doc file is not opened. Save it as .docx first. A PDF renamed to .docx is refused, because the converter checks the real file type.",
            "What is usually kept: body text, headings, embedded pictures that the .docx actually stores, and the words inside table cells. What is not reproduced as in Word: exact fonts, floating text boxes, tracked changes, comments, precise header and footer positions, and the original page breaks of a designed layout."
          ]
        },
        {
          "heading": "Privacy and local processing",
          "paragraphs": [
            "Reading and writing happen in this tab. The document is not uploaded. You can confirm that with a test file: open the Network tab, run the tool, and look for a request whose size matches the .docx. You should see this site’s scripts and the font file, not your document leaving the machine.",
            "Close the tab when you finish. The in-memory result is gone. The download is the copy you keep. Do not email a confidential .docx to support; describe the problem instead.",
            "There is no sign-up wall and no email gate. Convert Word to PDF online free, then download the PDF on the same page. The host that serves the website may keep ordinary connection logs. That is separate from the document bytes. The converter does not write the file name or the document text into those logs."
          ]
        },
        {
          "heading": "Supported formats and limits",
          "paragraphs": [
            "The input is .docx. A PDF renamed to .docx is refused. A scan pasted into Word as a picture stays a picture; it does not become searchable text. Complex Word features such as floating text boxes, tracked changes, comments, and exact header positions are not reproduced as they appear in Word.",
            "Above about 200 MB the page warns you. A very long document can exhaust the memory of the tab. If that happens, split the Word file, convert each part, then join the PDFs with Merge PDF. Keep the original .docx until you have checked the result.",
            "If the .docx contains only pictures of pages, those pictures can be copied, but they do not become searchable text. If a picture is missing from the PDF, convert again and check that the .docx actually stored that picture, not a linked image that Word kept elsewhere.",
            "This converter does not create a qualified electronic signature and does not promise PDF/A. After you have a PDF, Sign PDF can place a visual name, and Remove metadata can clear an author field before you share the file."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "On a phone, choose the .docx from Files or Drive, wait for the PDF, and download it before you switch apps. A long document is slower on a small device. If the tab reloads, start again with a shorter file. The button stays in the bottom bar so you can reach it without scrolling past the article.",
            "The same Word to PDF converter runs in a modern browser on Mac, Windows, phone and tablet. There is no Mac installer and no account. On a Mac you can also export from Word or Pages when the original layout must stay exact. Use this page when you want a free online conversion without installing anything.",
            "After download, open the PDF in a reader and search for a word from the last paragraph. If the word is found, the text layer is present. If the tab was closed before download, the in-memory result is gone and you need to convert again."
          ]
        },
        {
          "heading": "When another path is better",
          "paragraphs": [
            "If the PDF must match Word page for page, export from Word or LibreOffice on your computer. The guide on turning Word into PDF explains both paths. After you have a PDF, Compress PDF can make a smaller copy, Merge PDF can join it with another file, and Remove metadata can clear an author field before you share it.",
            "The other direction, PDF to Word, is a different job. It rebuilds a .docx from text a PDF already contains. A scan still needs OCR, which this site does not offer.",
            "Choose the browser converter when you want a free, no-sign-up conversion and a readable PDF is enough: a letter, a CV, a draft, a handout. Choose Word or LibreOffice when the file is a designed brochure, a form with exact spacing, or a submission that must match the original pages.",
            "Practical tips: save .doc as .docx first; keep pictures embedded rather than linked; check table rows, because cells become lines separated by a bar; add page numbers after conversion if the recipient asked for them; keep the .docx until the recipient confirms the PDF opened cleanly."
          ]
        }
      ],
      "faq": [
        {
          "q": "Does a scanned page in Word become searchable?",
          "a": "Only text that is already text is copied. A picture of a page stays a picture. This Word to PDF converter does not OCR scans. If the .docx holds a photograph of a page, the PDF will show that photograph, and you will not be able to search the words inside it."
        },
        {
          "q": "Is this a free Word to PDF converter with no sign up?",
          "a": "Yes. Convert Word to PDF online free with no sign up, no account and no email. There is no trial and no watermark. The .docx is not uploaded. You choose the file, run the converter, and download the PDF on this page."
        },
        {
          "q": "Will the PDF look exactly like Word?",
          "a": "No. DOCX to PDF keeps text, pictures and table cells in a simpler A4 layout. Fonts from the Word file are not embedded as those same font files; Liberation Sans is used so letters stay selectable. Export from Word or LibreOffice when exact layout, headers, fonts and page breaks must match."
        },
        {
          "q": "Does Cyrillic stay readable on Mac or phone?",
          "a": "Yes. Body text is drawn with Liberation Sans, so Bulgarian letters stay letters in a modern browser on Mac, Windows, phone and tablet. Open the PDF and search for a Bulgarian word to confirm the text layer is present."
        },
        {
          "q": "Can I convert DOC as well as DOCX to PDF?",
          "a": "DOCX to PDF works here. Older .doc files are not opened. Save the file as .docx in Word or LibreOffice first, then convert Word to PDF. A PDF renamed to .docx is refused."
        },
        {
          "q": "What if the tab runs out of memory?",
          "a": "Start over with a shorter document, or convert parts and merge the PDFs afterwards. The page warns above about 200 MB. There is no trial limit and no watermark. Close the tab when you finish; the download is the copy you keep."
        }
      ]
    },
    "bg": {
      "intro": [
        "Този безплатен конвертор Word в PDF превръща .docx в PDF в браузъра. Конвертирането от Word в PDF онлайн е безплатно, без регистрация, без имейл, без профил и без воден знак. Документът не се качва. Избираш файла, страницата го рисува и сваляш PDF.",
        "DOCX в PDF пази избираем текст, картинки и клетки от таблици върху страници A4. Стари .doc файлове първо се записват като .docx. Подредбата е четим PDF, не точен печат на проектирана брошура. Ако получателят е поискал оригиналната подредба от Word, експортирай от Word или LibreOffice.",
        "Ползвай този конвертор, когато ти трябва PDF за пращане, печат или архив и по-проста подредба A4 е достатъчна. Пази оригиналния .docx, докато отвориш PDF и провериш първата, средна и последна страница."
      ],
      "steps": [
        {
          "name": "Избери DOCX",
          "text": "Избери истински файл .docx. PDF, преименуван на .docx, се отказва. Стари .doc файлове не се отварят тук; първо ги запиши като .docx в Word или LibreOffice, после превърни този файл."
        },
        {
          "name": "Създай PDF",
          "text": "Страницата чете текста, картинките и клетките на таблиците, после ги рисува върху страници A4 в този раздел. Заглавията се рисуват малко по-едри от основния текст. Нищо не се праща към сървър за конвертиране."
        },
        {
          "name": "Изтегли",
          "text": "Запази PDF и го отвори. Думите от документа трябва да се избират. Провери първата и последната страница, преди да го пратиш. Оригиналният .docx на устройството не се подменя."
        }
      ],
      "sections": [
        {
          "heading": "Какво прави",
          "paragraphs": [
            "Инструментът превръща .docx в HTML в браузъра, после записва нов PDF. Заглавията се рисуват малко по-едри от основния текст. Абзаците се пренасят по ширината на страницата. Картинките се слагат под текста, след който са били, смалени да се поберат. Редовете на таблица стават редове от текст на клетки, разделени с черта.",
            "PDF е нов файл. Оригиналният .docx остава на устройството. Шрифтовете от Word не се вграждат като същите файлове. Ползва се Liberation Sans, за да останат латинските и кирилските букви букви, които можеш да избираш и търсиш.",
            "DOC и DOCX са различен вход. DOCX в PDF се поддържа директно. Стар .doc файл не се отваря. Първо го запиши като .docx. PDF, преименуван на .docx, се отказва, защото конверторът проверява истинския тип на файла.",
            "Обикновено остават: основният текст, заглавията, вградените картинки, които .docx наистина пази, и думите в клетките на таблиците. Не се възпроизвежда както в Word: точните шрифтове, плаващите кутии, проследените промени, коментарите, точните места на колонтитули и оригиналните прекъсвания на страници в проектирана подредба."
          ]
        },
        {
          "heading": "Поверителност и обработка на устройството",
          "paragraphs": [
            "Четенето и записът стават в този раздел. Документът не се качва. Можеш да потвърдиш това с пробен файл: отвори раздела Network, пусни инструмента и търси заявка с размера на .docx. Трябва да видиш скриптовете на сайта и файла с шрифта, не документа да напуска машината.",
            "Затвори раздела, когато приключиш. Резултатът в паметта изчезва. Сваленият файл е копието, което пазиш. Не пращай поверителен .docx на поддръжката; опиши проблема.",
            "Няма стена за регистрация и няма врата с имейл. Конвертирай Word в PDF онлайн безплатно и свали PDF на същата страница. Хостът на сайта може да пази обичайни логове за връзката. Това е отделно от байтовете на документа. Конверторът не записва името на файла и текста на документа в тези логове."
          ]
        },
        {
          "heading": "Поддържани формати и граници",
          "paragraphs": [
            "Входът е .docx. PDF, преименуван на .docx, се отказва. Скан, поставен в Word като картинка, остава картинка; не става търсим текст. Сложни възможности на Word като плаващи кутии, проследени промени, коментари и точни позиции на колонтитули не се възпроизвеждат както в Word.",
            "Над около 200 MB страницата предупреждава. Много дълъг документ може да изчерпи паметта на раздела. Ако това стане, раздели Word файла, превърни всяка част, после съедини PDF файловете с Обединяване. Пази оригиналния .docx, докато провериш резултата.",
            "Ако .docx съдържа само снимки на страници, тези снимки могат да се копират, но не стават търсим текст. Ако картинка липсва в PDF, превърни отново и провери, че .docx наистина е пазил тази картинка, а не свързано изображение, което Word е държал другаде.",
            "Този конвертор не прави квалифициран електронен подпис и не обещава PDF/A. След като имаш PDF, Подписване може да сложи визуално име, а Премахване на метаданни може да изчисти полето за автор, преди да споделиш файла."
          ]
        },
        {
          "heading": "На телефон",
          "paragraphs": [
            "На телефон избери .docx от Файлове или Drive, изчакай PDF и го свали, преди да смениш приложението. Дълъг документ е по-бавен на малко устройство. Ако разделът се презареди, започни отново с по-къс файл. Бутонът остава в долната лента, за да го стигнеш без да превърташ цялата статия.",
            "Същият конвертор Word в PDF работи в съвременен браузър на Mac, Windows, телефон и таблет. Няма инсталатор за Mac и няма профил. На Mac можеш и да експортираш от Word или Pages, когато оригиналната подредба трябва да остане точна. Ползвай тази страница, когато искаш безплатно онлайн преобразуване без инсталация.",
            "След свалянето отвори PDF в четец и потърси дума от последния абзац. Ако думата се намира, текстовият слой е налице. Ако разделът е бил затворен преди свалянето, резултатът в паметта е изчезнал и трябва да превърнеш отново."
          ]
        },
        {
          "heading": "Кога друг път е по-добър",
          "paragraphs": [
            "Ако PDF трябва да съвпада със Word страница по страница, експортирай от Word или LibreOffice на компютъра. Ръководството за Word към PDF описва и двата пътя. След като имаш PDF, Компресиране може да направи по-малко копие, Обединяване може да го съедини с друг файл, а Премахване на метаданни може да изчисти полето за автор, преди да го споделиш. Пази .docx, докато получателят потвърди, че PDF се отваря чисто.",
            "Обратната посока, PDF в Word, е друга задача. Тя сглобява .docx от текст, който PDF вече съдържа. Сканът пак иска OCR, а този сайт не го предлага.",
            "Избери конвертора в браузъра, когато искаш безплатно преобразуване без регистрация и четим PDF е достатъчен: писмо, автобиография, чернова, материал за раздаване. Избери Word или LibreOffice, когато файлът е проектирана брошура, формуляр с точни разстояния или подаване, което трябва да съвпада с оригиналните страници.",
            "Практични съвети: първо запиши .doc като .docx; дръж картинките вградени, не свързани; провери редовете на таблиците, защото клетките стават редове с черта; сложи номера на страници след преобразуването, ако получателят ги е поискал; пази .docx, докато получателят потвърди, че PDF се отваря чисто."
          ]
        }
      ],
      "faq": [
        {
          "q": "Сканирана страница в Word става ли за търсене?",
          "a": "Копира се само текстът, който вече е текст. Снимка на страница остава снимка. Конверторът Word в PDF не пуска OCR. Ако .docx държи снимка на страница, PDF ще покаже тази снимка и няма да можеш да търсиш думите вътре."
        },
        {
          "q": "Това безплатен конвертор Word в PDF без регистрация ли е?",
          "a": "Да. Конвертирането от Word в PDF онлайн е безплатно, без регистрация, без профил и без имейл. Няма пробен период и няма воден знак. .docx не се качва. Избираш файла, пускаш конвертора и сваляш PDF на тази страница."
        },
        {
          "q": "PDF ще изглежда ли точно като Word?",
          "a": "Не. DOCX в PDF пази текста, картинките и клетките в по-проста подредба A4. Шрифтовете от Word не се вграждат като същите файлове; ползва се Liberation Sans, за да останат буквите избираеми. Експортирай от Word или LibreOffice, когато точната подредба, колонтитулите, шрифтовете и прекъсванията на страници трябва да съвпадат."
        },
        {
          "q": "Кирилицата остава ли четима на Mac или телефон?",
          "a": "Да. Текстът се рисува с Liberation Sans, така че българските букви остават букви в съвременен браузър на Mac, Windows, телефон и таблет. Отвори PDF и потърси българска дума, за да потвърдиш, че текстовият слой е налице."
        },
        {
          "q": "Мога ли да превърна DOC, както и DOCX в PDF?",
          "a": "DOCX в PDF работи тук. Стари .doc файлове не се отварят. Първо запиши файла като .docx в Word или LibreOffice, после конвертирай Word в PDF. PDF, преименуван на .docx, се отказва."
        },
        {
          "q": "Какво ако свърши паметта на раздела?",
          "a": "Започни отново с по-къс документ или превърни части и после обедини PDF файловете. Страницата предупреждава над около 200 MB. Затвори раздела, когато приключиш; сваленият файл е копието, което пазиш."
        },
        {
          "q": "Трябва ли профил, за да сваля PDF?",
          "a": "Не. Избираш .docx, пускаш конвертора Word в PDF и сваляш PDF без профил, без имейл и без качване. Няма пробен часовник. Документът остава на устройството."
        },
        {
          "q": "Какво става с таблиците?",
          "a": "Клетките се записват като редове текст, разделени с черта. Думите в клетките остават, но мрежата на таблицата не се рисува като в Word. За точна мрежа експортирай от Word или LibreOffice."
        }
      ]
    }
  },
  "ocr-pdf": {
    "en": {
      "intro": [
        "OCR recognizes text in a scanned PDF or a photo. The page is drawn in your browser, then Tesseract reads Bulgarian, English, or both. The recognized text appears in the preview so you can copy it, download a .txt file, or download a simple .docx. Files are never uploaded.",
        "Use OCR when a PDF is a photograph of paper and you cannot select the words. PDF to Word and PDF to text only read a text layer that is already in the file. OCR is the step that looks at the pixels. It is free, with no sign up and no email.",
        "Accuracy depends on the scan. Straight, high-contrast pages at about 300 DPI work better than a blurry phone photo taken at an angle. Always read the result before you send it. OCR can miss a digit, split a word, or confuse similar letters."
      ],
      "steps": [
        { "name": "Select a scan or photo", "text": "Choose a scanned PDF, or one or more JPG or PNG images. A PDF with many pages is read page by page. Unlock a password-protected PDF first if the viewer asks for a password." },
        { "name": "Choose the language", "text": "Bulgarian + English is the default. Choose Bulgarian or English alone if the page is in only one language. The engine and language data load only after you start recognition." },
        { "name": "Recognize, check, download", "text": "Watch the per-page progress. You can cancel. When the text appears, copy it or download .txt. A .docx download is also offered. Read names, dates and figures against the scan." }
      ],
      "sections": [
        {
          "heading": "How it works",
          "paragraphs": [
            "For a PDF, each page is rendered with the same local PDF reader the other tools use, at up to 300 DPI, clamped if the canvas would be too large for the browser. For a JPG or PNG, the image is drawn onto a canvas. Tesseract.js then recognizes the pixels. Nothing is sent to PDFDaVinci.",
            "The worker, WebAssembly core and Bulgarian and English language data are served from this site. They load only when you start OCR, not when you open the home page. After recognition, the text is shown in the result preview.",
            "Page markers such as “--- Page 1 ---” are added so a multi-page scan stays readable. The .docx download writes those same lines as paragraphs. It is a simple Word file of the recognized text, not a reconstruction of the original layout."
          ]
        },
        {
          "heading": "Scan quality and DPI",
          "paragraphs": [
            "OCR likes dark text on a light, even background. Shadows, stamps over letters, and heavy JPEG compression reduce accuracy. If you can rescan, use 300 DPI, keep the page flat, and avoid a flash glare across the text.",
            "A 72 DPI screenshot of a page is often too small for reliable letters. This tool renders PDF pages at up to 300 DPI for that reason. A phone photo can still work if the text is large, sharp and horizontal.",
            "If a page is rotated, rotate the PDF first, then run OCR. Sideways text is a common reason for empty or nonsense output. Crop large empty margins if the photo includes the desk around the page."
          ]
        },
        {
          "heading": "Languages and limits",
          "paragraphs": [
            "Supported languages are Bulgarian and English. The default reads both, which helps mixed pages such as a Bulgarian letter with English product names. If the page is only one language, selecting that language can reduce stray characters.",
            "Handwriting, decorative fonts, and very small print are often wrong. Tables may come out as lines of words without the original grid. OCR does not keep fonts, columns or images in the text file.",
            "A long scan takes time and memory because each page is drawn and then recognized in the tab. The page warns above about 200 MB. Cancel if you chose the wrong file. Close the tab when you finish."
          ]
        },
        {
          "heading": "Privacy",
          "paragraphs": [
            "The scan stays in your browser. You can confirm that in the Network tab: you should see this site’s scripts, the Tesseract worker, the WebAssembly core and the language data, not your PDF or photo leaving the machine.",
            "Do not email a confidential scan to support. Describe the problem instead. After you download the .txt or .docx, that file is the copy you keep. Closing the tab drops the in-memory result."
          ]
        },
        {
          "heading": "After OCR",
          "paragraphs": [
            "If you need an editable Word file from a PDF that already has text, use PDF to Word instead. OCR is for pages that are pictures. After you have text, you can paste it into a document or download the simple .docx from this page.",
            "Keep the original scan. OCR is a reading of the pixels, not a certified copy. Check every figure, date and name before you send the text onward."
          ]
        }
      ],
      "faq": [
        { "q": "Does OCR upload my scan?", "a": "No. Pages are rendered and recognized in your browser. The Tesseract engine and language data load from this site after you start. Your PDF or photo is not sent to PDFDaVinci." },
        { "q": "Which languages can it read?", "a": "Bulgarian, English, or Bulgarian + English together. The default is Bulgarian + English." },
        { "q": "Will a scan become a perfect Word document?", "a": "No. OCR returns text. Layout, fonts, tables and images are not rebuilt. You can download a simple .docx of the recognized lines, then edit it." },
        { "q": "What DPI should I use?", "a": "PDF pages are rendered at up to 300 DPI. For a new scan, 300 DPI with even lighting is a good start. A tiny or blurry photo will give weaker text." },
        { "q": "Can I cancel recognition?", "a": "Yes. Use Cancel OCR while it runs. Finished pages are discarded if you cancel before the result appears." },
        { "q": "Does it work on a phone or Mac?", "a": "Yes, in a modern browser. A long scan is slower on a phone. Download the result before you switch apps." }
      ]
    },
    "bg": {
      "intro": [
        "OCR разпознава текст в сканиран PDF или снимка. Страницата се рисува в браузъра, после Tesseract чете български, английски или и двата езика. Разпознатият текст се показва в прегледа, за да го копираш, да свалиш .txt или прост .docx. Файловете не се качват.",
        "Ползвай OCR, когато PDF е снимка на хартия и не можеш да маркираш думите. PDF в Word и PDF в текст четат само текстов слой, който вече е във файла. OCR е стъпката, която гледа пикселите. Безплатно е, без регистрация и без имейл.",
        "Точността зависи от скана. Права страница с добър контраст около 300 DPI работи по-добре от размазана снимка под ъгъл. Винаги прочети резултата, преди да го пратиш. OCR може да пропусне цифра, да разцепи дума или да обърка подобни букви."
      ],
      "steps": [
        { "name": "Избери скан или снимка", "text": "Избери сканиран PDF или една и повече снимки JPG или PNG. PDF с много страници се чете страница по страница. Ако четецът поиска парола, първо отключи файла." },
        { "name": "Избери езика", "text": "По подразбиране е български + английски. Избери само български или само английски, ако страницата е на един език. Двигателят и езиковите данни се зареждат едва след като пуснеш разпознаването." },
        { "name": "Разпознай, провери, изтегли", "text": "Гледай напредъка по страници. Можеш да спреш. Когато текстът се появи, копирай го или свали .txt. Има и сваляне на .docx. Свери имена, дати и числа със скана." }
      ],
      "sections": [
        {
          "heading": "Как работи",
          "paragraphs": [
            "При PDF всяка страница се рисува със същия локален четец, който ползват другите инструменти, до 300 DPI, със смаляване ако платното би станало твърде голямо за браузъра. При JPG или PNG изображението се рисува върху платно. После Tesseract.js разпознава пикселите. Нищо не се праща към PDFDaVinci.",
            "Работникът, ядрото WebAssembly и езиковите данни за български и английски се сервират от този сайт. Зареждат се само когато пуснеш OCR, не когато отвориш началото. След разпознаването текстът се показва в прегледа на резултата.",
            "Добавят се маркери като „--- Page 1 ---“, за да остане четим многостраничен скан. Свалянето на .docx записва същите редове като абзаци. Това е прост Word файл с разпознатия текст, не възстановка на оригиналната подредба."
          ]
        },
        {
          "heading": "Качество на скана и DPI",
          "paragraphs": [
            "OCR обича тъмен текст върху светъл равен фон. Сенки, печати върху букви и силна JPEG компресия свалят точността. Ако можеш да сканираш отново, ползвай 300 DPI, дръж страницата равна и избягвай отблясък върху текста.",
            "Екранна снимка на 72 DPI често е твърде дребна за надеждни букви. Затова инструментът рисува PDF страниците до 300 DPI. Снимка от телефон също може да свърши работа, ако текстът е едър, остър и хоризонтален.",
            "Ако страницата е завъртяна, първо завърти PDF, после пусни OCR. Текст настрани е честа причина за празен или безсмислен резултат. Изрежи големите празни полета, ако снимката включва бюрото около листа."
          ]
        },
        {
          "heading": "Езици и граници",
          "paragraphs": [
            "Поддържат се български и английски. По подразбиране се четат и двата, което помага при смесени страници — българско писмо с английски имена на продукти. Ако страницата е само на един език, изборът само на него може да намали случайните знаци.",
            "Ръкопис, декоративни шрифтове и много дребен печат често излизат грешно. Таблиците може да станат редове от думи без оригиналната мрежа. OCR не пази шрифтове, колони и картинки в текстовия файл.",
            "Дълъг скан иска време и памет, защото всяка страница се рисува и после се разпознава в раздела. Страницата предупреждава над около 200 MB. Спри, ако си избрал грешен файл. Затвори раздела, когато приключиш."
          ]
        },
        {
          "heading": "Поверителност",
          "paragraphs": [
            "Сканът остава в браузъра. Можеш да потвърдиш това в раздела Network: трябва да видиш скриптовете на сайта, работника на Tesseract, ядрото WebAssembly и езиковите данни, не твоят PDF или снимка да напускат машината.",
            "Не пращай поверителен скан на поддръжката. Опиши проблема. След като свалиш .txt или .docx, този файл е копието, което пазиш. Затварянето на раздела маха резултата от паметта."
          ]
        },
        {
          "heading": "След OCR",
          "paragraphs": [
            "Ако ти трябва редактируем Word от PDF, в който вече има текст, ползвай PDF в Word. OCR е за страници, които са картинки. След като имаш текст, можеш да го поставиш в документ или да свалиш простия .docx от тази страница.",
            "Пази оригиналния скан. OCR е прочит на пикселите, не заверено копие. Провери всяко число, дата и име, преди да пратиш текста нататък."
          ]
        }
      ],
      "faq": [
        { "q": "OCR качва ли скана ми?", "a": "Не. Страниците се рисуват и разпознават в браузъра. Двигателят Tesseract и езиковите данни се зареждат от този сайт след старт. PDF или снимката не се пращат към PDFDaVinci." },
        { "q": "Кои езици чете?", "a": "Български, английски или български + английски заедно. По подразбиране е български + английски." },
        { "q": "Сканът ще стане ли безупречен Word документ?", "a": "Не. OCR връща текст. Подредбата, шрифтовете, таблиците и картинките не се възстановяват. Можеш да свалиш прост .docx с разпознатите редове и после да го редактираш." },
        { "q": "Какво DPI да ползвам?", "a": "PDF страниците се рисуват до 300 DPI. За нов скан 300 DPI с равна светлина е добра основа. Дребна или размазана снимка дава по-слаб текст." },
        { "q": "Мога ли да спра разпознаването?", "a": "Да. Ползвай Спри OCR, докато работи. Готовите страници се махат, ако спреш преди да се появи резултатът." },
        { "q": "Работи ли на телефон или Mac?", "a": "Да, в съвременен браузър. Дълъг скан е по-бавен на телефон. Свали резултата, преди да смениш приложението." }
      ]
    }
  }

};
export function getArticle(lang: SupportedLang, id: string): ToolArticle {
  const pack = ARTICLES[id] || NEW_TOOL_ARTICLES[id];
  if (!pack) throw new Error('Missing article for ' + id);
  return pack[lang];
}
export function articleWordCount(lang: SupportedLang, id: string): number {
  const article = getArticle(lang, id);
  const bits = [...article.intro, ...article.steps.flatMap((s) => [s.name, s.text]), ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...article.faq.flatMap((f) => [f.q, f.a]), ...(article.table ? [article.table.caption, ...article.table.headers, ...article.table.rows.flat()] : [])];
  return bits.join(' ').split(/\s+/).filter(Boolean).length;
}
