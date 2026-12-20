# Отчёт по заданию 047 — «Spedycja» в стиле страниц услуг

Статус: принято оркестратором.


Страницы `spedycja.html` и `en/spedycja.html` переделаны по шаблону 042. Имена файлов прежние, поэтому меню, главная и карточки «Inne usługi» на других страницах ведут на них, как раньше. Порядок блоков:

1. первый экран с фото;
2. вступление;
3. «Co obejmuje usługa» — 6 карточек;
4. фото и «Jak pracujemy?» — 4 шага;
5. синяя полоса;
6. «Inne usługi».

`css/service.css` подключён и не менялся. Для страницы сделаны два новых файла фото. Существующие файлы в `media/` не перезаписаны.

Итог проверок:

- 9 ширин, без горизонтальной прокрутки;
- 0 внешних и 0 неудачных запросов;
- один `h1`;
- axe — только известный `link-name` ×4;
- худший контраст текста на фото — **4,61:1** (EN, 1024). Требование выполнено, но это самый низкий результат среди страниц услуг, см. «Ограничения».

## Изменения

### Изменённые файлы

- **`spedycja.html`** и **`en/spedycja.html`** переписаны по шаблону, разметка у них одинаковая.
  - `<head>`:
    - title «Spedycja – Luklog» / «Freight forwarding – Luklog»;
    - новые description и keywords;
    - hreflang без изменений;
    - вместо `css/about.css` и `css/spedycja.css?version=2` подключён `css/service.css`.
  - Скрипт загрузки шапки и подвала прежний.
- **`media/CREDITS.md`**:
  - строка для `service-spedycja-hero.webp`;
  - примечание, что `service-spedycja.webp` вырезан из собственного `spedycja.webp`.
- **`tasks/EN-GLOSSARY.md`** — подраздел «047 — Spedycja» (19 строк). Он стоит после «043 — Transport międzynarodowy» и перед «048 — Заголовки и описания», то есть в конце подразделов страниц услуг. Файл перечитан непосредственно перед правкой, строки 048 и «Дополнение … Pakowanie i magazynowanie» не тронуты.

### Новые файлы

- **`media/service-spedycja-hero.webp`** — 1920×1080, 242 088 Б (236 КБ), q75.
- **`media/service-spedycja.webp`** — 1000×667, 57 368 Б (56 КБ), q82.
- **`tasks/evidence/047-*`** — снимки «до» и «после», замеры, скрипт (см. ниже).

### Старые стили

- `css/spedycja.css` теперь не подключён ни к одной странице. Раньше его подключали только `spedycja.html` и `en/spedycja.html`, проверено `grep`. Файл не удалён. Он ссылается на `media/spedycja1.webp` и `media/logistyka.webp`. `spedycja1.webp` больше нигде не используется. `logistyka.webp` по-прежнему используется в `css/index.css`.
- `css/about.css` по-прежнему подключают `about.html` и `en/about.html`, файл нужен.
- Файлы в `css/` не менялись и не удалялись.

## Тексты

Сохранён смысл прежней страницы:

- организация и nadzór transportu;
- transport drogowy по trasach krajowych i międzynarodowych;
- transport lądowy towarów i kontenerów;
- drobnica и całopojazdowe;
- specjalizacja в ADR по umowie europejskiej ADR;
- «Masz pytania?» → контакт.

Дополнительно использованы факты с других страниц сайта: «od 2017 roku», «UE i inne państwa».

Нет цифр, сертификатов, размера сети перевозчиков, страховок и гарантий сроков. Из прежнего текста убраны рекламные обещания «terminowość dostaw i konkurencyjne ceny» и «możesz nam bezgranicznie zaufać». Обращение — «Państwo». Английский британский: *organise*, *specialise*, *enquiry*.

| Блок | PL | EN |
| --- | --- | --- |
| Первый экран | `h1` «Spedycja»; «Organizujemy i nadzorujemy przewozy drogowe Państwa towarów i kontenerów – w kraju i za granicą, także ładunków ADR.» (116 знаков, у krajowy 117) | «Freight forwarding»; «We organise and supervise the road transport of your goods and containers – within Poland and abroad, including ADR cargo.» |
| Вступление | «Zapewniamy spedycję» (прежний заголовок); что такое спедиция, оферта transportu lądowego towarów i kontenerów; od 2017; drobnica i całopojazdowe; один «opiekun zlecenia» | «We provide freight forwarding»; *order coordinator* |
| Карточки | Wybór przewoźnika i pojazdu (`bi-truck-front`), Trasy krajowe i międzynarodowe (`bi-map`), Towary i kontenery (`bi-box2`), Ładunki ADR (`bi-exclamation-triangle`), Formalności i dokumenty (`bi-file-earmark-check`), Nadzór nad przewozem (`bi-eye`) | Choosing the carrier and vehicle, Domestic and international routes, Goods and containers, ADR cargo, Paperwork and documents, Supervision of the transport |
| Шаги | Zapytanie → Oferta i wybór przewoźnika → Realizacja i nadzór → Dostawa | Enquiry → Quote and carrier → Transport and supervision → Delivery |
| Синяя полоса | «Mają Państwo pytania o spedycję?» + общий текст из глоссария | «Questions about freight forwarding?» |
| Inne usługi | Transport krajowy (`bi-truck`), Transport międzynarodowy (`bi-globe-europe-africa`), Logistyka (`bi-box-seam`); описания из глоссария дословно | Domestic transport, International transport, Logistics |

**Meta description** (длина без HTML-сущностей):

- PL, 155 знаков: «Spedycja drogowa: organizujemy i nadzorujemy przewozy w kraju i za granicą, dobieramy przewoźnika i pojazd, obsługujemy ładunki ADR. Luklog – od 2017 roku.»
- EN, 157 знаков: «Road freight forwarding: we organise and supervise transport in Poland and abroad, choose the carrier and vehicle, and handle ADR cargo. Luklog – since 2017.»

**Повторы с другими страницами услуг.** Все текстовые узлы `main` сравнены с тремя страницами услуг, отдельно в PL и в EN, по узлам от 15 знаков и по предложениям от 25 знаков. Дословно совпадают только:

- общие подписи из глоссария;
- описания карточек «Inne usługi»;
- общий текст синей полосы;
- в EN — фраза глоссария «We have been on the market since 2017.»

В PL предложение переставлено («Na rynku działamy od 2017 roku»), потому что «Działamy na rynku od 2017 roku.» уже есть на międzynarodowy и logistyka.

## Фото

- **Первый экран** — `media/service-spedycja-hero.webp`.
  - Стоковое фото Unsplash [lZZ_yiDelrA](https://unsplash.com/photos/an-aerial-view-of-two-trucks-driving-down-a-highway-lZZ_yiDelrA), автор Bernd Dittrich, Unsplash License (не Unsplash+, адрес `images.unsplash.com/photo-1708193203896-…`).
  - На фото — автострада сверху, тягач с синим полуприцепом и несколько легковых.
  - Надписей и логотипов нет, номеров не видно (проверено фрагментом 1:1).
  - Оригинал 5464×2176. Вырезано 3868×2176 со сдвигом x=575, чтобы тягач оказался в правой трети (72–87 % ширины), затем уменьшено до 1920×1080.
  - Качество: q75 — 236 КБ; q78 уже 273 КБ, больше веса других hero. На фрагментах 1:1 (поле, тягач) q75 и q70 от исходника глазом не отличаются.
  - На секции задано `--service-hero-position: 80% 50%`. На телефонах тягач остаётся в кадре, на ширинах от 992px горизонтальная точка ни на что не влияет.
  - `alt=""`, `fetchpriority="high"`.
- **Блок «Jak pracujemy?»** — `media/service-spedycja.webp`.
  - Вырезан из `media/spedycja.webp`, того же кадра, что у карточки «Spedycja» на главной: бок полуприцепа, три оси.
  - Кадр 1950×1300 с x=200, y=300 уменьшен до 1000×667. Справа не попадает табличка производителя прицепа «Maxi-Cube», белой стенки сверху меньше, чем в исходнике.
  - Первая версия кадра (2200×1467) оставляла сверху ~40 % белой стенки, которая сливалась с белым фоном. Её заменил более плотный кадр.
  - q82, 56 КБ. alt: «Bok naczepy z trzema osiami, zbliżenie» / «Side of a semi-trailer with three axles, close-up». Это не «наш прицеп», страна не названа.
- **Почему не `spedycja1.webp`.** У грузовика читается номер («5720NA»), на нём иероглифы. Это против правил 041. Кроме того, высота файла всего 598 px. Этот кадр не использован.
- **Раскладка блока 4.** Выбран `service-split--reverse`, фото справа. У krajowy и międzynarodowy фото слева, у logistyka справа. С этой страницей получается два на два. Кроме того, на первом экране тягач тоже справа, так что страница читается слева направо одинаково.
- **Отброшенные кандидаты:**
  - контейнерные площадки (Unsplash Xk1IfNnEhRA, fT4SwA83jH4, V89PqZteK-k, bUnsDLFRNWc) — крупные логотипы MSC, Meratus, Hapag-Lloyd, UASC;
  - fP4OG67TVes — Penske и Hyundai;
  - цистерна dcdIVHpFDus и SJGC3NNOqU4 — американская техника и здания (Чикаго);
  - sNY6B9NsPP8 — вертикальный кадр.

  Поиск шёл через WebFetch страниц поиска Unsplash. Оригинал скачан `curl` в отдельную папку скретчпада, его только декодировали.

## Проверки

Headless Chrome, сервер `http://127.0.0.1:8765`, согласие cookie выставлено. Скрипт — `tasks/evidence/047-check.mjs.txt` (скрипт 044 с путями 047), сводка — `tasks/evidence/047-checks.txt`. Все прогоны сделаны на финальной версии страниц и фото.

- **Ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920.** На обеих страницах:
  - `scrollWidth` равен ширине окна, элементов за краем 0;
  - один `h1`, пропусков уровней заголовков 0;
  - картинок без `alt` 0;
  - внешних запросов 0 (21–23 запроса, все на `127.0.0.1`);
  - неудачных запросов 0 во всех прогонах (widths, contrast, a11y, shots).
- **Заголовки.** `h1` → 5 `h2` → 10 `h3` в `main`, затем 2 `h2` подвала. В EN — так же.
- **Контраст текста на фото** (метод 042: текст прозрачный, кнопка скрыта, снимок первого экрана, самый светлый пиксель под каждой строкой):
  - `h1` — от 5,44 (EN, 1024) до 9,54;
  - подзаголовок — от **4,61** (EN, 1024) и 4,90 (PL, 1024) до 8,0;
  - на остальных ширинах подзаголовок не ниже 6,01 (EN, 1280), на 320–768 и 1440–1920 — 6,4–8,0.
  - Требование 4,5:1 выполнено на всех 9 ширинах обеих страниц.
  - Худший пиксель на 1024 — белая разметка дальнего края проезжей части под концом первой строки подзаголовка (≈55 % ширины). Там оверлей уже ~0,6. По 95-му перцентилю там 6,87–7,27.
- **axe-core 4.10.2** (1440): обе страницы — только `link-name` ×4. Это пустые соцссылки шапки, известная проблема, та же, что на остальных страницах услуг.
- **Картинки.**
  - Hero: `alt=""`, `width`/`height`, `fetchpriority="high"`, без lazy.
  - Фото блока: осмысленный alt, `width="1000" height="667"`, `loading="lazy"`, `decoding="async"`.
  - Все иконки с `aria-hidden="true"`, «Czytaj więcej» / «Read more» скрыты от скринридеров.
- **Переключатель языка.** На обеих страницах: Polski → `/spedycja.html`, English → `/en/spedycja.html`.
- **hreflang.** pl, en и x-default одинаковые на обеих страницах.
- **Шапка** (390 и 1440):
  - у кнопки «Usługi» / «Services» есть класс `is-current` и `font-weight: 700`;
  - у пункта «Spedycja» / «Freight forwarding» стоит `aria-current="page"`.
- **Ссылки в `main`.**
  - Обе кнопки ведут на `contact.html` в той же папке.
  - Карточки ведут на `transport-krajowy.html`, `transport-miedzynarodowy.html`, `logistyka.html` в той же папке.
- **Файлы фото.** Оба декодируются `dwebp`, сервер отдаёт их с кодом 200.

## Снимки (`tasks/evidence/`)

Полностраничные, согласие cookie принято:

- до: `047-before-spedycja-390.png`, `047-before-spedycja-1440.png`, `047-before-en_spedycja-390.png`, `047-before-en_spedycja-1440.png`;
- после: `047-after-spedycja-390.png`, `047-after-spedycja-1440.png`, `047-after-en_spedycja-390.png`, `047-after-en_spedycja-1440.png`;
- `047-checks.txt`, `047-check.mjs.txt`.

Перед снимком скрипт прокручивает страницу и переключает незагруженные lazy-картинки на `eager`. На PL 390 фото блока после прокрутки ещё не загрузилось, его догрузило это переключение, как в 042–044. На всех снимках все картинки загружены (`complete=true`).

## Ограничения и замечания

- **Контраст на 1024 — 4,61.** Порог выполнен, но запас меньше, чем у других страниц услуг (5,16–5,66). Причина — светлая бетонная дорога и белая разметка под концом строки.
  - Поднять запас без правки `css/service.css` можно только заменой или затемнением самого фото.
  - Кадр сдвинуть нельзя: на 1024 первый экран показывает почти всю высоту изображения.
  - Если нужно больше запаса, предлагаю отдельной правкой сделать hero темнее (например, яркость ×0,9 при кодировании) — это даст ориентировочно ~5,2.
- **Фото блока совпадает с фото главной.** `service-spedycja.webp` — кадр из того же `spedycja.webp`, что у карточки «Spedycja» на главной. Это сделано намеренно, для преемственности. Источник `spedycja.webp` в проекте не записан, это отмечено в `CREDITS.md`.
- **Вид сверху.** Фото первого экрана, как и у krajowy (блок) и logistyka (hero), снято сверху. Но здесь это автострада, а не база, и автор другой.
- **Неиспользуемые файлы.** `css/spedycja.css` и `media/spedycja1.webp` теперь не используются ни одной страницей. Их можно удалить отдельной задачей.
- **`srcset` нет**, как и у других страниц услуг. На телефоне грузятся hero 236 КБ и фото блока 56 КБ.
- **Пояснение для поисковиков.** Новый description и title сделаны в этом задании. Задание 048 по условию «Spedycja» не трогает.
- Статус `tasks/047-spedycja-redesign.md` не менялся («Ожидает»).
- Git-команды, меняющие дерево, не запускались. Сервер :8765 не останавливался. Все запущенные мной headless Chrome завершены: после прогонов в `ps` нет процессов с профилями из `scratchpad/047/`.
