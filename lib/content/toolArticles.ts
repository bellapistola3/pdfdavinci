import type { SupportedLang } from '@/lib/tools/registry';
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
          "text": "Light rewrites structure only. Recommended and Strong redraw pages as images. Strong warns that text will not stay selectable."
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
            "Recommended redraws each page as a JPEG around 150 DPI and rebuilds the PDF. Strong does the same at 72 DPI with a lower JPEG quality. Both modes turn the page into a picture, so you cannot select the text afterwards. The menu says that before you run it.",
            "The browser test uses Light on the five-page A4 fixture, downloads, and checks that the PDF still opens with 5 pages. It does not claim a percentage, because this particular file has little to strip. A scanned, image-heavy file is where Recommended and Strong show a real drop."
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
          "a": "No. Recommended redraws pages as JPEG images at 150 DPI. Only Light keeps the original text layer."
        },
        {
          "q": "What does Strong change?",
          "a": "It redraws at 72 DPI with heavier JPEG compression and says plainly that text will not be selectable."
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
          "text": "Лекото пипа само структурата. Препоръчаното и силното прерисуват страниците като картинки. Силното казва, че текстът няма да се избира."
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
            "Препоръчаното прерисува всяка страница като JPEG около 150 DPI и сглобява PDF наново. Силното прави същото на 72 DPI с по-ниско JPEG качество. И двата режима правят страницата на картинка, така че текстът после не се избира. Менюто го казва, преди да пуснеш.",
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
          "a": "Не. То прерисува страниците като JPEG на 150 DPI. Само лекото пази текстовия слой."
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
        "PDF to Word builds a .docx from the text the PDF already exposes. Headings and paragraphs are inferred from font size and position. It is the right tool for a contract or a letter that was exported from a word processor, not for a photo of paper.",
        "You can tick a box to embed a picture of each page. That helps when the layout matters and the flowing text is only a rough copy. The picture is not a substitute for missing text."
      ],
      "steps": [
        {
          "name": "Select a text PDF",
          "text": "The page reads the text layer. A scan with no text produces an almost empty document."
        },
        {
          "name": "Optional pictures",
          "text": "You can embed a snapshot of each page when layout matters more than flowing text."
        },
        {
          "name": "Download .docx",
          "text": "The file is a real Word package. It does not start with a credit line."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "The browser test converts the five-page English fixture, unzips the download, and expects the word Hello in document.xml. It also expects the old credit line “Generated locally” to be absent.",
            "Cyrillic in the source PDF is written as Unicode in the document. A Bulgarian file should round-trip its letters. Punctuation stays attached to the words the extractor already joined."
          ]
        },
        {
          "heading": "What we checked",
          "paragraphs": [
            "Complex brochures, multi-column pages and precise tables will not become a perfect Word file. Treat the result as a draft you read before you rely on it.",
            "There is no Word-to-PDF tool on this site. That direction is left to Word or LibreOffice on your computer, and a guide says so. Shipping a weak converter would be worse than not listing it."
          ]
        },
        {
          "heading": "Limits",
          "paragraphs": [
            "Password-protected PDFs must be unlocked first. The original is not modified. The .docx is not uploaded.",
            "Large files take memory because each page is read in the tab. Above about 200 MB you are warned. If the document is huge, extract the pages you need first."
          ]
        },
        {
          "heading": "On a phone",
          "paragraphs": [
            "Open the .docx and read the first paragraph before you send it. If the words are in the wrong order, the PDF’s text layer was stored that way. The tool does not silently fix reading order."
          ]
        },
        {
          "heading": "Using it carefully",
          "paragraphs": [
            "Do not send the .docx as if it were a certified copy of the PDF. It is a reconstruction of the text layer. If a sentence is missing, it was not in that layer or it was drawn as part of an image. Embedding page pictures does not make those pictures editable text. Read both the words and, if you embedded them, the pictures, before you rely on the file. A missing heading usually means the PDF stored it as a drawing. Keep the PDF until you have read the document. Read the result before you send it. The original file in your folder is not replaced. If the tab runs out of memory, start again with a smaller piece of the document."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is this a renamed web page?",
          "a": "No. The download is a .docx with the Office XML parts. A test unzips it and reads word/document.xml."
        },
        {
          "q": "Will a scan become editable text?",
          "a": "No. This tool does not do OCR. If you cannot select text in a PDF viewer, Word will not invent it."
        },
        {
          "q": "Are tables perfect?",
          "a": "They are a best effort from text positions. Check the file before you send it."
        },
        {
          "q": "Is there a watermark line?",
          "a": "The tool does not add one. If you see a credit line, it was already in the PDF."
        },
        {
          "q": "Can I open it in LibreOffice?",
          "a": "The package is standard .docx. The owner still confirms Microsoft Word and Google Docs separately."
        },
        {
          "q": "Does the file leave the browser?",
          "a": "No. The test only reads the downloaded zip locally."
        }
      ]
    },
    "bg": {
      "intro": [
        "PDF в Word прави .docx от текста, който PDF вече показва. Заглавията и абзаците се познава по размера и мястото на шрифта. Това е инструментът за договор или писмо, изнесено от текстова програма, не за снимка на хартия.",
        "Можеш да отметнеш вграждане на снимка на всяка страница. Помага, когато подредбата има значение, а течащият текст е само грубо копие. Снимката не замества липсващ текст."
      ],
      "steps": [
        {
          "name": "Избери текстов PDF",
          "text": "Страницата чете текстовия слой. Скан без текст дава почти празен документ."
        },
        {
          "name": "Снимки по избор",
          "text": "Можеш да вградиш снимка на всяка страница, когато подредбата е по-важна от течащия текст."
        },
        {
          "name": "Изтегли .docx",
          "text": "Файлът е истински пакет за Word. Не започва с ред за кредита."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Браузърният тест превръща пробния английски файл с пет страници, разархивира сваленото и очаква думата Hello в document.xml. Очаква и старият ред „Generated locally“ да го няма.",
            "Кирилицата в изходния PDF се записва като Unicode в документа. Български файл трябва да запази буквите. Пунктуацията остава до думите, които извличането вече е събрало."
          ]
        },
        {
          "heading": "Какво проверихме",
          "paragraphs": [
            "Сложни брошури, колони и точни таблици няма да станат безупречен Word файл. Дръж резултата за чернова, която четеш, преди да разчиташ на нея.",
            "На сайта няма инструмент Word към PDF. Тази посока остава за Word или LibreOffice на компютъра, и ръководството го казва. Слаб конвертор би бил по-лош от липсата му в списъка."
          ]
        },
        {
          "heading": "Граници",
          "paragraphs": [
            "PDF с парола първо се отключва. Оригиналът не се променя. Файлът .docx не се праща никъде.",
            "Големите файлове искат памет, защото всяка страница се чете в раздела. Над около 200 MB има предупреждение. Ако документът е огромен, първо извлечи нужните страници."
          ]
        },
        {
          "heading": "На практика",
          "paragraphs": [
            "Отвори .docx и прочети първия абзац, преди да го пратиш. Ако думите са в грешен ред, текстовият слой на PDF е бил записан така. Инструментът не оправя мълчаливо реда на четене. На телефона отметката за снимки е под файла, а бутонът за сваляне се появява след като документът е готов."
          ]
        },
        {
          "heading": "Как да го ползваш внимателно",
          "paragraphs": [
            "Не пращай .docx, сякаш е заверено копие на PDF. Това е възстановка на текстовия слой. Ако изречение липсва, не го е имало в слоя или е било нарисувано като част от картинка. Вградените снимки на страници не правят тези картинки текст за редакция. Прочети и думите, и снимките, ако си ги вградил, преди да разчиташ на файла. Кирилицата трябва да се вижда като букви, не като кутии. Липсващо заглавие обикновено значи, че PDF го е пазил като рисунка, не като текст, и тогава вградената снимка на страницата е по-честният запис. Запази PDF файла, докато не прочетеш документа от начало до край и не видиш, че смисълът е същият. Таблиците са опит, не обещание. Ако ред от таблица липсва, той не е бил отделен текст в PDF файла. Няма добавен ред с името на сайта в началото на документа. Сканирана страница няма да се появи като думи въобще. Прочети резултата, преди да го пратиш. Оригиналът в папката не се подменя. Ако разделът остане без памет, започни пак с по-малка част от документа."
          ]
        }
      ],
      "faq": [
        {
          "q": "Това преименувана уеб страница ли е?",
          "a": "Не. Сваленото е .docx с частите на Office XML. Тестът го разархивира и чете word/document.xml."
        },
        {
          "q": "Сканът става ли текст за редакция?",
          "a": "Не. Тук няма OCR. Ако в PDF четец не можеш да избереш текст, Word няма да го измисли."
        },
        {
          "q": "Таблиците съвършени ли са?",
          "a": "Те са опит по местата на текста. Прегледай файла, преди да го пратиш."
        },
        {
          "q": "Има ли ред с воден знак?",
          "a": "Инструментът не добавя такъв. Ако видиш ред с кредит, той вече е бил в PDF."
        },
        {
          "q": "Мога ли да го отворя в LibreOffice?",
          "a": "Пакетът е стандартен .docx. Собственикът потвърждава отделно Microsoft Word и Google Документи."
        },
        {
          "q": "Файлът напуска ли браузъра?",
          "a": "Не. Тестът чете сваления архив само локално."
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
          "text": "The new PDF opens without that password. If a password was required, pages are redrawn and text may not stay selectable."
        }
      ],
      "sections": [
        {
          "heading": "What you get",
          "paragraphs": [
            "When a password was required, the pages are drawn and saved as images in a new PDF that opens without the password. Text may not be selectable afterwards. The summary on the result says when that redraw happened.",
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
          "a": "When the file needs an open password, the pages are drawn into a new PDF as images. Owner-only restrictions that do not need a password are rewritten without redrawing when that works."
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
          "text": "Новият PDF се отваря без тази парола. Ако е трябвала парола, страниците се прерисуват и текстът може да не се избира."
        }
      ],
      "sections": [
        {
          "heading": "Какво получаваш",
          "paragraphs": [
            "Когато е трябвала парола, страниците се рисуват и се записват като картинки в нов PDF, който се отваря без паролата. Текстът после може да не се избира. Редът на резултата казва, когато е имало прерисуване.",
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
          "a": "Когато файлът иска парола за отваряне, страниците се рисуват в нов PDF като картинки. Ограничения само за собственик, без парола за отваряне, се презаписват без прерисуване, когато това става."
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
  }
};
export function getArticle(lang: SupportedLang, id: string): ToolArticle {
  const pack = ARTICLES[id];
  if (!pack) throw new Error('Missing article for ' + id);
  return pack[lang];
}
export function articleWordCount(lang: SupportedLang, id: string): number {
  const article = getArticle(lang, id);
  const bits = [...article.intro, ...article.steps.flatMap((s) => [s.name, s.text]), ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...article.faq.flatMap((f) => [f.q, f.a]), ...(article.table ? [article.table.caption, ...article.table.headers, ...article.table.rows.flat()] : [])];
  return bits.join(' ').split(/\s+/).filter(Boolean).length;
}
