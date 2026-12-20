# Отчёт по заданию 043 — Страница «Transport międzynarodowy»

Статус: принято оркестратором.

Сделаны `transport-miedzynarodowy.html` и `en/transport-miedzynarodowy.html` строго по шаблону 042: тот же `<head>`, те же секции, классы и порядок, тот же скрипт загрузки шапки и подвала. `css/service.css` не менялся, ему ничего не понадобилось добавлять. Обе страницы проверены на 9 ширинах. Горизонтальной прокрутки нет. Неудачных и внешних запросов нет. Худший контраст текста на фото — 5,16:1 (подзаголовок, PL, 1024). axe-core нашёл только известную ошибку шапки `link-name` ×4.

## Изменения

### Новые файлы

- **`transport-miedzynarodowy.html`** (PL) и **`en/transport-miedzynarodowy.html`** (EN). Разметка у них одинаковая, отличаются только `lang`, тексты и пути `../`.
  - `<head>`: title «Transport międzynarodowy – Luklog» / «International transport – Luklog», description, keywords и три строки hreflang с адресами `https://luklog.pl/transport-miedzynarodowy.html` и `https://luklog.pl/en/transport-miedzynarodowy.html`. Строки на обеих страницах одинаковые.
  - Фото первого экрана: `media/service-miedzynarodowy-hero.webp`, `alt=""`, 1920×1080, `fetchpriority="high"`.
  - Фото в блоке 4: `media/service-miedzynarodowy.webp`, 1000×667 (настоящий размер файла, у krajowy 666), `loading="lazy"`.
  - Секции: первый экран → вступление → «Co obejmuje usługa» (6 карточек, без модификатора) → фото и «Jak pracujemy?» (4 шага) → синяя полоса → «Inne usługi».
  - В «Inne usługi» три карточки: Spedycja (`bi-diagram-3`), Transport krajowy (`bi-truck`), Logistyka (`bi-box-seam`). Описания взяты из глоссария без изменений.
- **`tasks/evidence/043-*`** — снимки и замеры, см. ниже.

### Изменённые файлы

- **`tasks/EN-GLOSSARY.md`** — в конец раздела «Страницы услуг» добавлен подраздел «043 — Transport międzynarodowy» (17 строк). Перед правкой файл перечитан. Пока я работал, задание 044 добавило свой подраздел «044 — Logistyka». Мой подраздел стоит после него, их строки не пересекаются.

Не менялись: `css/service.css`, шапка, подвал, главная и существующие страницы. Статус `tasks/043-service-miedzynarodowy.md` остался «Ожидает».

## Тексты

Факты взяты только с сайта:

- на рынке с 2017 года;
- «Przewozimy ładunki na terenie Unii Europejskiej i innych państw» (главная);
- транспорт drobnicowy и całopojazdowy (spedycja);
- ADR;
- помощь с процедурами и odprawą celną (about).

Нет цифр, списков стран, размера автопарка, сертификатов, сроков, страховок и гарантий. Таможня описана как помощь в организации в рамках заказа на перевозку: «pomagamy zorganizować odprawę celną w ramach zlecenia transportowego» / «we help arrange customs clearance as part of the transport order». О том, что Luklog — таможенное агентство, на странице не сказано. Обращение — «Państwo». Английский британский: *organise*, *lorries*, *enquiry*.

- **Первый экран.** «Organizujemy przewozy drogowe na terenie Unii Europejskiej i do innych państw – w eksporcie i w imporcie.» (104 знака, у krajowy 117) / «We organise road transport within the European Union and to other countries – for both export and import.»
- **Вступление.** «Przewozy drogowe przez granice» / «Road transport across borders»: UE и другие страны, постоянные направления экспорта и импорта и разовые заказы. С 2017 года. Планирование маршрута, документы и связь с клиентом, «są Państwo na bieżąco».
- **Карточки:**
  - Ładunki całopojazdowe i drobnicowe (`bi-boxes`);
  - Eksport i import (`bi-arrow-left-right`);
  - Dokumenty przewozowe, включая CMR (`bi-file-earmark-text`);
  - Odprawa celna (`bi-passport`);
  - Planowanie trasy: przejścia graniczne, przepisy w krajach, czas pracy kierowców (`bi-signpost-split`);
  - Ładunki ADR, по wcześniejszym uzgodnieniu (`bi-exclamation-triangle`).
- **Шаги.** Названия общие, из глоссария: Zapytanie / Oferta i dobór pojazdu / Realizacja / Dostawa. Тексты свои: в запросе — страна и адрес, вопрос о таможне; в предложении — маршрут и нужные документы; в пути — информируем о ходе, при изменениях сразу связываемся; в конце — подтверждение доставки.
- **Синяя полоса.** «Potrzebują Państwo transportu międzynarodowego?» / «Need international transport?». Текст под заголовком — общий, из глоссария.
- **alt фото блока.** «Dwie ciężarówki na autostradzie wśród zalesionych gór» / «Two lorries on a motorway among wooded mountains». Страна и место не названы (отчёт 041).
- **Повторы.** Совпадений с `transport-krajowy.html` дословно нет, кроме общих подписей. Это проверено сравнением всех текстовых узлов длиной от 25 знаков. Совпали только описания «Spedycja» и «Logistyka» в «Inne usługi» и общий текст синей полосы, они общие по глоссарию. В EN к ним добавляется заголовок «What the service includes».

## Фото первого экрана

`--service-hero-position` не задавался, точка кадрирования по умолчанию (`center`). На всех ширинах видны фура в центре, полосы автобана и лес справа. Небо почти целиком обрезано: первый экран ниже, чем 16:9.

Под подзаголовком на 1024–1440 под оверлеем проступает левый знак «130». Контраст это не ломает: худший пиксель 5,16. Смещение кадра его не убрало бы: знак стоит в левой трети кадра на той же высоте, что текст. Указатель «Hannover/Magdeburg» и надпись KRONE на этих размерах не читаются, номера тоже.

## Проверки

Headless Chrome, сервер `http://127.0.0.1:8765`, согласие cookie выставлено. Скрипт — `tasks/evidence/043-check.mjs.txt`: скрипт 042 плюс режим `layout` и подсчёт внешних запросов. Сводка — `tasks/evidence/043-checks.txt`.

- **Ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920.**
  - У обеих страниц `scrollWidth` равен ширине окна, элементов за краем 0.
  - Один `h1` на каждой ширине.
- **Запросы.** Неудачных (≥ 400 или ошибка сети) 0, внешних 0 — во всех прогонах (layout, contrast, a11y, shots).
- **Заголовки.** `h1` → 5 `h2` → 10 `h3` в `main`, без пропусков уровней. Ниже идут `h2` подвала.
- **Картинки.** Hero `alt=""`. У фото блока осмысленный alt, `loading="lazy"`, `width`/`height`. Иконки с `aria-hidden="true"`.
- **Контраст текста на фото** (метод 042: текст прозрачный, кнопка скрыта, снимок первого экрана, самый светлый пиксель под каждой строкой):
  - `h1` — от 7,25 до 10,19;
  - подзаголовок — от 5,16 (PL, 1024) до 9,05;
  - EN 1024 — 5,20, EN 1280 — 5,96;
  - на остальных ширинах ≥ 7,0.
  - Требование 4,5:1 выполнено на всех 9 ширинах обеих страниц.
- **axe-core 4.10.2** (1440): обе страницы — только `link-name` ×4 (пустые соцссылки шапки, известная проблема, как на krajowy и spedycja).
- **Переключатель языка.** PL → `/en/transport-miedzynarodowy.html`, EN → `/transport-miedzynarodowy.html`.
- **Шапка.**
  - На всех ширинах у кнопки «Usługi» / «Services» есть класс `is-current` и `font-weight: 700`. Для сравнения, на `about.html` — 600 и без класса.
  - Пункт «Transport międzynarodowy» / «International transport» имеет `aria-current="page"`.
- **Ссылки в `main`.**
  - Кнопки ведут на `contact.html`.
  - Карточки ведут на `spedycja.html`, `transport-krajowy.html` и `logistyka.html` в той же папке.
  - Все эти адреса и их `en/`-версии отдают 200. `logistyka.html` уже создана заданием 044.

## Снимки (`tasks/evidence/`)

- `043-transport-miedzynarodowy-390.png`, `043-transport-miedzynarodowy-1440.png`
- `043-en_transport-miedzynarodowy-390.png`, `043-en_transport-miedzynarodowy-1440.png`
- `043-checks.txt`, `043-check.mjs.txt`

Снимки полностраничные. Перед ними скрипт прокручивает страницу и переключает незагруженные lazy-картинки на `eager`. После этого на всех четырёх снимках все картинки загружены (`complete=true`). На PL 390 фото блока само от прокрутки не загрузилось, его догрузило переключение на `eager`. Это то же поведение, что в 042. На странице это не ошибка.

## Ограничения и замечания

- **Раскладка блока 4.** Сначала я поставил `service-split--reverse` для разнообразия. Потом увидел, что 044 уже использует этот модификатор на `logistyka.html`, и вернул вариант по умолчанию (фото слева), как у krajowy. Если оркестратор хочет чередование, модификатор можно поставить здесь, а у 044 убрать: это одна правка класса.
- **Шаги — общие названия.** Отдельного шага про документы и таможню нет, это описано внутри шагов 1–3. Так названия шагов совпадают с глоссарием и с krajowy.
- **Подзаголовок на 1024.** Контраст 5,16–5,20 — самое низкое значение, но запас до 4,5 есть. Без правки CSS поднять его можно только более плотным оверлеем.
- **Фото.** Одно разрешение, без `srcset`, как в 042. Hero весит 237 КБ, на телефоне это заметнее, чем у krajowy (105 КБ). Уменьшенные копии можно сделать отдельной задачей.
- **Глоссарий.** Подраздел добавлен по указанию задания. Строки 044 стоят перед моими, порядок можно поменять при приёмке.
