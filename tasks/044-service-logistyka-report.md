# Отчёт по заданию 044 — Страница «Logistyka»

Статус: принято оркестратором.

Сделаны страницы `logistyka.html` и `en/logistyka.html` по шаблону из 042. Разметка, классы и порядок секций те же, что у `transport-krajowy.html`. Единственное отличие в структуре — модификатор `service-split--reverse` в блоке «Jak pracujemy?», шаблон его предусматривает. Обе страницы проверены на 9 ширинах. Горизонтальной прокрутки нет, внешних запросов и ошибок загрузки нет. Контраст белого текста на фото не ниже 5,49:1 по самому светлому пикселю. axe-core нашёл только известную ошибку шапки `link-name` ×4. `css/service.css`, шапка, подвал, главная и существующие страницы не менялись.

## Изменения

### Новые файлы

- **`logistyka.html`** (PL) и **`en/logistyka.html`** (EN).
  - `<head>` как у шаблона: title «Logistyka – Luklog» / «Logistics – Luklog», description, keywords, три строки hreflang с адресами `https://luklog.pl/logistyka.html` и `https://luklog.pl/en/logistyka.html`.
  - Фото: `media/service-logistyka-hero.webp` (первый экран) и `media/service-logistyka.webp` (блок 4, 1000×665 — в `width`/`height` вписан настоящий размер).
  - На секции первого экрана задано `style="--service-hero-position: 70% 50%"`, см. «Фото».
- **`tasks/evidence/044-*`** — снимки и замеры, см. ниже.

### Изменённые файлы

- **`tasks/EN-GLOSSARY.md`** — в конец раздела «Страницы услуг» (он последний в файле) добавлен подраздел «044 — Logistyka»: заголовки страницы, шаги 2–3, вопрос синей полосы, названия карточек и новые термины (*means of transport*, *sender / carrier / recipient*, *service provider*, *ongoing transport support* и др.). Файл перечитан непосредственно перед правкой. Остальные строки не менялись.

## Страница

| № | Секция | PL | EN |
| --- | --- | --- | --- |
| 1 | Первый экран | «Logistyka» + «Planujemy i koordynujemy przewozy Państwa towarów – od doboru pojazdu i trasy aż po potwierdzenie dostawy.» | «Logistics» + «We plan and coordinate the transport of your goods – from choosing the vehicle and route to confirming delivery.» |
| 2 | Вступление | «Kontrola nad całym łańcuchem dostaw», 2 абзаца | «Control of the entire supply chain» |
| 3 | Co obejmuje usługa | 6 карточек | 6 cards |
| 4 | Jak pracujemy? | фото справа (`--reverse`), 4 шага | |
| 5 | Синяя полоса | «Szukają Państwo partnera w logistyce?» + общий текст из глоссария | «Looking for a logistics partner?» |
| 6 | Inne usługi | Spedycja, Transport krajowy, Transport międzynarodowy | Freight forwarding, Domestic transport, International transport |

Карточки блока 3 (иконка — заголовок):

- `bi-clipboard-check` — Planowanie przewozów / Transport planning;
- `bi-signpost-split` — Dobór pojazdu i trasy / Choosing the vehicle and route;
- `bi-calendar-week` — Koordynacja terminów / Coordinating dates;
- `bi-intersect` — Jeden proces zamiast wielu zleceń / One process instead of many orders (transport krajowy, międzynarodowy i spedycja w jednej całości);
- `bi-person-check` — Jedna osoba kontaktowa / One contact person;
- `bi-chat-dots` — Informacja w trakcie przewozu / Information during transit.

Шаги: Zapytanie → Plan i oferta → Koordynacja → Dostawa (EN: Enquiry → Plan and quote → Coordination → Delivery). «Zapytanie / Dostawa» — общие подписи из глоссария, «Plan i oferta» и «Koordynacja» — новые, потому что у логистики шаг 2 — это план перевозки, а не только выбор машины.

Иконки «Inne usługi» по глоссарию: `bi-diagram-3`, `bi-truck`, `bi-globe-europe-africa`. Описания карточек взяты из глоссария дословно.

## Тексты

- **Опора на сайт.** «Kontrola logistyki oraz całego łańcucha dostaw do Państwa przedsiębiorstwa» — из карточки главной (на главной опечатка «łańcuchu», здесь правильная форма). «Mniej pracy administracyjnej» — из `about.html#logist` («zmniejszenie operacji administracyjnych» / «less administrative work»). «Na rynku od 2017 roku». «Dobieramy transport i drogę» — из «Jak pracujemy?» на главной.
- **Чего нет.** Склады, хранение, упаковка, таможня, IT-системы и трекинг, цифры, сертификаты, сроки, гарантии, страховка. Формулировки мягкие: «zgodnie z ustaleniami», «wspólnie ustalamy dalsze kroki».
- **Повторы с krajowy.** Совпадают дословно только общие подписи из глоссария («Co obejmuje usługa», «Jak pracujemy?», описания карточек «Inne usługi», текст синей полосы, названия услуг). Проверено сравнением всех текстовых узлов длиннее 15 символов.
- **Язык.** Обращение «Państwo». Английский — британский (*organise*, *well-organised*, *enquiry*), заголовки в предложном регистре. *zlecenie* → *order*, как в глоссарии.

## Фото

- **Первый экран.** Вид сверху на распределительный центр. `alt=""`, `fetchpriority="high"`, без `loading="lazy"`.
- **Точка кадрирования `70% 50%`.** По умолчанию (`center`) на узких экранах ряд полуприцепов уходил за правый край. С `70% 50%` он попадает в кадр под текстом. С 992px и шире фото кадрируется по высоте, и горизонтальная точка ни на что не влияет: на 1440 ряд прицепов и так справа от текста.
- **Блок 4.** alt «Wysokie regały z towarem na paletach w hali magazynowej» / «Tall racks with goods on pallets in a warehouse hall». Это нейтральное описание: не «наш склад» и без страны.

## Проверки

Headless Chrome, сервер `http://127.0.0.1:8765`, согласие cookie принято. Скрипт — `tasks/evidence/044-check.mjs.txt` (скрипт 042 с путями 044 и новым режимом `widths`), результаты — `tasks/evidence/044-checks.txt`.

- **Ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920** (`widths`). У обеих страниц на всех ширинах `scrollWidth` равен ширине окна, элементов за краем 0. Один `h1`, пропусков уровней заголовков 0, картинок без `alt` 0. Внешних запросов 0: 21–23 запроса, все на `127.0.0.1`. Неудачных запросов 0 во всех прогонах.
- **Контраст текста на фото** (тем же методом, что в 042: текст прозрачный, кнопка скрыта, снимок первого экрана, худший пиксель под каждой строкой):
  - `h1` — от 9,29 до 9,82;
  - подзаголовок — от 5,49 (PL, 1024) и 5,65 (EN, 1024) до 9,0. На остальных ширинах не ниже 7,1.
  - Требование 4,5:1 выполнено на всех 9 ширинах обеих страниц. Замеры сделаны после того, как задана точка кадрирования. До неё результат почти такой же (минимум тот же, 5,49).
- **Заголовки.** `h1` → 5 `h2` → 10 `h3` в `main`, затем 2 `h2` подвала. EN — так же.
- **Картинки.** У первого экрана `alt=""` + `width`/`height` + `fetchpriority="high"`. У фото блока осмысленный alt, `width="1000" height="665"`, `loading="lazy"`, `decoding="async"`. Иконки с `aria-hidden="true"`, «Czytaj więcej» скрыто от скринридеров.
- **axe-core 4.10.2** (1440): обе страницы — только `link-name` ×4 (пустые соцссылки шапки, известная проблема, как в 042).
- **Переключатель языка.** На обеих страницах: Polski → `/logistyka.html`, English → `/en/logistyka.html`.
- **hreflang.** pl/en/x-default одинаковые на обеих страницах.
- **Шапка.** `aria-current="page"` стоит у пункта «Logistyka» / «Logistics». Кнопка «Usługi» / «Services» имеет класс `is-current`, `font-weight: 700`.
- **Ссылки в `main`.** Кнопки ведут на `contact.html` (в `en/` — на `en/contact.html`). «Inne usługi» ведут на `spedycja.html`, `transport-krajowy.html`, `transport-miedzynarodowy.html` в той же папке.

## Снимки (`tasks/evidence/`)

Полностраничные, с принятым согласием cookie:

- `044-logistyka-390.png`, `044-logistyka-1440.png`
- `044-en_logistyka-390.png`, `044-en_logistyka-1440.png`
- `044-checks.txt`, `044-check.mjs.txt`

Перед снимком скрипт прокручивает страницу и переключает незагруженные lazy-картинки на `eager`. На PL 390 фото блока 4 после прокрутки ещё не загрузилось и было догружено так; на снимках фото есть везде.

## Ограничения и замечания

- **`transport-miedzynarodowy.html`.** Её одновременно делает задание 043. На момент проверки этой страницы ещё не было, поэтому переход по ссылке из «Inne usługi» давал бы 404. При загрузке `logistyka.html` она не запрашивается, в проверках ошибок нет.
- **Склады на `about.html`.** В разделе `#logist` написано: «Udzielamy pomocy na każdym etapie transportu — od pakowania przez magazynowanie po procedury celne». По заданию склады, упаковку и таможню на новой странице я не упоминал. Если компания действительно оказывает эти услуги, можно добавить карточку — нужно подтверждение пользователя.
- **Фото склада в блоке 4.** Оно иллюстративное: в alt нет слов «nasz» или «Luklog», но посетитель всё равно может понять его как собственный склад. Если это нежелательно, его стоит заменить, например, на фото погрузки.
- **Первый экран на узких экранах.** Оверлей там плотный, как в 042, поэтому фото видно слабо.
- **`srcset` нет.** Как и в 042, есть только по одному размеру каждого файла.
- **Глоссарий.** Подраздел «044 — Logistyka» добавлен в конец файла. Задание 043 может добавить свой подраздел после него, файл я перечитал непосредственно перед правкой.
- Статус `tasks/044-service-logistyka.md` не менялся («Ожидает»). Git-команды, меняющие дерево, не запускались. Сервер :8765 не останавливался. Chrome запускался скриптами и завершался ими сам.

## Дополнение оркестратора (2026-12-20)

По решению пользователя на страницу добавлена карточка «Pakowanie i magazynowanie» / «Packing and warehousing» (основание — текст `about.html#logist`: «od pakowania przez magazynowanie po procedury celne»). Чтобы сетка осталась 3×2, карточки «Jeden proces zamiast wielu zleceń» и «Jedna osoba kontaktowa» объединены в «Jeden proces, jedna osoba kontaktowa». В описание для поисковиков добавлено «pakowanie i magazynowanie». Проверено: 9 ширин, обе версии — без горизонтальной прокрутки, внешних и неудачных запросов.
