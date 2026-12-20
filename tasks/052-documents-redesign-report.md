# Отчёт по заданию 052 — «Dokumenty» в фирменном стиле

Статус: принято оркестратором.

Страницы `documents.html` и `en/documents.html` переделаны по шаблону страниц услуг (042–049). Имена файлов прежние. `css/service.css` и `css/company.css` подключены и не менялись, своё — в переписанном `css/documents.css`. Фото первого экрана — новый файл `media/documents-hero.webp`, производная копия `doc.webp` (прежний фон этой страницы). PDF в `docs/` не менялись: SHA-256 совпадают с записанными в 026.

Итог проверок:

- 9 ширин, обе страницы: горизонтальной прокрутки нет, элементов за краем 0;
- 0 внешних и 0 неудачных запросов;
- один `h1`, пропусков уровней нет;
- axe — только известный `link-name` ×4 (пустые соцссылки шапки);
- худший контраст текста на фото — **7,05:1** (EN, 1024);
- все три PDF отдаются с кодом 200 по путям из обеих версий.

## Изменения

### Изменённые файлы

- **`documents.html`**, **`en/documents.html`** — переписаны по шаблону, разметка одинаковая. LF, без перевода строки в конце файла, как было (проверено `file` и `xxd` до и после).
  - `<head>`: `css/service.css` + `css/company.css` + `css/documents.css`. Title и description — из 048 без изменений. hreflang без изменений.
  - Скрипт как на страницах услуг: jQuery внизу страницы, `.load("header.html")` / `.load("footer.html")`. `mdb.min.js` на этой странице не было и нет. jQuery перенесён из `<head>` вниз.
- **`css/documents.css`** — переписан, 132 строки. Старые правила (`.welcome-*`, `.document-box`, `.document-container`, `.tabs-title`) больше не используются ни одной страницей, поэтому удалены. Новые классы `.documents-list` и `.documents-card*`.
- **`tasks/EN-GLOSSARY.md`** — подраздел «### 052 — Dokumenty» (14 строк таблицы) в конце файла. Файл перечитан непосредственно перед правкой, остальные разделы не тронуты.
- **`media/CREDITS.md`** — раздел «## 052 — Dokumenty (documents page)»: откуда взят файл и как обработан.

### Новые файлы

- **`media/documents-hero.webp`** — 1920×1080, 72 478 Б, q85.
- **`tasks/evidence/052-*`** — снимки, сравнение качества, замеры, скрипты.

### Что не менялось

- `css/service.css`, `css/company.css`, шапка, подвал, `docs/*.pdf`, `media/doc.webp`.
- Файлы заданий 050 и 051 (`index.html`, `contact.html` и их EN-версии).

## Структура страницы

| № | Секция | Разметка | Фон |
| --- | --- | --- | --- |
| 1 | Первый экран: `h1` «Dokumenty», подзаголовок, «Skontaktuj się» | `section.service-hero` (`--service-hero-position: 85% 70%`) | фото + оверлей из `service.css` |
| 2 | «Dokumenty do pobrania»: вводная фраза + 3 карточки | `.service-features__head` + `ul.documents-list` → `li.documents-card` × 3 | светлый |
| 3 | Синяя полоса «Mają Państwo pytania?» | `section.service-cta` | синий |
| 4 | «Dane firmy»: текст и ссылка «Więcej o firmie», `<dl>` с данными | `.company-data` (классы `company.css`, как на `about.html`) | светлый |

Синяя полоса стоит перед «Dane firmy», а не последней, как в 049: иначе она сливается с синим подвалом.

Заголовки: `h1` → `h2` «Dokumenty do pobrania» → 3 × `h3` (карточки) → `h2` полосы → `h2` «Dane firmy», затем 2 `h2` подвала.

### Карточка документа

```html
<li class="documents-card">
  <i class="bi bi-file-earmark-pdf documents-card__icon" aria-hidden="true"></i>
  <h3 class="documents-card__title">Licencja transportowa</h3>
  <p class="documents-card__text">…</p>
  <a class="documents-card__link" href="docs/licencje.pdf" download="LUKLOG_licencje.pdf" type="application/pdf">
    <i class="bi bi-download" aria-hidden="true"></i><span>Pobierz PDF<span class="visually-hidden">: Licencja transportowa</span></span>
    <span class="documents-card__size">(6,8 MB)</span></a>
</li>
```

- Видимая подпись ссылки — «Pobierz PDF (41 KB)». Имя для экранного диктора включает название документа: «Pobierz PDF: Informacja z KRS (41 KB)». Видимая подпись стоит в начале имени, как требует правило «label in name».
- Раскладка: до 575px — одна колонка, иконка сверху. 576–991px — одна карточка в ряд, иконка слева. С 992px — три карточки в ряд, кнопки выровнены по низу: строка текста растягивается (`grid-template-rows: auto auto 1fr auto`).
- Карточка выглядит так же, как блок «Dane firmy» и карточки услуг: рамка `#BDBDBD`, синяя полоса сверху, синяя черта 60px под иконкой. Кнопка тёмно-синяя `#003366`, размер файла светлее (`#dce6f0`; axe нарушений контраста не нашёл).
- Порядок карточек: KRS, REGON, лицензия. Так же они перечислены в description 048 и в тексте «Dane firmy» на `about.html`. На прежней странице первым был REGON.
- Имена файлов в атрибуте `download` прежние: `KRS.pdf`, `REGON.pdf`, `LUKLOG_licencje.pdf`.

### Как заменить лицензию

Лицензия — одна карточка с одной ссылкой. Номера, дат и срока действия в тексте нет. Над карточкой в обеих версиях стоит комментарий `<!-- Licence card: to swap the licence, replace docs/licencje.pdf and update the file size shown below. -->`.

Варианты:

- **Новый файл под тем же именем** `docs/licencje.pdf`. Менять нужно только размер в `.documents-card__size` на двух страницах: «(6,8 MB)» в PL и «(6.8 MB)» в EN.
- **Файл под другим именем.** Тогда ещё `href` в двух местах (`docs/…` и `../docs/…`) и при желании `download`.

Если в новом документе не «przewóz drogowy rzeczy», нужно поправить одно предложение в карточке. Description 048 («licencje transportowe») и текст «Dane firmy» на `about.html` написаны в общем виде, их менять не придётся.

## Тексты

Факты взяты из PDF (первые страницы отрисованы через `sips`, как в 048) и со страниц сайта. Новых фактов, номеров и сроков нет.

| Блок | PL | EN |
| --- | --- | --- |
| Подзаголовок | Dokumenty rejestrowe LUKLOG Sp. z o.o. oraz licencja transportowa do pobrania w formacie PDF. | Registration documents of LUKLOG Sp. z o.o. and our transport licence, available to download as PDF files. |
| Вводная фраза | Przedstawiamy dokumentację dotyczącą naszej firmy. Wszystkie pliki są w formacie PDF. | We present the documentation concerning our company. All files are PDF documents in Polish. |
| KRS | **Informacja z KRS** — Informacja odpowiadająca odpisowi aktualnemu z Rejestru Przedsiębiorców Krajowego Rejestru Sądowego. | **Information from the KRS** — Information corresponding to the current extract from the Register of Entrepreneurs of the National Court Register (KRS). |
| REGON | **Dane z rejestru REGON** — Dane z wpisu naszej spółki w rejestrze REGON prowadzonym przez Główny Urząd Statystyczny. | **REGON data** — Data from our company’s entry in the REGON register kept by Statistics Poland (GUS). |
| Лицензия | **Licencja transportowa** — Dokument uprawniający do wykonywania zarobkowego przewozu drogowego rzeczy. | **Transport licence** — A document authorising the commercial carriage of goods by road. |
| Синяя полоса | Mają Państwo pytania? / Prosimy o kontakt – chętnie odpowiemy na pytania dotyczące naszej firmy i współpracy. | Do you have any questions? / Get in touch – we will be happy to answer questions about our company and working with us. |
| Dane firmy | Podstawowe dane rejestrowe naszej spółki. Pełne informacje znajdą Państwo w dokumentach powyżej. + ссылка «Więcej o firmie» → `about.html`; `<dl>` как на `about.html` | The main registration details of our company. You will find full information in the documents above. + «More about the company»; `<dl>` как на `en/about.html` |

Откуда тексты карточек:

- KRS — заголовок PDF: «Informacja odpowiadająca odpisowi aktualnemu z Rejestru Przedsiębiorców».
- REGON — шапка PDF: «Dane z wpisu w rejestrze REGON», логотип и база Głównego Urzędu Statystycznego.
- Лицензия — общее описание. Нынешний PDF — лицензия на «międzynarodowy zarobkowy przewóz drogowy rzeczy». Слово «międzynarodowy» не взято, чтобы текст подходил и к будущему документу.

Прочее:

- **Убрано «(Kliknij plik, aby pobrać)».** Теперь в каждой карточке есть кнопка «Pobierz PDF». Вместо этой фразы — «Wszystkie pliki są w formacie PDF.»
- **Пометка «на польском» в EN:**
  - видимая — во вводной фразе («All files are PDF documents in Polish.»);
  - скрытая — в имени каждой ссылки («…, in Polish»);
  - у ссылок `hreflang="pl"`, как в 033.
- **«Sp.&nbsp;z&nbsp;o.o.»** в подзаголовке — с неразрывными пробелами. Иначе на 390 строка рвалась на «Sp. z / o.o.».
- **Размеры файлов** посчитаны по `stat`, единицы десятичные (1 KB = 1000 Б, как в Finder): `krs.pdf` 41 357 Б → «41 KB», `regon.pdf` 273 212 Б → «273 KB», `licencje.pdf` 6 821 546 Б → «6,8 MB» / «6.8 MB». В двоичных единицах было бы 40 / 267 KiB / 6,5 MiB.
- **Description и title** — из 048 без изменений. В description стоит «licencje transportowe» во множественном числе, на странице — «Licencja transportowa». Это общая формулировка, противоречия нет.
- Новые фразы и термины записаны в глоссарий («### 052 — Dokumenty»).

## Фото

- Источник — `media/doc.webp` (7336×1896, прежний фон первого экрана этой страницы): рука с ручкой пишет на листе бумаги. Текст на бумаге не читается, лиц и логотипов нет.
- Из него сделан `documents-hero.webp`:
  - вырезано 3371×1896 (16:9) с x=0, y=0, уменьшено до 1920×1080;
  - в кадре слева тёмный стол (под текстом), справа рука с ручкой, вторая рука не попадает;
  - точка кадрирования `85% 70%`: на узких экранах видна ручка, на широких — кончик пера.
- Пробовался вариант с x=500. В нём справа появляется край второй руки, отброшен.
- **Качество** (фрагмент 500×400 1:1 у кончика ручки, `tasks/evidence/052-quality-hero.png`): q70 36 446 Б, q75 39 706 Б, q80 53 592 Б, q85 72 478 Б, q90 112 684 Б. На q75 пропадает зерно на коже и бумаге, на q85 фрагмент глазом не отличается от исходника. Выбран q85, файл и так небольшой.
- Кодирование: `cwebp -m 6 -sharp_yuv -metadata none`, как в 041. Файл декодируется, сервер отдаёт 200.
- Новых стоковых фото нет.

## Проверки

Headless Chrome, сервер `http://127.0.0.1:8765`, согласие cookie выставлено. Скрипты:

- `tasks/evidence/052-check.mjs.txt` — скрипт 049 с путями 052;
- `tasks/evidence/052-interact.mjs.txt` — меню и ошибки JS.

Сводка — `tasks/evidence/052-checks.txt`, все прогоны на финальной версии.

- **Ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920**, обе страницы (18 из 18):
  - `scrollWidth` равен ширине окна, элементов за краем 0;
  - один `h1`, пропусков уровней 0;
  - картинок без `alt` 0;
  - внешних запросов 0 (21–24 запроса, все на `127.0.0.1`);
  - неудачных запросов 0.
- **Контраст текста на фото** (метод 042: текст прозрачный, кнопка скрыта, самый светлый пиксель под каждой строкой):
  - `h1` — от 9,14 до 12,03;
  - подзаголовок — от **7,05** (EN, 1024) до 9,04.
  - Требование 4,5:1 выполнено с запасом на всех 9 ширинах обеих страниц.
- **axe-core 4.10.2** (1440): обе страницы — только `link-name` ×4 (пустые соцссылки шапки, известная проблема). `color-contrast` без нарушений, в том числе размер файла на синей кнопке.
- **Ссылки в `main`** (доступные имена):
  - PL: «Pobierz PDF: Informacja z KRS (41 KB)» → `docs/krs.pdf`, «… Dane z rejestru REGON (273 KB)» → `docs/regon.pdf`, «… Licencja transportowa (6,8 MB)» → `docs/licencje.pdf`;
  - EN: «Download PDF: Information from the KRS, in Polish (41 KB)» и т. д. → `../docs/*.pdf`;
  - две кнопки «Skontaktuj się / Contact us» → `contact.html`, «Więcej o firmie / More about the company» → `about.html` в той же папке.
- **PDF.** `curl` по `/docs/X.pdf` и `/en/../docs/X.pdf` (`--path-as-is`) — 200, `application/pdf`, длины 41 357 / 273 212 / 6 821 546 Б для всех трёх. SHA-256 совпадают с 026: файлы не менялись.
- **Картинки.** Hero: `alt=""`, `width`/`height`, `fetchpriority="high"`, без lazy. Иконки Bootstrap с `aria-hidden="true"`.
- **Переключатель языка.** На обеих страницах: Polski → `/documents.html`, English → `/en/documents.html`. hreflang pl/en/x-default одинаковые.
- **Меню.** В шапке у «Dokumenty» / «Documents» стоит `aria-current="page"`. На 390 гамбургер, «Usługi» и меню языка открываются и закрываются, ошибок JS 0.
- **Окончания строк.** `documents.html`, `en/documents.html`, `css/documents.css`, `EN-GLOSSARY.md`, `CREDITS.md` — LF, CR нет. У двух HTML нет перевода строки в конце файла, как было. `file` пишет «with very long lines» из-за строк ссылок (311/336 символов), как и у `logistyka.html`.

## Снимки (`tasks/evidence/`)

Полностраничные, согласие cookie принято:

- до: `052-before-documents-390.png`, `052-before-documents-1440.png`, `052-before-en_documents-390.png`, `052-before-en_documents-1440.png`;
- после: `052-after-documents-390.png`, `052-after-documents-1440.png`, `052-after-en_documents-390.png`, `052-after-en_documents-1440.png`, а также `052-after-en_documents-768.png` (раскладка карточек на планшете);
- `052-quality-hero.png` — сравнение качества;
- `052-checks.txt`, `052-check.mjs.txt`, `052-interact.mjs.txt`.

На всех снимках все картинки загружены (`complete=true`). Lazy-картинок на странице нет.

## Ограничения и замечания

- **Лицензия устарела.** Нынешний `licencje.pdf` выдан индивидуальному предпринимателю, срок действия до 05.06.2024 (см. 048). Файл не менялся, на странице дат нет. После того как пользователь пришлёт новый файл, нужно обновить размер в карточке (см. «Как заменить лицензию»).
- **Размер файла записан вручную.** При замене любого PDF подпись сама не обновится.
- **Неиспользуемые файлы.** Можно удалить отдельной задачей: `media/doc.webp` (исходник нового файла) и `media/carbon_document-download.svg`. Ни одна страница их больше не подключает (проверено `grep` по html/css/js).
- **Источник `doc.webp` в проекте не записан.** Отмечено в `CREDITS.md`, как в 047 и 049.
- **Кнопка первого экрана** — «Skontaktuj się», как на всех страницах шаблона. Ссылки «к документам» нет: на 390 карточки начинаются сразу под первым экраном.
- **`srcset` нет**, как у страниц услуг. Hero весит 72 КБ.
- Статус `tasks/052-documents-redesign.md` не менялся («Ожидает»).
- Git-команды, меняющие дерево, не запускались. Сервер :8765 не останавливался. Все запущенные мной headless Chrome завершены: в `ps` нет процессов с профилями из `scratchpad/052/`.
