# Отчёт по заданию 050 — Главная в фирменном стиле

Статус: принято оркестратором.

Главная (`index.html`, `en/index.html`) переделана на шаблоне страниц услуг (042–049). `css/service.css` подключён как есть и не менялся. Своё — в переписанном `css/index.css`. `css/company.css` на главной не подключается. Блоки «Czym się zajmujemy» и фото-карточки объединены в одну сетку из четырёх фото-карточек со ссылками. Ссылки, которые были на главной, ведут туда же; добавлены три новые (см. «Ссылки»). Фото первого экрана и блока «Luklog to logistyka» — производные копии собственных фото с брендированными машинами Luklog (новые файлы `media/home-*.webp`). В карточках — фото страниц услуг `service-*.webp` без изменений.

Итог проверок (обе страницы):

- на 9 ширинах нет горизонтальной прокрутки;
- 0 внешних и 0 неудачных запросов;
- один `h1`, уровни заголовков без пропусков, у всех картинок есть `alt`;
- axe находит только известный `link-name` ×4;
- худший контраст текста на фото — **6,07:1**;
- переключатель языка работает, «Strona główna» / «Home» отмечены в меню.

## Изменения

### Изменённые файлы

- **`index.html`**, **`en/index.html`** — переписаны, разметка одинаковая. CRLF, без перевода строки в конце файла, как было: `file` до и после показывает «with CRLF line terminators», в каждом файле 161 из 161 переводов строки — `\r\n`.
  - `<head>`: title, description и три строки hreflang — без изменений (из 048). Вместо одного `css/index.css` подключены `css/service.css` + `css/index.css`.
  - jQuery и загрузка шапки и подвала перенесены из `<head>` в конец `<body>`, как на страницах услуг. Скрипт тот же: `.load("header.html")`, `.load("footer.html")`.
- **`css/index.css`** — переписан (CRLF, только ASCII, как было). Подключают его только две главные (проверено `grep`).
  - Удалены все прежние правила: `.welcome*`, `.s1*`–`.s5*`, `.sub`, `.sub-white`, `.prim-bg` и т. д. Классы `.sub` есть ещё на `livestock.html`, но эта страница `index.css` не подключает.
  - Удалены также копии правил шапки (`.nawigacyja`, `.myhrline`, `.social-icons`, `.contact-mini`). Они и раньше перекрывались `css/header.css`: он подключается из фрагмента шапки позже. Шапка выглядит так же, как на других страницах (снимки).
  - В файле больше нет `url()`, все фото — элементы `<img>`.
- **`tasks/EN-GLOSSARY.md`** — подраздел «### 050 — Главная» в конце файла. Файл перечитан непосредственно перед дописыванием, раздел 052 и остальные не тронуты.
- **`media/CREDITS.md`** — раздел «Home page (task 050)» в конце файла, после раздела 052.

### Новые файлы

- **`media/home-hero.webp`** — 1920×1080, 71 302 Б, q80. Вырезано из `main.webp` (5547×4160): 5547×3120 с y=520, на всю ширину. Это прежний фон первого экрана: красный тягач с белым контейнером, на контейнере логотип Luklog.
- **`media/home-luklog.webp`** — 1000×667, 47 716 Б, q82. Весь кадр `luklogCar.webp` (2400×1600, 373 КБ): прежняя картинка блока «Luklog to logistyka».
- **`tasks/evidence/050-*`** — снимки, замеры, скрипты, фрагменты для сравнения качества.

Существующие файлы в `media/` не перезаписаны и не удалены.

## Структура страницы

| № | Секция | Разметка | Фон |
| --- | --- | --- | --- |
| 1 | Первый экран: `h1` «Eksperci w branży logistyki», подзаголовок, кнопки «Skontaktuj się» и «Nasze usługi» | `section.service-hero.home-hero` (`--service-hero-position: 68% 50%`), `img` `home-hero.webp` | фото + оверлей |
| 2 | «Czym się zajmujemy» (`id="uslugi"`): вводная фраза + 4 фото-карточки-ссылки | `.home-head` + `ul.home-services` → `a.home-service` | светлый |
| 3 | «Jak pracujemy?»: вводная фраза + 4 шага в ряд | `.home-head` + `ol.home-steps` → `li.home-step` (`h3`) | белый |
| 4 | Синяя полоса «Chcą Państwo z nami współpracować?» + «Skontaktuj się» | `section.service-cta` (из `service.css`) | синий |
| 5 | «Luklog to logistyka»: фото со сдвинутым синим блоком, текст, «Czytaj więcej» и «O firmie» | `.service-split` (из `service.css`) + `.home-actions` | светлый |

Заголовки: `h1` → 4 `h2` в `main` (секции 2–5) → 4 `h3` (шаги), затем 2 `h2` подвала. Названия карточек — `span`, как в карточках-ссылках страниц услуг и «O firmie».

### Как устроены блоки

- **Первый экран** — шаблон `service-hero` с отличиями для главной (только в `index.css`):
  - с 992px выше отступы (176/160 px против 128/112);
  - с 1200px `h1` 64px (на страницах услуг 56px);
  - с 1200px свой оверлей: плотный под текстом (0,94 → 0,88 до 42 %), дальше быстро светлеет (0,4 на 60 %, 0,06 на 80 %). Так брендированный грузовик с логотипом виден почти без затемнения, как на прежней главной;
  - ниже 1200px оверлей из `service.css`. На 992–1199 подзаголовок ограничен 480px: иначе его конец попадал на светлый контейнер (было 4,77:1, стало 8,28);
  - точка кадрирования 68 % — на телефонах в кадре контейнер с логотипом, а не пустая дорога.
- **Фото-карточки** (`.home-service`):
  - фото 3:2 сверху, ниже синяя плашка 56×56 с иконкой, она заходит на край фото;
  - название `#003366` и синяя линия 60px, как у карточек на других страницах;
  - описание и «Czytaj więcej →» (`aria-hidden`), вся карточка — одна ссылка.
  - При наведении: синяя рамка, тень, фото чуть увеличивается. При `prefers-reduced-motion` анимации отключены.
  - Сетка: 1 колонка до 575px, 2 — с 576px, 4 в ряд — с 1200px.
  - Иконки: Spedycja `bi-diagram-3`, krajowy `bi-truck`, międzynarodowy `bi-globe-europe-africa`, logistyka `bi-box-seam`.
- **Шаги** (`.home-steps`):
  - синие круги 80px с иконками прежних шагов: письмо `bi-envelope`, маршрут `bi-signpost-split`, грузовик `bi-truck`, доставка `bi-house-check`. Прежние картинки были `mail.svg`, `droga.svg`, `truck.svg`, `przesylka.svg`;
  - номер шага — белый кружок на круге (CSS-счётчик в `aria-hidden`-элементе). Порядок шагов передаёт `<ol>`;
  - с 992px шаги стоят в ряд и соединены серой линией (как прежний пунктир `pasek.svg`). На 576–991 сетка 2 × 2, до 575 — список с кругом слева.
- **«Luklog to logistyka»** — шаблон `service-split`: синий сдвинутый блок за фото, как у прежней композиции `s4-comp`. Кнопка `btn-outline-primary` перекрашена в `#003366`, как раньше.

### Объединённые блоки

Раньше услуги были на главной дважды:

1. «Czym się zajmujemy» — четыре карточки с иконками **без ссылок**: Transport, Spedycja, Logistyka, Transport międzynarodowy;
2. ниже — четыре фото-карточки **со ссылками**: Spedycja, Transport krajowy, Transport międzynarodowy, Logistyka.

Теперь это одна сетка из четырёх фото-карточек: заголовок «Czym się zajmujemy» и его вводная фраза, фото, иконка, название, описание и ссылка. Что стало с содержимым:

- **Карточка «Transport»** отдельной страницы не имеет. Её текст «Przewozimy ładunki na terenie Unii Europejskiej i innych państw na całym świecie.» перенесён во вводную фразу секции, после «Proponujemy profesjonalne rozwiązania w branży logistyki.». Смысл сохранён.
- **Описания карточек** взяты из глоссария дословно, как на «O firmie» и страницах услуг. Поэтому четыре описания одинаковые на всех страницах сайта.
- **Порядок карточек**: Spedycja, Transport krajowy, Transport międzynarodowy, Logistyka — как в меню «Usługi» и на «O firmie».

## Ссылки в `main`

### До

| Текст | Адрес |
| --- | --- |
| Skontaktuj się / Contact us (первый экран) | `contact.html` |
| Spedycja / Freight forwarding + «Czytaj więcej» (`aria-hidden`, `tabindex=-1`) | `spedycja.html` |
| Transport międzynarodowy / International transport + «Czytaj więcej» | `transport-miedzynarodowy.html` |
| Transport krajowy / Domestic transport + «Czytaj więcej» | `transport-krajowy.html` |
| Logistyka / Logistics + «Czytaj więcej» | `logistyka.html` |
| Czytaj więcej / Read more («Luklog to logistyka») | `logistyka.html` |

### После

| Текст | Адрес | |
| --- | --- | --- |
| Skontaktuj się / Contact us (первый экран) | `contact.html` | как было |
| Nasze usługi / Our services (первый экран) | `#uslugi` | **новая**, к секции «Czym się zajmujemy» на той же странице |
| Карточка Spedycja / Freight forwarding | `spedycja.html` | как было |
| Карточка Transport krajowy / Domestic transport | `transport-krajowy.html` | как было |
| Карточка Transport międzynarodowy / International transport | `transport-miedzynarodowy.html` | как было |
| Карточка Logistyka / Logistics | `logistyka.html` | как было |
| Skontaktuj się / Contact us (синяя полоса) | `contact.html` | **новая**, тот же адрес, что у первой кнопки |
| Czytaj więcej / Read more («Luklog to logistyka») | `logistyka.html` | как было |
| O firmie / About us («Luklog to logistyka») | `about.html` | **новая**, блок-ссылка на «O firmie» (разрешено заданием) |

- Ни один прежний адрес не пропал и не изменился. В EN все адреса относительные, то есть ведут в `en/`.
- Прежние двойные ссылки карточек (заголовок + скрытая «Czytaj więcej» с `tabindex=-1`) заменены одной ссылкой на карточку. Ссылок, на которые попадает клавиатура, на карточку теперь одна, как и раньше.

## Тексты и изменения формулировок

PL и EN менялись одинаково. Новые строки записаны в глоссарий (подраздел «050 — Главная»).

| Блок | Было | Стало |
| --- | --- | --- |
| Подзаголовок первого экрана | Jesteśmy na rynku od 2017 roku | Jesteśmy na rynku od 2017 roku. **Zajmujemy się spedycją, transportem krajowym i międzynarodowym oraz logistyką.** / *We have been on the market since 2017. We provide freight forwarding, domestic and international transport, and logistics.* — связующая фраза: перечислены четыре услуги, которые есть на сайте, без новых фактов |
| Кнопка первого экрана | — | «Nasze usługi / Our services» (подпись из глоссария, 049) |
| Вводная «Czym się zajmujemy» | Proponujemy profesjonalne rozwiązania w branży logistyki | + «Przewozimy ładunki na terenie Unii Europejskiej i innych państw na całym świecie.» — перенесено из карточки «Transport», EN как в 029 |
| Карточка Spedycja | Nasza specjalizacja szybki przewóz przesyłek z gwarancją dostarczenia. / *…with guaranteed delivery* | Organizacja i nadzór nad transportem, także ładunków ADR. (глоссарий). **Обещание «z gwarancją dostarczenia» убрано**, как убирались гарантии в 047 и 049 |
| Карточка Logistyka | Kontrola logistyki oraz całego łańcuchu dostaw do Państwa przedsiębiorstwa. | Kontrola logistyki i całego łańcucha dostaw. (глоссарий; исправлена опечатка «łańcuchu») |
| Карточка Transport międzynarodowy | Transport drogowy po trasach międzynarodowych. | без изменений |
| Карточка Transport krajowy | (было только название на фото) | Przewozy drogowe na terenie Polski. (глоссарий) |
| «Jak pracujemy?» | вводная фраза и 4 шага | без изменений; шаги теперь `h3` |
| Синяя полоса | — | «Chcą Państwo z nami współpracować?» + «Prosimy opisać ładunek i trasę – przygotujemy ofertę dopasowaną do Państwa potrzeb.» — дословно как на «O firmie» (049) |
| «Luklog to logistyka» | …towarów, **gwarantując** terminowe doręczenie oraz atrakcyjne ceny. / *…guaranteeing on-time delivery…* | …towarów, **dbając o** terminowe doręczenie oraz atrakcyjne ceny. / *…with attention to on-time delivery and attractive prices.* Гарантия заменена описанием усилий, как «pilnujemy uzgodnionych terminów» на «O firmie» |
| alt фото «Luklog to logistyka» | (фон CSS, без alt) | «Samochód ciężarowy z logo Luklog na placu przed budynkiem, zdjęcie czarno-białe» / «A lorry with the Luklog logo in a yard in front of a building, black-and-white photo». Без страны |

Если формулировки с «gwarancją / gwarantując» нужно вернуть дословно, это две строки в каждом файле.

Обе строки «Specjalizujemy się w organizacji transportu kontenerów każdego typu» и «Zamówienie dostarczone!» оставлены как были, хотя первая говорит только о контейнерах.

## Фото

- **Первый экран — `home-hero.webp`** из `main.webp`: собственный грузовик с логотипом Luklog, ночная съёмка с проводкой.
  - Номера не читаются: видна только мелкая маркировка контейнера «SPLA 087210» и «R 7210 S», размытая.
  - Обрезка 4:3 → 16:9 по центру кадра. Машина целиком остаётся в кадре.
  - Качество: q75 58 868 Б, q80 71 302 Б, q85 88 552 Б. Логотип на контейнере сравнивался 1:1 с несжатым уменьшенным кадром (`050-quality-hero-ref.png` и `-q80.png`). Различий на глаз нет, выбран q80 с запасом по логотипу. Прежний фон первого экрана весил 274 КБ.
- **«Luklog to logistyka» — `home-luklog.webp`** из `luklogCar.webp`: весь кадр, уменьшен до 1000×667, q82, как остальные фото блоков. Логотип на фургоне 1:1 не отличается от исходника (`050-quality-luklog-*.png`).
- **Карточки** — `service-spedycja.webp`, `service-krajowy.webp`, `service-miedzynarodowy.webp`, `service-logistyka.webp` (1000×665–667) без изменений. Это фото из блока 4 страницы, на которую ведёт карточка: картинка в карточке совпадает с той, что человек увидит на странице. Лицензии и происхождение — в `media/CREDITS.md` (041, 047).
  - Прежние фото карточек на главную не вернулись. `transport-krajowy.webp` — горная дорога с жёлтой осевой, вид не польский. `logistyka.webp` — заснеженная трасса с бликом, а не склад.
  - `alt=""`: фото декоративные, имя ссылки — название и описание.
- **Вес картинок main**: было ≈ 1,29 МБ (main 274 КБ + четыре фона карточек 641 КБ + luklogCar 373 КБ), стало ≈ 0,50 МБ (71 + 385 + 48 КБ). Фото карточек и блока — `loading="lazy"`.
- `cwebp -m 6 -sharp_yuv -metadata none`, как в 041/049. Файлы отдаются сервером с кодом 200.

## Проверки

Headless Chrome, сервер `http://127.0.0.1:8765`, согласие cookie выставлено.

- Скрипты: `tasks/evidence/050-check.mjs.txt` (скрипт 049 с путями 050), `050-interact.mjs.txt`, `050-tab.mjs.txt`.
- Сводка: `tasks/evidence/050-checks.txt`.
- Все прогоны — на финальной версии.

Результаты:

- **Ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920**, обе страницы (18 из 18):
  - `scrollWidth` равен ширине окна, элементов за краем 0;
  - один `h1`, пропусков уровней 0;
  - картинок без `alt` 0;
  - внешних запросов 0 (24–26 запросов, все на `127.0.0.1`);
  - неудачных запросов 0 во всех прогонах.
- **Контраст текста на фото** (метод 042: текст прозрачный, кнопки скрыты, самый светлый пиксель под каждой строкой; `<br>` в `h1` даёт пустой прямоугольник, поэтому в скрипте добавлен фильтр `width > 1`):
  - `h1` — от **6,07** (EN, 1280) до 9,31;
  - подзаголовок — от **6,47** (PL, 390) до 9,55;
  - на 1024 — 7,34 / 8,28;
  - требование 4,5:1 выполнено на всех 9 ширинах обеих страниц.
  - Кнопка «Nasze usługi» (белая рамка и текст) стоит в левой, самой плотной части оверлея, левее и ниже `h1`. Отдельно её контраст не замерялся.
- **axe-core 4.10.2** (1440): обе страницы — только `link-name` ×4 (пустые соцссылки шапки, известная проблема). До переделки — то же самое.
- **Картинки.** Фото первого экрана — `alt=""`, `width`/`height`, `fetchpriority="high"`, без lazy. Фото карточек и блока — `width`/`height`, `loading="lazy"`, `decoding="async"`.
- **Переключатель языка**: на обеих страницах Polski → `/index.html`, English → `/en/index.html`. hreflang pl/en/x-default прежние (`https://luklog.pl/`, `https://luklog.pl/en/`).
- **Меню.**
  - `aria-current="page"` только у «Strona główna» / «Home», пункт выделен (снимки 1440). У «Usługi» класса `is-current` нет — правильно.
  - На 390 гамбургер открывается и закрывается, «Usługi» и меню языка открываются. Ошибок JS 0.
- **Кнопка «Nasze usługi»** (390 и 1440, PL и EN): после клика адрес `#uslugi`, секция «Czym się zajmujemy» ровно у верха окна (`top = 0`).
- **Клавиатура** (Tab, 1440). Порядок в `main`: Skontaktuj się → Nasze usługi → 4 карточки → Skontaktuj się → Czytaj więcej → O firmie. Видимый фокус:
  - кнопки первого экрана — белая рамка 3px;
  - карточки и ссылки на светлом фоне — синяя 3px;
  - кнопка синей полосы — стандартная тень Bootstrap, как на страницах услуг (`service.css` не менялся).
- **Карточки**: на 1440 все четыре 306×461 (PL) / 306×432 (EN), одинаковой высоты.
- **Высота страницы** (полностраничные снимки):

  | Страница | 390 до / после | 1440 до / после |
  | --- | --- | --- |
  | PL | 5660 / 4859 | 3505 / 3309 |
  | EN | 5633 / 4776 | 3505 / 3281 |

  Главная стала короче, потому что два блока услуг объединены в один.

## Снимки (`tasks/evidence/`)

Полностраничные, согласие cookie принято:

- до: `050-before-index-390.png`, `050-before-index-1440.png`, `050-before-en_index-390.png`, `050-before-en_index-1440.png`;
- после: `050-after-index-390.png`, `050-after-index-1440.png`, `050-after-en_index-390.png`, `050-after-en_index-1440.png`;
- качество фото: `050-quality-hero-ref.png` / `050-quality-hero-q80.png`, `050-quality-luklog-ref.png` / `050-quality-luklog-q80.png`.

В первом прогоне «после» на PL 390 фото блока «Luklog to logistyka» вышло пустым синим прямоугольником. Картинка была загружена (`complete=true`), но не успела отрисоваться перед снимком `captureBeyondViewport`. На самой странице она видна: проверено отдельным снимком окна после прокрутки к ней. Поэтому скрипт снимков теперь перед снимком вызывает `decode()` и прокручивает к каждой картинке. На финальных снимках все картинки на месте.

## Ограничения и замечания

- **Неиспользуемые файлы.** После переделки на сайте больше нигде не используются (`grep` по `*.html`, `*.css`, `*.js` вне `tasks/`):
  - фото: `media/main.webp` и `media/luklogCar.webp` (исходники новых `home-*`), `media/transport-krajowy.webp`, `media/welcome-bg.webp`, `media/spedycja.webp` (исходник `service-spedycja.webp`), `media/klient.webp`. `media/logistyka.webp` упоминается только в `css/spedycja.css`, а этот файл не подключает ни одна страница;
  - иконки: `media/transport.svg`, `spedycja.svg`, `logistyka.svg`, `mail.svg`, `droga.svg`, `truck.svg`, `przesylka.svg`, `pasek.svg`.

  Удалить их можно отдельной задачей. Я ничего не удалял.
- **Повтор фото.** Фото карточек те же, что в блоке 4 страниц услуг. Это сделано сознательно (см. «Фото»). Если нужны отдельные фото для главной, это новые стоковые снимки по правилам 041.
- **Источник `main.webp` и `luklogCar.webp` в проекте не записан** — это отмечено в `CREDITS.md`, как для 047 и 049.
- **Мелкая маркировка на контейнере** в первом экране («SPLA 087210», «R 7210 S»): это номер контейнера, а не номерной знак. Он размыт и был на прежней главной.
- **`srcset` нет**, как на страницах услуг. На телефоне грузятся фото первого экрана 71 КБ и фото карточек по 57–118 КБ, но только при прокрутке.
- **Изменены две формулировки с гарантиями** («z gwarancją dostarczenia», «gwarantując…»). Если нужен дословный прежний текст, это легко вернуть (см. «Тексты»).
- Статус `tasks/050-home-redesign.md` не менялся («Ожидает»).
- Git-команды, меняющие дерево, не запускались. Сервер :8765 не останавливался. Все запущенные мной headless Chrome завершены: в `ps` нет процессов с профилями из `scratchpad/050/`. Файлы заданий 051/052 (`contact*`, `documents*`) не трогались.
