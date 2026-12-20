# Отчёт по заданию 042 — Страница «Transport krajowy» и общий шаблон страниц услуг

Статус: принято оркестратором.



Сделаны страницы `transport-krajowy.html` и `en/transport-krajowy.html` и общий стиль `css/service.css` для трёх страниц услуг. Порядок блоков на странице:

1. Первый экран: фото, синий оверлей, `h1`, подзаголовок и кнопка «Skontaktuj się».
2. Вступление.
3. «Co obejmuje usługa»: шесть карточек с Bootstrap Icons.
4. Фото и шаги «Jak pracujemy?».
5. Синяя полоса с призывом и кнопкой на `contact.html`.
6. «Inne usługi»: три карточки-ссылки.

Фото первого экрана — это элемент `<img>`, а не фон из CSS. Поэтому 043–044 ничего не меняют в `css/service.css`: у них другие файлы картинок и тексты. Обе страницы проверены на 9 ширинах. Горизонтальной прокрутки нет, внешних запросов и ошибок загрузки нет. Контраст белого текста на фото — не ниже 5,66:1 по самому светлому пикселю. axe-core нашёл только известную ошибку шапки `link-name` ×4. Существующие страницы, шапка, подвал и главная не менялись.

## Изменения

### Новые файлы

- **`css/service.css`** (≈ 9 КБ). Общий стиль страниц услуг, без картинок: все `url()` остаются в HTML. Шрифт Raleway, цвет `#003366`, карточки — как на главной (рамка `#BDBDBD`, радиус 4px, синяя черта 60px под иконкой).
- **`transport-krajowy.html`** (PL), **`en/transport-krajowy.html`** (EN). Имена файлов одинаковые, разметка и классы тоже, отличаются только тексты и пути `../`.
  - `<head>` сделан по образцу `spedycja.html`: title, description, keywords, три строки hreflang с адресами `https://luklog.pl/…`, favicon, локальные `vendor/fonts/raleway.css`, Bootstrap Icons и Bootstrap. `css/about.css` не подключается: шрифт `body` задан в `service.css`.
  - Внизу — тот же скрипт, что на spedycja: jQuery, mdb, `$("#header").load("header.html")` и `$("#footer").load("footer.html")`.
- **`tasks/evidence/042-*`** — снимки и замеры, см. ниже.

### Изменённые файлы

- **`tasks/EN-GLOSSARY.md`** — в конец добавлен раздел «Страницы услуг (задания 042–044)» с двумя таблицами: общие подписи страниц услуг и термины перевозок (FTL/LTL, dyspozytor, naczepa, wycena и т. п.). Остальные разделы не менялись.

Не менялись `header.html`, `en/header.html` и `css/header.css` (их правит 045), а также главная и все существующие страницы.

## Шаблон для 043–044

### Что скопировать

Скопировать `transport-krajowy.html` в `transport-miedzynarodowy.html` / `logistyka.html` и `en/transport-krajowy.html` в `en/…` с тем же именем. В `<head>` поменять `title`, `description`, `keywords` и адреса в трёх строках hreflang. `css/service.css` подключается как есть: `css/service.css` в корне, `../css/service.css` в `en/`.

### Структура `<main class="service-page">`

| № | Секция | Разметка и классы | Что менять |
| --- | --- | --- | --- |
| 1 | Первый экран | `section.service-hero` → `img.service-hero__img` → `.container-xl.service-hero__content` → `.service-hero__inner` → `h1.service-hero__title#service-title`, `p.service-hero__lead`, `a.btn.btn-light.btn-lg[href=contact.html]` | файл фото, `h1`, подзаголовок (1–2 предложения, не длиннее, чем у krajowy) |
| 2 | Вступление | `section.service-section.service-section--white` → `.container-xl` → `.service-intro` → `h2.service-title`, 1–2 `p.service-text` | заголовок и абзацы |
| 3 | Что входит в услугу | `section.service-section.service-section--light` → `.service-features__head` (`h2.service-title`, `p.service-text`) → `ul.service-features__grid` → `li.service-feature` × 4–6: `i.bi.bi-….service-feature__icon[aria-hidden=true]`, `h3.service-feature__title`, `p.service-feature__text` | иконки, пункты; при **4** пунктах добавить к `ul` класс `service-features__grid--four` (сетка 2×2, а с 1200px — 4 в ряд); 3 и 6 пунктов работают без модификатора, 5 оставят одну пустую ячейку |
| 4 | Фото и «Jak pracujemy?» | `section.service-section.service-section--white` → `.service-split` → `.service-split__media` (`img.service-split__img`) + `.service-split__body` (`h2.service-title`, `p.service-text`, `ol.service-steps` → `li.service-step` × 3–5: `h3.service-step__title`, `p.service-step__text`) | фото и alt, шаги; модификатор `service-split--reverse` ставит фото справа (с 992px), например для разнообразия на одной из страниц |
| 5 | Призыв | `section.service-cta` → `.container-xl.service-cta__inner` → `div` (`h2.service-cta__title`, `p.service-cta__text`) + `a.btn.btn-light.btn-lg[href=contact.html]` | вопрос в заголовке под услугу, текст |
| 6 | Другие услуги | `section.service-section.service-section--light` → `h2.service-title` «Inne usługi / Other services» → `ul.service-links` → 3 × `li` → `a.service-link[href]`: `i.bi.….service-link__icon[aria-hidden]`, `span.service-link__title`, `span.service-link__text`, `span.service-link__more[aria-hidden=true]` «Czytaj więcej <i class="bi bi-arrow-right">» | три **других** услуги, без текущей страницы |

Порядок заголовков: один `h1` в первом экране, `h2` у каждой секции, `h3` у карточек и шагов. Ниже идут `h2` подвала.

### Как задать фото

- **Первый экран:**

  ```html
  <img class="service-hero__img" src="media/service-miedzynarodowy-hero.webp" alt="" width="1920" height="1080" fetchpriority="high" decoding="async">
  ```

  - В `en/` путь `../media/…`.
  - Фото декоративное, поэтому `alt=""`. Без `loading="lazy"`: это первый экран.
  - Фото обрезается через `object-fit: cover`. Если важная часть кадра уезжает, точку кадрирования можно задать на секции: `<section class="service-hero" style="--service-hero-position: 70% 50%" …>`. По умолчанию `center`. В переменной только проценты или ключевые слова, без `url()`.
- **Фото в блоке 4:**

  ```html
  <img class="service-split__img" src="media/service-….webp" alt="…" width="1000" height="666" loading="lazy" decoding="async">
  ```

  - alt осмысленный, без названия страны (см. отчёт 041).
  - Если у файла другой размер, вписать настоящие `width`/`height`.
- **Почему не CSS-переменная с `url()`.** Проверено в Chrome 159 на тестовой паре страниц (корень и `en/`). Если в `style` страницы задать `--img: url('media/x.png')`, а использовать её через `background-image: var(--img)` в `css/service.css`, адрес считается от **таблицы стилей**: `css/media/x.png`, файл не найден. На странице в `en/` путь `../media/x.png` случайно попадает в нужный файл. Firefox по спецификации считает такой адрес от места, где объявлена переменная, то есть от страницы. Получается, что одна и та же запись в разных браузерах и папках даёт разные адреса. `<img>` этой проблемы не имеет, плюс у него есть `width`/`height` и `fetchpriority`.

### Что должно остаться одинаковым на всех страницах услуг

- Подключение файлов в `<head>` и скрипт загрузки шапки и подвала.
- Классы и порядок секций.
- Кнопки «Skontaktuj się» / «Contact us» на `contact.html` в первом экране и в синей полосе.
- Подписи «Co obejmuje usługa», «Jak pracujemy?», «Inne usługi», «Czytaj więcej» и их английские версии (глоссарий, раздел «Страницы услуг»).
- Описания карточек в «Inne usługi» для каждой услуги. Их взять из глоссария, чтобы на трёх страницах они совпадали.
- Иконки в «Inne usługi»: Spedycja — `bi-diagram-3`, Transport krajowy — `bi-truck`, Transport międzynarodowy — `bi-globe-europe-africa`, Logistyka — `bi-box-seam`.
- Оверлей первого экрана задан в CSS. Он плотный слева (0,94 → 0,86 до 40 %, 0,5 на 65 %, 0,12 у правого края), а до 991px плотный по всей ширине (0,92 → 0,76). Он рассчитан на светлые фото. После замены фото контраст всё равно надо измерить: на 1024px подзаголовок доходит до ~58 % ширины.

### Что менять

Тексты всех секций, иконки карточек, фото и alt, вопрос в синей полосе. Набор ссылок «Inne usługi» зависит от страницы: для 043 — Spedycja, Transport krajowy, Logistyka; для 044 — Spedycja, Transport krajowy, Transport międzynarodowy.

## Тексты

Факты взяты только с сайта:

- на рынке с 2017 года;
- перевозки «drobnicowe i całopojazdowe w skali krajowej» (spedycja);
- грузы ADR по правилам ADR;
- организация транспорта;
- контакт.

Нет цифр, размера автопарка, сертификатов, сроков, страховок и гарантий. Формулировки мягкие: «po wcześniejszym uzgodnieniu», «ustalamy razem z Państwem». Обращение — «Państwo», как на сайте. Английский — британский (*organise*, *enquiry*), заголовки в предложном регистре. Новые термины записаны в глоссарий.

- Первый экран: «Przewozimy towary drogą na terenie Polski – od kilku palet po pełną naczepę, z odbiorem i dostawą pod wskazany adres.»
- Карточки: FTL, LTL, od drzwi do drzwi, elastyczne terminy, pojazd dopasowany do ładunku, ładunki ADR (po wcześniejszym uzgodnieniu).
- Шаги: zapytanie → oferta i dobór pojazdu → realizacja (dyspozytor informuje o przebiegu) → dostawa.
- alt фото в блоке 4: «Ciągniki siodłowe z naczepami na placu postojowym, widok z góry» / «Tractor units with semi-trailers in a parking area, seen from above». Это не «наш автопарк» и без страны.

## Проверки

Headless Chrome 159, сервер `http://127.0.0.1:8765`. Сводка — в `tasks/evidence/042-checks.txt`, скрипт — в `tasks/evidence/042-check.mjs.txt`.

- **Ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920.** У обеих страниц `scrollWidth` равен ширине окна, элементов за краем 0.
- **Запросы.** Неудачных запросов (≥ 400 или ошибка сети) 0 на всех ширинах. Внешних запросов 0: всё с `127.0.0.1`, включая шрифты и иконки.
- **Заголовки.** Один `h1`. Дальше `h2` → `h3` без пропусков уровней: PL — 5 `h2` и 10 `h3` в `main`, EN — так же.
- **Картинки.**
  - Первый экран: `alt=""`, `width`/`height`, `fetchpriority="high"`.
  - Фото блока: осмысленный alt, `width`/`height`, `loading="lazy"`, `decoding="async"`.
  - Иконки Bootstrap с `aria-hidden="true"`.
  - Подпись «Czytaj więcej» в карточках скрыта от скринридеров (`aria-hidden`), поэтому имя ссылки — название услуги и описание.
- **Контраст текста на фото.** Текст делался прозрачным, кнопка скрывалась, снимался первый экран. Для каждой строки `h1` и подзаголовка бралась яркость пикселей под ней и считался контраст с белым по WCAG.
  - Худший пиксель: `h1` — от 7,18 до 9,88; подзаголовок — от 5,66 (EN, 1024) до 8,86.
  - Требование 4,5:1 выполнено на всех 9 ширинах обеих страниц.
  - В первой версии на 768px было 3,1–3,5. Причина: плотный по всей ширине оверлей включался только до 767px. Граница перенесена на 991px, после этого 8,6–8,7.
- **axe-core 4.10.2** (1440, баннер cookie скрыт согласием):
  - обе страницы — только `link-name` ×4 (пустые соцссылки шапки, известная проблема);
  - для сравнения `spedycja.html` даёт то же самое;
  - `color-contrast` и остальные правила без нарушений.
- **Переключатель языка.** На `transport-krajowy.html` пункт English ведёт на `/en/transport-krajowy.html`, на английской странице Polski ведёт на `/transport-krajowy.html`.
- **hreflang.** pl/en/x-default одинаковые на обеих страницах.
- **Шапка.** Шапка 045 уже в рабочей копии. В ней у пункта «Transport krajowy» / «Domestic transport» стоит `aria-current="page"`, кнопка «Usługi» подсвечена.
- **Ссылки в `main`.**
  - Кнопки ведут на `contact.html`, в `en/` — на `en/contact.html`.
  - «Inne usługi» ведёт на `spedycja.html`, `transport-miedzynarodowy.html` и `logistyka.html` в той же папке.
  - Две последние страницы появятся в 043–044. Сейчас переход по ним даёт 404, но при загрузке страницы они не запрашиваются.

## Снимки (`tasks/evidence/`)

Полностраничные, с принятым согласием cookie:

- `042-transport-krajowy-390.png`, `042-transport-krajowy-1440.png`
- `042-en_transport-krajowy-390.png`, `042-en_transport-krajowy-1440.png`
- `042-checks.txt`, `042-check.mjs.txt` — замеры и скрипт проверки.

Для полностраничных снимков скрипт прокручивает страницу, а затем переключает незагруженные `loading="lazy"` картинки на `eager`. Иначе headless Chrome при `captureBeyondViewport` оставляет фото блока 4 пустым синим прямоугольником, так было в первом прогоне. На 1440 и в EN 390 картинка загрузилась от прокрутки сама. На первой странице при 390 — нет: прокрутка шла сразу после первой загрузки. На самой странице это не ошибка, атрибут работает как обычно.

## Ограничения и замечания

- **Шапка в снимках.** Это промежуточное состояние 045 («USŁUGI ▾»). Шапку и подвал я не трогал.
- **Первый экран на узких экранах.** Чтобы на светлом небе и блике был контраст, оверлей до 991px плотный по всей ширине (0,92 → 0,76). Фото там видно слабо, почти как синий фон с силуэтом машины. Это сознательный выбор ради читаемости, как у главной на телефонах.
- **Одно разрешение фото.** Есть только файлы 1920×1080 и 1000×666, поэтому `srcset` нет. На телефоне грузится 105 КБ фото первого экрана и 103 КБ фото блока. Уменьшенные копии можно сделать отдельной задачей.
- **Пять карточек в блоке 3.** На ≥ 992px они дадут ряд 3 + 2 с пустой ячейкой. Для 043–044 лучше 3, 4 (с `--four`) или 6.
- **Ссылки на будущие страницы.** `transport-miedzynarodowy.html` и `logistyka.html` до 043–044 отдают 404.
- **Глоссарий.** В его вводной написано, что исполнители не меняют файл. Раздел добавлен по прямому указанию задания 042 (через оркестратора).
- Статус задания `tasks/042-service-krajowy.md` не менялся («Ожидает»).
