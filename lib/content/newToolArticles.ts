import type { SupportedLang } from '@/lib/tools/registry';
import type { ToolArticle } from './toolArticles';

export const NEW_TOOL_ARTICLES: Record<string, Record<SupportedLang, ToolArticle>> = {
  'excel-to-pdf': {
    en: {
      intro: [
        'Excel to PDF turns a spreadsheet into a paginated table you can print or send. The workbook is read in your browser with SheetJS. Each chosen sheet is drawn as a grid on A4 pages with Liberation Sans, so Bulgarian and English letters stay readable. The file is never uploaded to PDFDaVinci.',
        'Use it when a colleague needs to read the numbers and cannot open Excel, or when a portal asks for a PDF attachment. You can convert every sheet or pick one sheet. Portrait and landscape are both available. Column widths follow the text, then shrink together if the table is wider than the page.',
        'This is a reading copy, not a clone of Excel. Charts, pivot tables, macros, conditional colours and print titles are not redrawn. Merged cells are drawn as one cell, including a merge that covers several rows. Bold, a solid fill colour and left, centre or right alignment are kept when SheetJS can read those styles from the file. A formula is shown as the last value stored in the file. If the file has no stored value, the cell can look empty.',
      ],
      steps: [
        { name: 'Choose the workbook', text: 'Select an .xlsx file. .xls and .csv are accepted when SheetJS can read them. The page checks the file name. A renamed PDF or Word file is rejected.' },
        { name: 'Pick the sheet and page', text: 'Leave All sheets, or choose one sheet name. Choose A4 portrait or A4 landscape. Landscape helps a wide table with many columns.' },
        { name: 'Create the PDF and check it', text: 'Choose Create PDF. The preview shows the pages before Download. Read merged headings, dates and totals against the original workbook.' },
      ],
      sections: [
        {
          heading: 'How the table is drawn',
          paragraphs: [
            'The converter reads cell values, formatted dates and merged ranges. A merged heading is drawn across the columns and rows it covers. Other cells in that merge are left blank so the text is not repeated. When SheetJS exposes the style, a bold header is drawn with Liberation Sans Bold, a solid fill is painted behind the text, and the text follows left, centre or right alignment. Numbers stay numbers as text. Dates use the formatted text Excel stored when that text is present.',
            'Each row is a band of cells with a light border. Long text is shortened with an ellipsis so it does not spill into the next column. When a row would fall below the bottom margin, a new page starts and the sheet name is drawn again. Empty sheets still produce a page with the sheet name.',
            'Cyrillic is drawn with the same Liberation Sans file the other PDF tools embed. That is why a Bulgarian heading such as “Приходи” stays selectable in the result. The font is fetched from this site when you start the conversion, not when you open the home page.',
          ],
        },
        {
          heading: 'What is kept and what is lost',
          paragraphs: [
            'Kept: sheet order, cell text, numbers, stored dates, merged ranges that span columns or rows, and a simple grid. Bold, solid fill colour and horizontal alignment are kept when the workbook stores them and SheetJS reads them. You can choose one sheet or all sheets. Page size is A4. Orientation is your choice.',
            'Lost: charts, images inside the sheet, fonts other than the embedded sans, freeze panes, comments, macros, and password-protected workbooks that the reader cannot open. Conditional colours that are not stored as a cell fill are not redrawn. A very wide sheet is scaled down, so small print can become hard to read. Split the sheet in Excel first if you need every column at a readable size.',
            'CSV has no sheets and no merges. It becomes one table. .xls is the older Excel format. It is accepted when the reader can open it. If a file fails, save it again as .xlsx from Excel or LibreOffice and try that copy.',
          ],
        },
        {
          heading: 'Tips for a readable PDF',
          paragraphs: [
            'Hide unused columns before you convert if the sheet is a dump of many fields. Landscape helps, but a sheet with thirty columns will still be tiny. Print preview in Excel is a good check of what matters.',
            'If a date looks like a serial number, the file did not store a formatted date. Format the column as a date in Excel, save, and convert again. Currency symbols depend on the formatted text in the file.',
            'A merge that covers two or more rows is drawn as one tall cell. The text sits in the middle of that cell. If the tall cell would not fit at the bottom of a page, it moves to the next page.',
          ],
        },
        {
          heading: 'Privacy',
          paragraphs: [
            'The workbook stays in the tab. Open the Network tab and convert a file you can spare. You should see the page scripts and the font, not the spreadsheet leaving the device.',
            'Do not email a confidential workbook to support. Describe the sheet and the problem. Close the tab when you finish. The in-memory copy is then gone.',
          ],
        },
        {
          heading: 'When to use another tool',
          paragraphs: [
            'If you already have a PDF table and need the cells back, use PDF to Excel. That tool reads text positions. It works best on a digital PDF, not a scan.',
            'If the spreadsheet is really a letter, Word to PDF keeps paragraphs better than a grid. Excel to PDF is for tables.',
          ],
        },
      ],
      faq: [
        { q: 'Does Excel to PDF upload my workbook?', a: 'No. The file is read in your browser. Nothing is sent to PDFDaVinci.' },
        { q: 'Can I convert only one sheet?', a: 'Yes. After you choose the file, pick a sheet name or leave All sheets.' },
        { q: 'Will charts appear in the PDF?', a: 'No. Charts, images and macros are not drawn. The result is a table of cell values.' },
        { q: 'Are merged cells and bold headers kept?', a: 'Yes. A merge is drawn as one cell, including a merge that spans rows. Bold, a solid fill and alignment are kept when SheetJS reads those styles from the file.' },
        { q: 'Does it keep Cyrillic?', a: 'Yes. Text is drawn with Liberation Sans, which includes Bulgarian letters.' },
        { q: 'Are formulas recalculated?', a: 'No. The PDF shows the last value stored in the cell. Open the file in Excel and save it if a value is missing.' },
        { q: 'Can I use landscape?', a: 'Yes. Choose A4 landscape before you create the PDF.' },
      ],
    },
    bg: {
      intro: [
        'Excel в PDF превръща таблица в PDF със страници, който можеш да печаташ или да пратиш. Книгата се чете в браузъра със SheetJS. Всеки избран лист се рисува като мрежа върху A4 с Liberation Sans, така че българските и английските букви остават четими. Файлът не се качва към PDFDaVinci.',
        'Ползвай го, когато някой трябва да прочете числата и не може да отвори Excel, или когато портал иска PDF. Можеш да конвертираш всички листове или да избереш един. Има портрет и пейзаж. Ширината на колоните следва текста и се смалява заедно, ако таблицата е по-широка от страницата.',
        'Това е копие за четене, не клонинг на Excel. Диаграми, обобщени таблици, макроси, условни цветове и заглавия за печат не се прерисуват. Слетите клетки се рисуват като една клетка, включително сливане през няколко реда. Удебеляване, плътен цвят на запълване и подравняване вляво, в средата или вдясно се пазят, когато SheetJS може да прочете тези стилове от файла. Формулата се показва като последната стойност, записана във файла. Ако няма записана стойност, клетката може да изглежда празна.',
      ],
      steps: [
        { name: 'Избери книгата', text: 'Избери файл .xlsx. .xls и .csv се приемат, когато SheetJS може да ги прочете. Страницата гледа името на файла. Преименуван PDF или Word се отказва.' },
        { name: 'Избери листа и страницата', text: 'Остави Всички листове или избери име на лист. Избери A4 портрет или A4 пейзаж. Пейзажът помага при широка таблица с много колони.' },
        { name: 'Създай PDF и го провери', text: 'Избери Създай PDF. Прегледът показва страниците преди Изтегли. Свери слети заглавия, дати и сборове с оригиналната книга.' },
      ],
      sections: [
        {
          heading: 'Как се рисува таблицата',
          paragraphs: [
            'Конверторът чете стойностите, форматираните дати и слетите области. Слято заглавие се рисува през колоните и редовете, които покрива. Другите клетки в сливането остават празни, за да не се повтаря текстът. Когато SheetJS показва стила, удебелено заглавие се рисува с Liberation Sans Bold, плътно запълване се слага зад текста, а текстът следва подравняване вляво, в средата или вдясно. Числата остават като текст. Датите ползват форматирания текст, който Excel е записал, когато той е наличен.',
            'Всеки ред е лента от клетки с тънка рамка. Дълъг текст се съкращава с многоточие, за да не влиза в следващата колона. Когато редът би паднал под долното поле, започва нова страница и името на листа се рисува отново. Празен лист пак дава страница с името.',
            'Кирилицата се рисува със същия файл Liberation Sans, който вграждат другите PDF инструменти. Затова българско заглавие като „Приходи“ остава избираемо в резултата. Шрифтът се взема от този сайт, когато пуснеш конвертирането, не когато отвориш началото.',
          ],
        },
        {
          heading: 'Какво се пази и какво се губи',
          paragraphs: [
            'Пази се: редът на листовете, текстът, числата, записаните дати, сливания през колони или редове и проста мрежа. Удебеляване, плътен цвят и хоризонтално подравняване се пазят, когато книгата ги записва и SheetJS ги чете. Можеш да избереш един лист или всички. Размерът е A4. Ориентацията е твой избор.',
            'Губи се: диаграми, картинки в листа, шрифтове освен вградения, замразени панели, коментари, макроси и книги с парола, които четецът не отваря. Условни цветове, които не са записани като запълване на клетка, не се прерисуват. Много широка таблица се смалява и дребният текст става труден. Раздели листа в Excel, ако ти трябва всяка колона в четим размер.',
            'CSV няма листове и сливания. Става една таблица. .xls е по-старият формат на Excel. Приема се, когато четецът може да го отвори. Ако файлът се провали, запиши го отново като .xlsx от Excel или LibreOffice и пробвай това копие.',
          ],
        },
        {
          heading: 'Съвети за четим PDF',
          paragraphs: [
            'Скрий неизползваните колони преди конвертирането, ако листът е извадка с много полета. Пейзажът помага, но лист с трийсет колони пак ще е дребен. Прегледът за печат в Excel е добра проверка кое е важно.',
            'Ако дата изглежда като пореден номер, файлът не е записал форматирана дата. Форматирай колоната като дата в Excel, запиши и конвертирай отново. Валутният знак зависи от форматирания текст във файла.',
            'Сливане, което покрива два или повече реда, се рисува като една висока клетка. Текстът стои в средата на тази клетка. Ако високата клетка не се събира в дъното на страницата, тя минава на следващата.',
          ],
        },
        {
          heading: 'Поверителност',
          paragraphs: [
            'Книгата остава в раздела. Отвори Network и конвертирай файл, който можеш да си позволиш. Трябва да видиш скриптовете на страницата и шрифта, не таблицата да напуска устройството.',
            'Не пращай поверителна книга на поддръжката. Опиши листа и проблема. Затвори раздела, когато приключиш. Копието в паметта тогава изчезва.',
          ],
        },
        {
          heading: 'Кога да ползваш друг инструмент',
          paragraphs: [
            'Ако вече имаш PDF таблица и ти трябват клетките обратно, ползвай PDF в Excel. Този инструмент чете позициите на текста. Работи най-добре при цифров PDF, не при скан.',
            'Ако таблицата всъщност е писмо, Word в PDF пази абзаците по-добре от мрежа. Excel в PDF е за таблици.',
          ],
        },
      ],
      faq: [
        { q: 'Excel в PDF качва ли книгата ми?', a: 'Не. Файлът се чете в браузъра. Нищо не се праща към PDFDaVinci.' },
        { q: 'Мога ли да конвертирам само един лист?', a: 'Да. След като избереш файла, посочи име на лист или остави Всички листове.' },
        { q: 'Диаграмите ще се виждат ли в PDF?', a: 'Не. Диаграми, картинки и макроси не се рисуват. Резултатът е таблица със стойностите на клетките.' },
        { q: 'Пазят ли се слети клетки и удебелени заглавия?', a: 'Да. Сливането се рисува като една клетка, включително сливане през редове. Удебеляване, плътно запълване и подравняване се пазят, когато SheetJS прочете тези стилове от файла.' },
        { q: 'Пази ли кирилицата?', a: 'Да. Текстът се рисува с Liberation Sans, който включва български букви.' },
        { q: 'Формулите преизчисляват ли се?', a: 'Не. PDF показва последната стойност, записана в клетката. Отвори файла в Excel и го запиши, ако липсва стойност.' },
        { q: 'Мога ли да ползвам пейзаж?', a: 'Да. Избери A4 пейзаж, преди да създадеш PDF.' },
      ],
    },
  },
  'pdf-to-excel': {
    en: {
      intro: [
        'PDF to Excel rebuilds a spreadsheet from the text already stored in a digital PDF. The page reads each text item with its x and y position, groups items that share a line, and splits a line into columns when the horizontal gap is wide enough. The result is an .xlsx file. One sheet is written per page, or you can put every page on one sheet.',
        'This works best on a PDF that was exported from a spreadsheet or a report and still has selectable text in neat columns. It is not OCR. A scanned page is a picture. There are no text positions to read, so the sheet comes out empty or nearly empty. Run the OCR tool first if you need the words from a scan, then paste or rebuild the table yourself.',
        'The workbook is built in your browser. The PDF is not uploaded. Preview the first sheet before you download, and check totals against the PDF. Column guesses can slip when a table has wrapped cells or uneven gaps.',
      ],
      steps: [
        { name: 'Choose a digital PDF', text: 'Select a PDF whose text you can highlight. If the viewer asks for an open password, type the password you already know. A scan should go through OCR first.' },
        { name: 'Choose the sheet layout', text: 'Leave the merge option off to get one sheet per page. Turn it on if you want every page stacked on a single sheet named Pages.' },
        { name: 'Create Excel and check the cells', text: 'Choose Create Excel. The preview shows the first rows of the first sheet. Download the .xlsx and open it in Excel or LibreOffice. Compare a few rows with the PDF.' },
      ],
      sections: [
        {
          heading: 'How rows and columns are guessed',
          paragraphs: [
            'Each page is read with the same local PDF reader the other tools use. Every text item carries a position. Items whose baseline is within a few points are treated as one row. Rows are sorted from the top of the page downward.',
            'Column starts are taken from the left edges of those items. A new column begins when the next item starts clearly to the right of the previous cluster. Text that lands in the same column is joined with a space. This is a practical rebuild, not a recovery of the original Excel file.',
            'A page with a single paragraph becomes one column of lines. A page with three aligned columns usually becomes three columns. A heading that sits above the table becomes its own row. Page numbers and footers can appear as extra rows. Delete those rows in the spreadsheet if you do not need them.',
          ],
        },
        {
          heading: 'What this tool cannot do',
          paragraphs: [
            'It does not read a scan. It does not keep fonts, colours, merged cells, charts or formulas. Numbers arrive as text. Dates arrive as the characters printed on the page. You may need to format a column again in Excel.',
            'Wrapped text inside one cell can become two rows. A table drawn as an image has no text items. Rotated text can land in the wrong row. If the PDF was printed from a browser with irregular spacing, columns can merge or split.',
            'For a scan, open OCR, recognize the text, and copy it. OCR returns lines, not a reliable grid. For a PDF that is already a clean export, PDF to Excel is the faster path.',
          ],
        },
        {
          heading: 'Tips before you convert',
          paragraphs: [
            'Try to select a word in the PDF. If you cannot, the file is probably a scan. Use OCR, not this tool, as the first step.',
            'If the table continues across pages, convert with one sheet per page first and check each sheet. Merge only after the columns look stable. A footer on every page will repeat if you merge.',
            'Unlock the PDF first if it asks for a password. This tool uses the same open-password field as the other PDF tools. Passwords are not guessed.',
          ],
        },
        {
          heading: 'Privacy',
          paragraphs: [
            'The PDF stays in the tab. The spreadsheet is written in memory and offered as a download. The Network tab should not show the file leaving the device.',
            'Do not send a confidential statement to support. Describe which page failed and whether the text can be selected.',
          ],
        },
        {
          heading: 'After you have the workbook',
          paragraphs: [
            'Open the .xlsx and check the first and last data row. If two columns were joined, the gap in the PDF was too small for the guess. You can split the column in Excel with Text to Columns.',
            'If you need a PDF again, Excel to PDF can draw the cleaned sheet. Keep the original PDF as the record.',
          ],
        },
      ],
      faq: [
        { q: 'Does PDF to Excel upload my file?', a: 'No. Text positions are read in your browser and the workbook is built there.' },
        { q: 'Will a scanned PDF become a table?', a: 'No. A scan has no text positions. Run OCR first to read the words. OCR does not rebuild the grid.' },
        { q: 'Do I get one sheet per page?', a: 'Yes, unless you turn on the option that puts every page on one sheet.' },
        { q: 'Are formulas restored?', a: 'No. Cells contain the text that was printed. Formulas, colours and charts are not recovered.' },
        { q: 'What if two columns were joined?', a: 'The gap was too small. Split the column in Excel, or export the original table again if you still have it.' },
        { q: 'Can I open a password-protected PDF?', a: 'Yes, if you type the open password you already know. The password is not guessed.' },
      ],
    },
    bg: {
      intro: [
        'PDF в Excel възстановява таблица от текста, който вече е записан в цифров PDF. Страницата чете всеки текстов къс с позиция x и y, групира късовете на един ред и дели реда на колони, когато хоризонталната междина е достатъчно широка. Резултатът е файл .xlsx. Пише се по един лист на страница, или можеш да сложиш всички страници в един лист.',
        'Работи най-добре при PDF, изнесен от таблица или отчет, в който текстът още се маркира в равни колони. Това не е OCR. Сканираната страница е картинка. Няма позиции на текста, затова листът излиза празен или почти празен. Първо пусни OCR, ако ти трябват думите от скан, после постави или възстанови таблицата сам.',
        'Книгата се прави в браузъра. PDF не се качва. Прегледай първия лист преди да изтеглиш и свери сборовете с PDF. Познаването на колоните може да се измести, когато клетките са пренесени или междините са неравни.',
      ],
      steps: [
        { name: 'Избери цифров PDF', text: 'Избери PDF, чийто текст можеш да маркираш. Ако четецът поиска парола за отваряне, напиши паролата, която вече знаеш. Сканът първо трябва да мине през OCR.' },
        { name: 'Избери подредбата на листовете', text: 'Остави опцията за сливане изключена, за да получиш по един лист на страница. Включи я, ако искаш всички страници в един лист с име Pages.' },
        { name: 'Създай Excel и провери клетките', text: 'Избери Създай Excel. Прегледът показва първите редове на първия лист. Изтегли .xlsx и го отвори в Excel или LibreOffice. Сравни няколко реда с PDF.' },
      ],
      sections: [
        {
          heading: 'Как се познават редовете и колоните',
          paragraphs: [
            'Всяка страница се чете със същия локален четец, който ползват другите инструменти. Всеки текстов къс носи позиция. Късове, чиято базова линия е в рамките на няколко точки, се броят за един ред. Редовете се подреждат отгоре надолу.',
            'Началата на колоните се вземат от левите ръбове на тези късове. Нова колона започва, когато следващият къс тръгва ясно вдясно от предишната група. Текст в същата колона се съединява с интервал. Това е практично възстановяване, не връщане на оригиналния Excel файл.',
            'Страница с един абзац става една колона от редове. Страница с три подравнени колони обикновено става три колони. Заглавие над таблицата става свой ред. Номера на страници и долни колонтитули може да се появят като допълнителни редове. Изтрий ги в таблицата, ако не ти трябват.',
          ],
        },
        {
          heading: 'Какво този инструмент не може',
          paragraphs: [
            'Не чете скан. Не пази шрифтове, цветове, слети клетки, диаграми или формули. Числата идват като текст. Датите идват като знаците, отпечатани на страницата. Може да се наложи да форматираш колона отново в Excel.',
            'Пренесен текст в една клетка може да стане два реда. Таблица, нарисувана като картинка, няма текстови късове. Завъртян текст може да попадне в грешен ред. Ако PDF е печатан от браузър с неравни разстояния, колоните може да се слеят или разделят.',
            'За скан отвори OCR, разпознай текста и го копирай. OCR връща редове, не надеждна мрежа. За PDF, който вече е чист износ, PDF в Excel е по-бързият път.',
          ],
        },
        {
          heading: 'Съвети преди конвертирането',
          paragraphs: [
            'Опитай да маркираш дума в PDF. Ако не можеш, файлът вероятно е скан. Ползвай OCR, не този инструмент, като първа стъпка.',
            'Ако таблицата продължава на няколко страници, първо конвертирай с по един лист на страница и провери всеки лист. Сливай едва когато колоните изглеждат стабилни. Долен колонтитул на всяка страница ще се повтори при сливане.',
            'Първо отключи PDF, ако иска парола. Инструментът ползва същото поле за парола като другите PDF инструменти. Паролите не се налучкват.',
          ],
        },
        {
          heading: 'Поверителност',
          paragraphs: [
            'PDF остава в раздела. Таблицата се записва в паметта и се предлага за изтегляне. Разделът Network не трябва да показва файла да напуска устройството.',
            'Не пращай поверителна справка на поддръжката. Опиши коя страница се е провалила и дали текстът се маркира.',
          ],
        },
        {
          heading: 'След като имаш книгата',
          paragraphs: [
            'Отвори .xlsx и провери първия и последния ред с данни. Ако две колони са се слели, междината в PDF е била твърде малка. Можеш да разделиш колоната в Excel с Текст в колони.',
            'Ако отново ти трябва PDF, Excel в PDF може да нарисува изчистения лист. Пази оригиналния PDF като запис.',
          ],
        },
      ],
      faq: [
        { q: 'PDF в Excel качва ли файла ми?', a: 'Не. Позициите на текста се четат в браузъра и книгата се прави там.' },
        { q: 'Сканиран PDF ще стане ли таблица?', a: 'Не. Сканът няма позиции на текста. Първо пусни OCR, за да прочетеш думите. OCR не възстановява мрежата.' },
        { q: 'Получавам ли по един лист на страница?', a: 'Да, освен ако включиш опцията, която слага всички страници в един лист.' },
        { q: 'Формулите възстановяват ли се?', a: 'Не. Клетките съдържат текста, който е бил отпечатан. Формули, цветове и диаграми не се връщат.' },
        { q: 'Какво ако две колони са се слели?', a: 'Междината е била твърде малка. Раздели колоната в Excel или изнеси таблицата отново, ако още я имаш.' },
        { q: 'Мога ли да отворя PDF с парола?', a: 'Да, ако напишеш паролата за отваряне, която вече знаеш. Паролата не се налучква.' },
      ],
    },
  },
  'powerpoint-to-pdf': {
    en: {
      intro: [
        'PowerPoint to PDF turns a .pptx presentation into PDF pages in your browser. The file is a zip of XML and pictures. The converter reads each slide, draws a solid background when the slide stores one, and places text boxes, pictures and simple filled shapes at the positions recorded in the file. Older .ppt files are not supported.',
        'Use it when someone needs to read the slides and should not need PowerPoint. The page size follows the slide size in the file, usually 16:9 or 4:3. Text is drawn with Liberation Sans, including Cyrillic. Bold and italic use the matching Liberation Sans files, and each string is drawn once so copy and search do not see a doubled word. Theme colours are resolved from the presentation theme, including a lighter or darker lumMod or lumOff when the file stores one.',
        'This is a still picture of each slide. Animations, transitions, slide timings, speaker notes, SmartArt, charts, videos and 3D effects are not kept. A linear gradient is drawn as its first stop colour, not as a blend. A title that lives on the slide layout or master placeholder is copied onto the slide when the slide placeholder itself has no text. Check the preview before you send the PDF.',
      ],
      steps: [
        { name: 'Choose a .pptx file', text: 'Select a PowerPoint file saved as .pptx. A .ppt file is rejected. If you only have .ppt, open it in PowerPoint or LibreOffice and save a .pptx copy.' },
        { name: 'Create the PDF', text: 'Choose Create PDF. Each slide becomes one page. There is no extra layout option, because the slide size comes from the presentation.' },
        { name: 'Check the preview', text: 'Read the titles and look at pictures in the preview. Then download. If a chart is missing, export that slide from PowerPoint itself.' },
      ],
      sections: [
        {
          heading: 'How a slide is read',
          paragraphs: [
            'JSZip opens the .pptx in memory. The converter reads the slide list, the slide size, the theme, and each slide XML. If a placeholder on the slide has no position, the position is taken from the matching placeholder on the layout or the master. If that placeholder has no text, the text is taken from the layout or master placeholder. Font size comes from the run when it is stored. Pictures are copied from the media folder when they are PNG or JPEG.',
            'Positions are converted from the drawing units in the file to PDF points. A text box near the top of the slide stays near the top of the page. A filled rectangle is drawn behind the text when the shape stores a solid colour or a theme colour. A linear gradient uses the first stop colour.',
            'The result is a PDF you can open anywhere. Text that was drawn remains selectable. A picture stays a picture. The original animations are gone, which is usually what you want when you send slides for reading.',
          ],
        },
        {
          heading: 'What is kept and what is lost',
          paragraphs: [
            'Kept, when the file stores them: slide order, slide size, plain text, basic size, theme or RGB colour, real bold and italic, PNG or JPEG pictures, solid shape fills, the first colour of a linear gradient, and placeholder text or position inherited from the layout or master.',
            'Lost: animations, transitions, SmartArt, charts, embedded video, audio, comments, notes pages, WordArt effects, the blend of a gradient, and pictures in formats the PDF writer cannot embed. A decorative picture that exists only on the master, and is not a text placeholder, is not copied onto the slide.',
            'Open the PDF and look at the first slide. If a logo from the master is missing, paste it onto the slide in PowerPoint and save again.',
          ],
        },
        {
          heading: 'Tips',
          paragraphs: [
            'Save as .pptx, not .ppt. The older binary format is a different file and this tool does not open it.',
            'If a picture is missing, it may be an EMF, WMF or SVG image. Replace it with PNG or JPEG in PowerPoint, save, and convert again.',
            'Long titles wrap inside the text box. If a line is cut off, the box in the file is shorter than the text. Enlarge the box in PowerPoint before you convert.',
          ],
        },
        {
          heading: 'Privacy',
          paragraphs: [
            'The presentation stays in the tab. Pictures are read from the file itself, not from the internet. The Network tab should show this site’s scripts and the font, not the slides leaving the device.',
            'Do not email a confidential deck to support. Say which slide looked wrong.',
          ],
        },
        {
          heading: 'Related tools',
          paragraphs: [
            'Word to PDF is the better choice for a document of paragraphs. HTML to PDF is for a saved page or pasted markup. PowerPoint to PDF is for slides.',
            'After you have the PDF, Compress PDF can shrink it if the slides contain large pictures. Text stays selectable unless you choose a compression level that turns pages into images.',
          ],
        },
      ],
      faq: [
        { q: 'Does PowerPoint to PDF upload my slides?', a: 'No. The .pptx is opened in your browser and the PDF is written there.' },
        { q: 'Can I convert an old .ppt file?', a: 'No. Save a .pptx copy first. This tool reads the XML presentation format only.' },
        { q: 'Are animations kept?', a: 'No. Each slide becomes a still page. Transitions, SmartArt and charts are not drawn.' },
        { q: 'Is bold drawn twice?', a: 'No. Bold uses Liberation Sans Bold, and each string is drawn once so search and copy stay clean.' },
        { q: 'Are theme colours and layout titles kept?', a: 'Yes, when the file stores them. A scheme colour is resolved from the theme. A title stored on the layout placeholder is used when the slide placeholder has no text. A linear gradient is drawn as its first colour.' },
        { q: 'Is the page 16:9 or 4:3?', a: 'The page uses the slide size stored in the file. Widescreen decks stay widescreen.' },
        { q: 'Does it keep Cyrillic?', a: 'Yes. Slide text is drawn with Liberation Sans.' },
        { q: 'Why is a picture missing?', a: 'Only PNG and JPEG pictures are embedded. Replace other image types in PowerPoint and convert again.' },
      ],
    },
    bg: {
      intro: [
        'PowerPoint в PDF превръща презентация .pptx в PDF страници в браузъра. Файлът е zip с XML и снимки. Конверторът чете всеки слайд, рисува плътен фон, когато слайдът го записва, и поставя текстови полета, снимки и прости запълнени фигури на позициите от файла. Стари файлове .ppt не се поддържат.',
        'Ползвай го, когато някой трябва да прочете слайдовете и не трябва да има PowerPoint. Размерът на страницата следва размера на слайда във файла, обикновено 16:9 или 4:3. Текстът се рисува с Liberation Sans, включително кирилица. Удебеляване и курсив ползват съответните файлове Liberation Sans и всеки низ се рисува веднъж, за да няма удвоена дума при копиране и търсене. Цветовете от темата се разчитат от темата на презентацията, включително по-светъл или по-тъмен lumMod или lumOff, когато файлът го записва.',
        'Това е неподвижна картина на всеки слайд. Анимации, преходи, времена, бележки на докладчика, SmartArt, диаграми, видео и 3D ефекти не се пазят. Линейно преливане се рисува с цвета на първата спирка, не като преход. Заглавие, което стои в контейнер на макета или образеца, се копира върху слайда, когато контейнерът на слайда няма текст. Провери прегледа, преди да пратиш PDF.',
      ],
      steps: [
        { name: 'Избери файл .pptx', text: 'Избери презентация, записана като .pptx. Файл .ppt се отказва. Ако имаш само .ppt, отвори го в PowerPoint или LibreOffice и запиши копие .pptx.' },
        { name: 'Създай PDF', text: 'Избери Създай PDF. Всеки слайд става една страница. Няма отделна опция за подредба, защото размерът идва от презентацията.' },
        { name: 'Провери прегледа', text: 'Прочети заглавията и виж снимките в прегледа. После изтегли. Ако липсва диаграма, изнеси този слайд от самия PowerPoint.' },
      ],
      sections: [
        {
          heading: 'Как се чете слайдът',
          paragraphs: [
            'JSZip отваря .pptx в паметта. Конверторът чете списъка със слайдове, размера, темата и XML на всеки слайд. Ако контейнер на слайда няма позиция, позицията се взема от съответния контейнер на макета или образеца. Ако този контейнер няма текст, текстът се взема от макета или образеца. Размерът на шрифта идва от къса, когато е записан. Снимките се копират от папката с медия, когато са PNG или JPEG.',
            'Позициите се превръщат от единиците за рисуване във файла в точки на PDF. Текстово поле близо до върха на слайда остава близо до върха на страницата. Запълнен правоъгълник се рисува зад текста, когато фигурата записва плътен цвят или цвят от темата. Линейно преливане ползва цвета на първата спирка.',
            'Резултатът е PDF, който се отваря навсякъде. Нарисуваният текст остава избираем. Снимката остава снимка. Оригиналните анимации ги няма, което обикновено е нужно, когато пращаш слайдове за четене.',
          ],
        },
        {
          heading: 'Какво се пази и какво се губи',
          paragraphs: [
            'Пази се, когато файлът го записва: редът на слайдовете, размерът, обикновен текст, основен размер, цвят от темата или RGB, истинско удебеляване и курсив, снимки PNG или JPEG, плътни запълвания, първият цвят на линейно преливане и текст или позиция на контейнер, наследени от макета или образеца.',
            'Губи се: анимации, преходи, SmartArt, диаграми, вградено видео, звук, коментари, страници с бележки, ефекти WordArt, преходът на преливането и снимки във формати, които записът на PDF не вгражда. Декоративна снимка, която стои само в образеца и не е текстов контейнер, не се копира върху слайда.',
            'Отвори PDF и виж първия слайд. Ако липсва лого от образеца, постави го върху слайда в PowerPoint и запиши отново.',
          ],
        },
        {
          heading: 'Съвети',
          paragraphs: [
            'Запиши като .pptx, не като .ppt. По-старият двоичен формат е друг файл и този инструмент не го отваря.',
            'Ако липсва снимка, тя може да е EMF, WMF или SVG. Смени я с PNG или JPEG в PowerPoint, запиши и конвертирай отново.',
            'Дълги заглавия се пренасят в текстовото поле. Ако ред е отрязан, полето във файла е по-късо от текста. Увеличи полето в PowerPoint преди конвертирането.',
          ],
        },
        {
          heading: 'Поверителност',
          paragraphs: [
            'Презентацията остава в раздела. Снимките се четат от самия файл, не от интернет. Разделът Network трябва да показва скриптовете на сайта и шрифта, не слайдовете да напускат устройството.',
            'Не пращай поверителна презентация на поддръжката. Кажи кой слайд е изглеждал грешно.',
          ],
        },
        {
          heading: 'Свързани инструменти',
          paragraphs: [
            'Word в PDF е по-добрият избор за документ с абзаци. HTML в PDF е за записана страница или поставен код. PowerPoint в PDF е за слайдове.',
            'След като имаш PDF, Компресиране на PDF може да го смали, ако слайдовете имат големи снимки. Текстът остава избираем, освен ако избереш ниво, което превръща страниците в изображения.',
          ],
        },
      ],
      faq: [
        { q: 'PowerPoint в PDF качва ли слайдовете ми?', a: 'Не. Файлът .pptx се отваря в браузъра и PDF се записва там.' },
        { q: 'Мога ли да конвертирам стар файл .ppt?', a: 'Не. Първо запиши копие .pptx. Инструментът чете само XML формата на презентацията.' },
        { q: 'Анимациите пазят ли се?', a: 'Не. Всеки слайд става неподвижна страница. Преходи, SmartArt и диаграми не се рисуват.' },
        { q: 'Удебеляването рисува ли се два пъти?', a: 'Не. Удебеляването ползва Liberation Sans Bold и всеки низ се рисува веднъж, за да останат чисти търсенето и копирането.' },
        { q: 'Пазят ли се цветове от темата и заглавия от макета?', a: 'Да, когато файлът ги записва. Цвят от схемата се разчита от темата. Заглавие в контейнер на макета се ползва, когато контейнерът на слайда няма текст. Линейно преливане се рисува с първия си цвят.' },
        { q: 'Страницата 16:9 ли е или 4:3?', a: 'Страницата ползва размера на слайда, записан във файла. Широките презентации остават широки.' },
        { q: 'Пази ли кирилицата?', a: 'Да. Текстът на слайда се рисува с Liberation Sans.' },
        { q: 'Защо липсва снимка?', a: 'Вграждат се само снимки PNG и JPEG. Смени другите видове в PowerPoint и конвертирай отново.' },
      ],
    },
  },
  'html-to-pdf': {
    en: {
      intro: [
        'HTML to PDF turns a saved .html file, or markup you paste, into A4 pages. There is no field for a web address. The browser blocks this page from reading another site, so a URL fetch would fail or would need a server. This tool does not use a server. You upload a file you already saved, or you paste the HTML.',
        'In the browser the markup is placed in a sandboxed frame at A4 content width so scripts in the page do not run. The converter captures that layout as page images, with the margin you choose, and places an invisible text layer over each page so the words can be selected and searched. Margins run from 8 mm to 30 mm.',
        'CSS, colours, tables, columns, inline pictures and data: pictures are drawn as the browser lays them out. A web font that is already available on the device is used in the page image. A font that the page tries to download from another site may not load. Scripts, canvas drawings and video are not reproduced. External images load only when the other site allows the browser to read them. Images that fail are left blank, and the result line says how many were skipped.',
      ],
      steps: [
        { name: 'Add the HTML', text: 'Select an .html or .htm file, or paste the markup into the box. Do not look for a URL field. Save the page from your browser first if you started from a website.' },
        { name: 'Set the margin', text: 'Choose a margin in millimetres. 15 mm is the default. A larger margin leaves more white space. A smaller margin fits more text on each page.' },
        { name: 'Create the PDF and read it', text: 'Choose Create PDF. The preview shows the pages. Check headings, Cyrillic text and pictures, then download.' },
      ],
      sections: [
        {
          heading: 'How the page is built',
          paragraphs: [
            'The HTML is written into a sandboxed iframe whose width matches the A4 content area. The sandbox allows the converter to read the document and does not allow scripts to run. After the frame, its pictures and its fonts have settled, html2canvas captures the laid-out page. That library loads only when you start the conversion.',
            'The capture is cut into A4 pages with the margin you set. Each page image is placed on the PDF. The text rectangles from the document are then drawn invisibly over the same places, so a PDF reader can select and search the words. A picture on another site often fails because of CORS. Those pictures stay blank. The summary tells you the count.',
            'The visible page is the captured layout, so tables, colours and columns look like the HTML. The selectable layer follows the text boxes. If a word uses a character the embedded font cannot store, that word still appears in the page image, but it may not be selectable.',
          ],
        },
        {
          heading: 'What is kept and what is lost',
          paragraphs: [
            'Kept: the visual layout, including CSS colours, tables, columns, inline and data: pictures, and fonts already available to the browser. Bulgarian letters stay readable in the page image and in the text layer. Page size is A4. You choose the margin.',
            'Lost: scripts, forms that depend on scripts, video, canvas drawings, and images blocked by the other site. A stylesheet or font that must be downloaded from another site may be missing. A page that only appears after JavaScript runs will look empty, because scripts do not run in the sandbox.',
            'Save the page as HTML from the browser if you need a local copy. “Webpage, complete” can include images next to the file, but this tool reads one HTML file. Paste or embed pictures as data addresses if they must appear.',
          ],
        },
        {
          heading: 'Tips',
          paragraphs: [
            'If you started from a website, use the browser’s Save Page command and choose HTML only, then open that file here. Do not paste a URL. There is no URL field on purpose.',
            'If Bulgarian letters look wrong in the source file, the file may not be UTF-8. Open it, save it again as UTF-8, and convert the new file.',
            'A very long article becomes several pages. Read the preview and check that a heading was not left alone at the bottom. You can raise the margin if the text sits too close to the edge.',
          ],
        },
        {
          heading: 'Privacy',
          paragraphs: [
            'The HTML stays in the tab. The converter does not send the markup to PDFDaVinci. If the HTML points at an image on another site, the browser may request that image directly from that site. That request is the browser talking to the image host, not an upload of your file to PDFDaVinci. If you do not want that, remove external image addresses before you convert.',
            'Do not paste confidential HTML into a support email. Describe the problem.',
          ],
        },
        {
          heading: 'Related tools',
          paragraphs: [
            'Word to PDF is better when you already have a .docx. Excel to PDF is better for a spreadsheet. HTML to PDF is for markup.',
            'If the HTML is a scan wrapped in a page, OCR is the tool that reads the picture. This tool reads text that is already in the HTML.',
          ],
        },
      ],
      faq: [
        { q: 'Can I paste a website address?', a: 'No. The browser blocks this page from fetching another site. Save the HTML or paste the markup.' },
        { q: 'Does HTML to PDF upload my file?', a: 'No. The file or the pasted markup stays in your browser. PDFDaVinci does not receive it.' },
        { q: 'Will the PDF text be selectable?', a: 'Yes. The page image shows the layout, and an invisible text layer sits on top so you can select and search the words.' },
        { q: 'Why is an image missing?', a: 'The image was on another site and that site did not allow the browser to read it. Inline pictures and data: pictures are drawn with the page.' },
        { q: 'Does the PDF keep tables and colours?', a: 'Yes. The converter captures the laid-out page, so a styled table, a coloured heading and columns appear as the browser drew them.' },
        { q: 'Do scripts run?', a: 'No. The HTML is placed in a sandboxed frame. Content that appears only after a script runs will not appear.' },
        { q: 'Can I change the margin?', a: 'Yes. Set the margin in millimetres before you create the PDF.' },
      ],
    },
    bg: {
      intro: [
        'HTML в PDF превръща записан файл .html или код, който поставиш, в страници A4. Няма поле за уеб адрес. Браузърът спира тази страница да чете друг сайт, затова изтегляне по адрес би се провалило или би искало сървър. Този инструмент не ползва сървър. Качваш файл, който вече си записал, или поставяш HTML.',
        'В браузъра кодът се слага в изолирана рамка с ширината на съдържанието на A4, за да не се пускат скриптовете. Конверторът снима тази подредба като изображения на страници, с полето което избереш, и слага невидим текстов слой върху всяка страница, за да се маркират и търсят думите. Полетата са от 8 мм до 30 мм.',
        'CSS, цветове, таблици, колони, вградени картинки и картинки data: се рисуват така, както браузърът ги подрежда. Уеб шрифт, който вече е на устройството, се ползва в изображението на страницата. Шрифт, който страницата опитва да свали от друг сайт, може да не се зареди. Скриптове, рисунки върху платно и видео не се възпроизвеждат. Външни картинки се зареждат само когато другият сайт позволява на браузъра да ги прочете. Картинките, които се провалят, остават празни, а редът на резултата казва колко са пропуснати.',
      ],
      steps: [
        { name: 'Добави HTML', text: 'Избери файл .html или .htm, или постави кода в полето. Не търси поле за адрес. Първо запиши страницата от браузъра, ако си тръгнал от сайт.' },
        { name: 'Задай полето', text: 'Избери поле в милиметри. По подразбиране е 15 мм. По-голямо поле оставя повече бяло. По-малко поле събира повече текст на страница.' },
        { name: 'Създай PDF и го прочети', text: 'Избери Създай PDF. Прегледът показва страниците. Провери заглавия, кирилица и снимки, после изтегли.' },
      ],
      sections: [
        {
          heading: 'Как се прави страницата',
          paragraphs: [
            'HTML се записва в изолиран iframe, чиято ширина съвпада с полето за съдържание на A4. Пясъчникът позволява на конвертора да прочете документа и не позволява на скриптовете да се пуснат. След като рамката, картинките и шрифтовете се успокоят, html2canvas снима подредената страница. Тази библиотека се зарежда само когато пуснеш конвертирането.',
            'Снимката се реже на страници A4 с полето, което зададеш. Всяко изображение се слага в PDF. После правоъгълниците на текста от документа се рисуват невидимо на същите места, за да може четец на PDF да маркира и търси думите. Картинка на друг сайт често се проваля заради CORS. Тези картинки остават празни. Обобщението казва броя.',
            'Видимата страница е снетата подредба, затова таблици, цветове и колони изглеждат като HTML. Слоят за маркиране следва кутиите на текста. Ако дума ползва знак, който вграденият шрифт не може да запише, думата пак се вижда в изображението, но може да не се маркира.',
          ],
        },
        {
          heading: 'Какво се пази и какво се губи',
          paragraphs: [
            'Пази се: видимата подредба, включително цветове от CSS, таблици, колони, вградени картинки и картинки data:, и шрифтове, които браузърът вече има. Българските букви остават четими в изображението и в текстовия слой. Размерът е A4. Полето го избираш ти.',
            'Губи се: скриптове, формуляри, които зависят от скриптове, видео, рисунки върху платно и картинки, спрени от другия сайт. Стил или шрифт, който трябва да се свали от друг сайт, може да липсва. Страница, която се появява само след JavaScript, ще изглежда празна, защото скриптовете не се пускат в пясъчника.',
            'Запиши страницата като HTML от браузъра, ако ти трябва локално копие. „Уеб страница, пълна“ може да сложи картинки до файла, но този инструмент чете един HTML файл. Постави или вгради картинките като data адреси, ако трябва да се виждат.',
          ],
        },
        {
          heading: 'Съвети',
          paragraphs: [
            'Ако си тръгнал от сайт, ползвай командата за запис на страница в браузъра и избери само HTML, после отвори този файл тук. Не поставяй адрес. Полето за адрес липсва нарочно.',
            'Ако българските букви изглеждат грешно в изходния файл, файлът може да не е UTF-8. Отвори го, запиши го отново като UTF-8 и конвертирай новия файл.',
            'Много дълга статия става няколко страници. Прочети прегледа и виж дали заглавие не е останало само в дъното. Можеш да увеличиш полето, ако текстът стои твърде близо до ръба.',
          ],
        },
        {
          heading: 'Поверителност',
          paragraphs: [
            'HTML остава в раздела. Конверторът не праща кода към PDFDaVinci. Ако HTML сочи към картинка на друг сайт, браузърът може да поиска тази картинка направо от онзи сайт. Тази заявка е браузърът към хоста на картинката, не качване на файла ти към PDFDaVinci. Ако не искаш това, махни външните адреси на картинки преди конвертирането.',
            'Не поставяй поверителен HTML в писмо до поддръжката. Опиши проблема.',
          ],
        },
        {
          heading: 'Свързани инструменти',
          paragraphs: [
            'Word в PDF е по-добър, когато вече имаш .docx. Excel в PDF е по-добър за таблица. HTML в PDF е за код на страница.',
            'Ако HTML е скан, обвит в страница, OCR е инструментът, който чете картинката. Този инструмент чете текст, който вече е в HTML.',
          ],
        },
      ],
      faq: [
        { q: 'Мога ли да поставя адрес на сайт?', a: 'Не. Браузърът спира тази страница да тегли друг сайт. Запиши HTML или постави кода.' },
        { q: 'HTML в PDF качва ли файла ми?', a: 'Не. Файлът или поставеният код остава в браузъра. PDFDaVinci не го получава.' },
        { q: 'Текстът в PDF ще се маркира ли?', a: 'Да. Изображението показва подредбата, а отгоре стои невидим текстов слой, за да маркираш и търсиш думите.' },
        { q: 'Защо липсва картинка?', a: 'Картинката е била на друг сайт и онзи сайт не е позволил на браузъра да я прочете. Вградени картинки и картинки data: се рисуват със страницата.' },
        { q: 'PDF пази ли таблици и цветове?', a: 'Да. Конверторът снима подредената страница, затова стилизирана таблица, цветно заглавие и колони се виждат така, както браузърът ги е нарисувал.' },
        { q: 'Скриптовете пускат ли се?', a: 'Не. HTML се слага в изолирана рамка. Съдържание, което се появява само след скрипт, няма да се появи.' },
        { q: 'Мога ли да сменя полето?', a: 'Да. Задай полето в милиметри, преди да създадеш PDF.' },
      ],
    },
  },
};
