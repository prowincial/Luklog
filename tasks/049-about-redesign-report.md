# Отчёт по заданию 049 — «O firmie» в фирменном стиле страниц услуг

Статус: принято оркестратором.

Страницы `about.html` и `en/about.html` переделаны по шаблону страниц услуг (042–047). Имена файлов прежние, якорь `id="logist"` сохранён. `css/service.css` подключён и не менялся. То, чего в нём нет, вынесено в новый `css/company.css`: карточки ценностей, четыре карточки услуг в ряд и блок «Dane firmy». Вкладки MDB убраны, вместе с ними со страниц «O firmie» убран `mdb.min.js`. Фото — две производные копии собственных картинок сайта, новые файлы `media/company-*.webp`. Существующие файлы не перезаписаны.

Итог проверок:

- 9 ширин, горизонтальной прокрутки нет;
- 0 внешних и 0 неудачных запросов;
- один `h1`, пропусков уровней нет;
- axe — только известный `link-name` ×4;
- худший контраст текста на фото — **4,79:1** (EN, 1024);
- `about.html#logist` открывается ровно на секции на 390 и 1440.

## Изменения

### Изменённые файлы

- **`about.html`**, **`en/about.html`** — переписаны по шаблону, разметка одинаковая. LF, без перевода строки в конце файла, как было.
  - `<head>`: `css/service.css` + `css/company.css` вместо `css/about.css`; новый description (см. «Тексты»); title прежний («O firmie – Luklog» / «About us – Luklog»); hreflang без изменений.
  - Скрипты: из `<head>` убраны `mdb.min.js` и jQuery. jQuery подключён внизу, как на страницах услуг. Скрипт клавиатурной навигации по вкладкам удалён, потому что вкладок больше нет.
  - В загрузку шапки добавлен колбэк. Если в адресе есть `#фрагмент`, после вставки шапки страница ещё раз прокручивается к нему (см. «Проверки → Якорь»).
- **`media/CREDITS.md`** — раздел «About us page (task 049)»: откуда взяты оба файла и как обработаны.
- **`tasks/EN-GLOSSARY.md`** — подраздел «### 049 — O firmie» (25 строк таблицы) в конце файла. Файл перечитан непосредственно перед правкой, остальные разделы не тронуты.

### Новые файлы

- **`css/company.css`** (172 строки). Подключается после `service.css`. В нём:
  - `.company-values` / `.company-value*` — карточки ценностей: иконка слева, `h3` и текст справа, до 575px иконка сверху;
  - `.company-services` — модификатор для `ul.service-links`: 2 колонки с 768px, 4 с 1200px (`service.css` даёт 3, а при четырёх карточках получился бы ряд 3 + 1);
  - `.company-data`, `.company-details*`, `.company-data__link` — блок «Dane firmy»: текст со ссылкой слева, `<dl>` в карточке справа (синяя полоса сверху), до 991px — друг под другом.
- **`media/company-hero.webp`** — 1920×1080, 142 258 Б, q75.
- **`media/company-partner.webp`** — 1000×667, 22 896 Б, q82.
- **`tasks/evidence/049-*`** — снимки, сравнение качества, замеры, скрипты.

### Что не менялось

- `css/service.css`, `css/about.css` (файл не удалён), шапка, подвал и другие страницы.
- Теперь `css/about.css` не подключает ни одна страница (проверено `grep`). Через него использовались только `media/logistyka1.webp` и `media/klient1.webp`, так что сейчас эти два файла нигде не показываются. `klient1.webp` остаётся исходником для `company-partner.webp`.

## Структура страницы

| № | Секция | Разметка | Фон |
| --- | --- | --- | --- |
| 1 | Первый экран: `h1` «O firmie», подзаголовок, «Skontaktuj się» | `section.service-hero` (`--service-hero-position: 70% 50%`) | фото + оверлей из `service.css` |
| 2 | «Luklog to logistyka», 2 абзаца | `section#logist` → `.service-intro` | белый |
| 3 | «Dlaczego warto z nami współpracować» — вводная фраза + 6 карточек | `.service-features__grid` (3 × 2 с 992px, 2 × 3 с 576px) | светлый |
| 4 | «Nasze podejście» — фото слева, вводная фраза, три карточки Współpraca / Rozwój / Etyka | `.service-split` + `ul.company-values` | белый |
| 5 | «Nasze usługi» — 4 карточки-ссылки | `ul.service-links.company-services` | светлый |
| 6 | Синяя полоса «Chcą Państwo z nami współpracować?» | `section.service-cta` | синий |
| 7 | «Dane firmy» — текст и ссылка «Dokumenty do pobrania», `<dl>` с данными | `.company-data` | светлый |

Заголовки: `h1` → 6 `h2` в `main` → 9 `h3` (6 карточек + 3 ценности), затем 2 `h2` подвала. Заголовки карточек услуг — `span`, как на страницах услуг.

### Отличия от примерной структуры задания

- **Синяя полоса перед «Dane firmy», а не последней.** Подвал сайта тоже `#003366`. Если полоса стоит последней, она сливается с подвалом в один синий блок (видно на «до»-снимке: подвал сразу под контентом). Поэтому порядок как на страницах услуг: синяя полоса, затем светлая секция, затем подвал.
- **Шесть карточек вместо пяти.** Пять дают ряд 3 + 2 с пустой ячейкой (см. отчёт 042). Пункт «помощь на каждом этапе» разделён на две карточки: «Pomoc na każdym etapie» и «Wsparcie w odprawie celnej». Таможня на прежней странице была отдельным обещанием и есть в description, так что отдельная карточка оправдана.
- **Ценности рядом с фото.** На прежней странице справа от «Nasze podejście» стояло фото `klient1` с синим блоком. Шаблонный `.service-split` даёт то же самое: синий сдвинутый блок за фото. Поэтому ценности оставлены в этой секции, но карточками, а не вкладками. Все три текста видны сразу, без клика.
- **Ценности — `ul` с `h3` внутри карточек.** У Etyki внутри вложенный список.
- **«Dane firmy» — `<dl>`**, каждая пара `dt`/`dd` в `div` (это допустимо в HTML). Иконки везде `aria-hidden="true"`. Подпись «Czytaj więcej» скрыта от скринридеров, как на страницах услуг.

## Тексты

### PL / EN по блокам

| Блок | PL | EN |
| --- | --- | --- |
| Подзаголовок | Firma transportowo-spedycyjna, na rynku od 2017 roku. Przewozimy różne towary na terenie całej Europy. (102 знака) | A transport and freight forwarding company on the market since 2017. We carry a variety of goods throughout Europe. |
| Вступление | Jesteśmy firmą transportowo-spedycyjną. Organizujemy przewozy różnych towarów w Polsce i za granicą, a klientom pomagamy na każdym etapie transportu – od pakowania przez magazynowanie po procedury celne. / Chcemy ułatwić Państwu pracę i zmniejszyć obciążenie po Państwa stronie. Działamy sprawnie, pilnujemy uzgodnionych terminów i na bieżąco dostosowujemy się do potrzeb klientów na stale zmieniającym się rynku. | We are a transport and freight forwarding company… / We want to make your work easier… keep to the agreed dates… |
| Карточки | Pomoc na każdym etapie (`bi-layers`), Wsparcie w odprawie celnej (`bi-file-earmark-text`), Mniej pracy administracyjnej (`bi-journal-check`), Wygodna współpraca (`bi-hand-thumbs-up`), Pewność dostaw (`bi-check2-circle`), Reagujemy na potrzeby klientów (`bi-arrow-repeat`) | Help at every stage, Support with customs clearance, Less administrative work, Convenient cooperation, Reliable deliveries, Responding to clients’ needs |
| Ценности | Współpraca (`bi-people`), Rozwój (`bi-graph-up-arrow`), Etyka (`bi-shield-check`) | Cooperation, Development, Ethics |
| Услуги | Spedycja (`bi-diagram-3`), Transport krajowy (`bi-truck`), Transport międzynarodowy (`bi-globe-europe-africa`), Logistyka (`bi-box-seam`); описания из глоссария дословно | Freight forwarding, Domestic transport, International transport, Logistics |
| Синяя полоса | Chcą Państwo z nami współpracować? + общий текст из глоссария | Would you like to work with us? |
| Dane firmy | Nazwa: LUKLOG Sp. z o.o.; Adres: Cieleśnica 14/1, 21-504 Rokitno, Polska; KRS 0000927504; NIP 5372661663; REGON 520338015; ссылка «Dokumenty do pobrania» → `documents.html` | Company name, Address (…Poland), KRS, NIP (Tax ID), REGON; «Documents to download» |

Данные компании взяты из задания и совпадают с `documents.html` и подвалом. Дата регистрации и другие новые факты не добавлялись. Страна («Polska / Poland») — как в подвале.

### Описание для поисковиков (длина без сущностей)

- PL, 156 знаков: «Luklog – firma transportowo-spedycyjna na rynku od 2017 roku. Przewozimy różne towary po Europie i pomagamy na każdym etapie: od pakowania po odprawę celną.»
- EN, 158 знаков: «Luklog is a transport and freight forwarding company, on the market since 2017. We carry goods across Europe and help at every stage, from packing to customs.»
- По сравнению с 048 добавлен «od 2017 roku», а «także w odprawie celnej» заменено на «od pakowania po odprawę celną». Title без изменений.

### Изменения смысла по сравнению с прежней страницей

PL и EN менялись одинаково. Прежний EN-текст был переводом PL.

1. **Убран вопрос «Dlaczego powinieneś nam zaufać?»** / «Why should you trust us?». Это риторический вопрос, и он на «ty», а на сайте обращение «Państwo».
2. **«Działamy sprawnie, dotrzymując najkrótszych terminów»** → «Działamy sprawnie, pilnujemy uzgodnionych terminów» / *keep to the agreed dates*. Абсолютное «najkrótsze terminy» смягчено.
3. **«możecie być Państwo pewni, że nie będzie żadnych opóźnień w odprawie celnej towarów»** → карточка «Wsparcie w odprawie celnej»: «Pomagamy w odprawie celnej towarów i dbamy o to, aby potrzebne formalności były gotowe na czas – tak ograniczamy ryzyko opóźnień». Гарантия заменена описанием усилий.
4. **«ergonomiczność»** → «wygoda». На прежней EN-странице уже было *convenience*.
5. **«zmniejszenie operacji administracyjnych»** → «mniej pracy administracyjnej». В карточке пояснено, за счёт чего: «Przejmujemy ustalenia i formalności związane z przewozem». Это общее описание работы спедитора, как на `spedycja.html`. Новых услуг нет.
6. **«pewność dostaw»** — оставлено как заголовок. Текст карточки описывает усилие: «Starannie planujemy każdy przewóz i pilnujemy jego przebiegu, aby towar dotarł na miejsce zgodnie z ustaleniami». Обещания, что поставка будет всегда, нет.
7. **Убрано «Aby zajmować w przyszłości na globalnym rynku pozycję konkurencyjną»** (о конкурентной позиции на глобальном рынке). Мысль «rozwój jest koniecznością na zmieniającym się rynku» сохранена в карточке «Reagujemy na potrzeby klientów» и в ценности «Rozwój».
8. **«Doskonalimy swoją pracę poprzez dynamiczne i efektywne reagowanie na potrzeby klientów»** → «doskonalimy swoją pracę i **staramy się** szybko i skutecznie odpowiadać na nowe potrzeby klientów». Добавлено «staramy się».
9. **Новая формулировка во вступлении: «Organizujemy przewozy różnych towarów w Polsce i za granicą»** (прежде — только «na terenie całej Europy», во вкладке «Współpraca»). Перевозки по Польше и за границу — факт с других страниц сайта (krajowy, międzynarodowy). «Na terenie całej Europy» сохранено в подзаголовке и в ценности «Współpraca».
10. **Карточка «Wygodna współpraca»**: «od pierwszego zapytania aż po zakończenie zlecenia». Это пояснение прежнего «ergonomiczność», без новых фактов.
11. **Rozwój: «aby klienci byli zawsze zadowoleni»** → «aby klienci byli zadowoleni ze współpracy». Убрано абсолютное «zawsze». Первое «Zawsze staramy się» → «Stale staramy się».
12. **Współpraca**: смысл тот же. Добавлено обращение «Państwa», исправлен пробел в «transportowo- spedycyjną».
13. **Etyka**: те же три пункта. Перед списком добавлена фраза «Nasze zasady etyczne dotyczą:» / *Our ethical principles cover:*, пункты стоят в родительном падеже. Раньше был список без вводной фразы.
14. **Опечатка «Wspólpraca»** → «Współpraca».
15. **Новые связующие тексты без новых фактов**:
    - подзаголовок первого экрана (состоит из прежних фраз и «na rynku od 2017 roku» с главной);
    - вводная фраза «Nasze podejście»: «W codziennej pracy kierujemy się trzema zasadami.»;
    - заголовок синей полосы;
    - текст «Dane firmy» о документах: KRS, REGON, licencje, PDF — то, что есть на `documents.html` и в описании 048.

## Фото

Перед выбором все кандидаты декодированы в PNG и просмотрены.

- **`about.webp`** (4608×3072, раньше не использовался). Прибрежная дорога на закате, слева трава, справа синий тягач с фургоном. На фургоне крупно написаны иероглифы. Скорее всего, это название чужой фирмы, поэтому фургон в кадр не попадает. Из этого файла сделан **`company-hero.webp`**:
  - вырезано 3110×1749 с x=0, y=330 — правый край кадра проходит по кабине, примерно на 15 px левее начала фургона (проверено полосой 1:1 на границе);
  - затем уменьшено до 1920×1080;
  - номеров не видно: кабина снята сбоку, машина вдали размером в несколько пикселей;
  - на двери кабины слабо видно название модели грузовика («GIGA», ≈ 35×8 px на 1920). Это модель техники, не перевозчик. Под оверлеем оно почти не заметно.
- **`klient1.webp`** (2592×1728). Мужчина в костюме поправляет галстук, лица нет в кадре. На циферблате часов название марки не читается даже 1:1. Из него сделан **`company-partner.webp`**: весь кадр, уменьшен до 1000×667.
  - alt: «Mężczyzna w garniturze poprawia krawat, widoczne dłonie i zegarek» / «A man in a suit adjusting his tie, with his hands and watch in view». Без слов «nasz pracownik».
- **Отброшены:**
  - `logistyka1.webp` (прежний фон первого экрана): логотипы CMA CGM и UASC на контейнерах;
  - `luklogCar.webp` и `main.webp` (собственный брендированный грузовик): уже используются на главной, а `main.webp` — её первый экран. Светлые стены `luklogCar` к тому же плохо подходят под белый текст;
  - `klient.webp`: узнаваемое лицо.
- **Качество** (сравнение фрагментов 1:1 с исходным PNG, `tasks/evidence/049-quality-*.png`):
  - hero: q70 133 520 Б, q75 142 258 Б, q78 159 774 Б, q80 174 588 Б, q85 213 906 Б. На асфальте, траве, кабине и небе q75 глазом не отличается от исходника и q85, поэтому выбран q75. Исходник сам сжатый webp.
  - фото блока: q75 16 968 Б, q80 20 936 Б, q82 22 896 Б, q85 26 740 Б. На q75 слабеют тонкие полоски на ткани костюма, поэтому выбран q82, как у остальных фото блоков.
- Кодирование: `cwebp -m 6 -sharp_yuv -metadata none`, как в 041. Оба файла декодируются, сервер отдаёт их с кодом 200.
- Новых стоковых фото нет.

## Проверки

Headless Chrome, сервер `http://127.0.0.1:8765`, согласие cookie выставлено. Скрипты:

- `tasks/evidence/049-check.mjs.txt` — скрипт 047 с путями 049;
- `tasks/evidence/049-interact.mjs.txt` — якорь и меню.

Сводка — `tasks/evidence/049-checks.txt`. Все прогоны — на финальной версии.

- **Ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920**, обе страницы (18 из 18):
  - `scrollWidth` равен ширине окна, элементов за краем 0;
  - один `h1`, пропусков уровней 0;
  - картинок без `alt` 0;
  - внешних запросов 0 (21–23 запроса, все на `127.0.0.1`);
  - неудачных запросов 0 во всех прогонах.
- **Контраст текста на фото** (метод 042: текст прозрачный, кнопка скрыта, самый светлый пиксель под каждой строкой):
  - `h1` — от 8,58 до 10,27;
  - подзаголовок — от **4,79** (EN, 1024) и 5,32 (PL, 1024) до 9,41;
  - на 1280 — 6,09 / 7,65, на остальных ширинах 6,53–9,41.
  - Требование 4,5:1 выполнено на всех 9 ширинах обеих страниц.
  - На 1024 конец первой строки подзаголовка приходится на светлое небо рядом с солнцем (≈ 58 % ширины, оверлей там ≈ 0,6).
  - В процессе пробовался более плотный оверлей только для этой страницы (`.company-hero::after` в `company.css`): худший подзаголовок 7,30 (EN, 1024). Его убрал, чтобы первый экран выглядел так же, как на страницах услуг: требование выполняется и без него, а запас (4,79) больше, чем у `spedycja` (4,61). Если нужен больший запас, это правило можно вернуть, оно на 12 строк.
- **axe-core 4.10.2** (1440): обе страницы — только `link-name` ×4 (пустые соцссылки шапки, известная проблема).
- **Картинки.**
  - Hero: `alt=""`, `width`/`height`, `fetchpriority="high"`, без lazy.
  - Фото блока: осмысленный alt, `width="1000" height="667"`, `loading="lazy"`, `decoding="async"`.
- **Переключатель языка.** На обеих страницах: Polski → `/about.html`, English → `/en/about.html`. hreflang pl/en/x-default одинаковые.
- **Меню.** В шапке у «O Firmie» / «About us» стоит `aria-current="page"`, пункт выделен (снимки 1440). У кнопки «Usługi» класса `is-current` нет — это правильно.
- **Без `mdb.min.js`** (390, обе страницы) работают:
  - гамбургер (открывается и закрывается);
  - выпадающее «Usługi»;
  - меню языка.

  Ошибок JS 0. Шапка использует свой скрипт, а не MDB. `data-mdb-toggle` больше нет ни на одной странице. На `index`, `documents`, `contact` `mdb.min.js` и раньше не было.
- **Якорь `about.html#logist`.**
  - На 1440 секция сразу оказывается вверху окна (`top = 0`).
  - На 390 без доработки она оставалась на 133 px ниже верха окна: браузер прокручивает к якорю до того, как jQuery вставит шапку высотой 133 px.
  - Это было и на прежней странице. Проверено на её копии: временный `python3 -m http.server 8799` в скретчпаде, после замера остановлен по PID. Там тоже `top = 133`.
  - После колбэка в `.load("header.html", …)` — `top = 0` на 390 и 1440 обеих страниц.
  - Ссылок на `#logist` внутри сайта сейчас нет (grep).
- **Ссылки в `main`.** Две кнопки ведут на `contact.html`, четыре карточки — на страницы услуг, ссылка «Dokumenty do pobrania» — на `documents.html`. Все в той же папке.

## Снимки (`tasks/evidence/`)

Полностраничные, согласие cookie принято:

- до: `049-before-about-390.png`, `049-before-about-1440.png`, `049-before-en_about-390.png`, `049-before-en_about-1440.png`;
- после: `049-after-about-390.png`, `049-after-about-1440.png`, `049-after-en_about-390.png`, `049-after-en_about-1440.png`;
- качество фото: `049-quality-hero-road.png`, `049-quality-hero-cab.png`, `049-quality-partner.png`;
- `049-checks.txt`, `049-check.mjs.txt`, `049-interact.mjs.txt`.

Перед снимком скрипт прокручивает страницу и переключает незагруженные lazy-картинки на `eager`. На PL 390 фото блока догрузилось этим переключением. На всех снимках все картинки загружены (`complete=true`).

## Ограничения и замечания

- **Фото первого экрана.** Судя по иероглифам на фургоне (в кадр не попали), снято не в Польше. На странице это никак не утверждается (`alt=""`), но вид у фото не польский. Если нужно, его можно заменить стоковым по правилам 041.
- **Источник `about.webp` и `klient1.webp` в проекте не записан** — это отмечено в `CREDITS.md`, как для `spedycja.webp` в 047.
- **Неиспользуемые файлы.** Можно удалить отдельной задачей: `css/about.css` и фото, которые сейчас не показываются, — `media/logistyka1.webp`, `media/klient1.webp`, `media/about.webp` (два последних — исходники новых файлов). Правило task-030 для EN-вкладок в `css/about.css` теперь ни на что не действует.
- **Скрипт страницы чуть отличается от шаблона:** колбэк прокрутки к якорю. На страницах услуг его нет, там якорей нет.
- **`srcset` нет**, как у страниц услуг. На телефоне грузятся hero 139 КБ и фото блока 22 КБ.
- Статус `tasks/049-about-redesign.md` не менялся («Ожидает»).
- Git-команды, меняющие дерево, не запускались. Сервер :8765 не останавливался. Все запущенные мной headless Chrome и временный сервер :8799 завершены: в `ps` нет процессов с профилями из `scratchpad/049/`.

## Дополнение оркестратора (2026-12-20)

По замечанию из 051: на 390 px `about.html#logist` останавливался на 32 px ниже секции (плавная прокрутка Bootstrap). В обеих версиях `scrollIntoView()` заменён на `scrollIntoView({ behavior: 'instant' })`; проверено: top = 0 / −2 px на 390 и 1440.
