# Отчёт по заданию 027 — Контакты: доступность и SEO

Статус: принято оркестратором.

На `contact.html` закрыты находки A11Y-15, A11Y-17, A11Y-23 (имена ссылок-иконок и `rel`), A11Y-30 и часть SEO-08, которая относится к этой странице. Все они из `tasks/SEO-ACCESSIBILITY.md`. Изменены только `contact.html` и `css/contact.css`. Тексты, ссылки, `target`, иконки, раскладка из задания 011 и закомментированная форма не менялись. Видимое изменение одно: до 575.98 px фото в hero под «Kontakt» стало темнее. На 1440 px снимки до и после совпадают попиксельно.

## Изменения

- **A11Y-17.** `<header id="header"></header>` → `<div id="header"></div>` (`contact.html:22`) и `<footer id="footer"></footer>` → `<div id="footer"></div>` (`contact.html:83`). Так уже сделано на остальных страницах. `$("#header").load(...)` и `$("#footer").load(...)` ищут элемент по id, поэтому скрипт не менялся. Селекторов `#header`/`#footer` в `css/` нет. Правило `footer { font-family: Raleway }` из `css/footer.css` по-прежнему действует на внутренний `footer` фрагмента: `font-family` подвала и его `p` до и после `Raleway, sans-serif`.
- **A11Y-15.** `<h1 class="s1-title my-5">Dane kontaktowe</h1>` → `<h2 class="h1 s1-title my-5">Dane kontaktowe</h2>` (`contact.html:31`). Это схема из принятой задачи 026. Класса `.s1-title` на этой странице нет: он определён только в `css/index.css`, а этот файл здесь не подключён. Поэтому размер заголовку задавал Bootstrap `h1`: `calc(1.375rem + 1.5vw)`, от 1200 px `2.5rem`. Bootstrap-класс `.h1` даёт тот же размер. Его специфичность (0,1,0) выше, чем у `h2` (0,0,1). `font-weight` 500, `line-height` 1.2 и `margin-bottom` у `h1` и `h2` одинаковые, отступы задаёт `my-5`. `h1` «Kontakt» в hero и закомментированный `<h1 class="mb-5 sub lub">lub</h1>` внутри комментария формы не трогали.
- **A11Y-23.** Изменён `alt` у иконок внутри ссылок: `alt="Biuro"` → `alt="Otwórz mapę dojazdu do biura"` (`contact.html:38`) и `alt="Kontakt"` → `alt="Zadzwoń pod numer +48 574 317 777"` (`contact.html:46`). Тексты взяты из критериев аудита, это те же имена, что у ссылок подвала. Ссылке на карту добавлен `rel="noopener noreferrer"` (`contact.html:37`), как в подвале.
  Почему `alt`, а не `aria-label` на `<a>` и `alt=""`, как в подвале: у каждой ссылки единственное содержимое — эта картинка, и имя ссылки вычисляется из её `alt`. Правка `alt` — минимальный diff без новых атрибутов, и в AX-дереве у ссылки и картинки одно и то же осмысленное имя. Видимые подписи «Biuro»/«Kontakt» — это отдельные `<p class="s1-card-header">` вне ссылок, их не трогали. `href`, `target="_blank"`, классы (`black-text`, `s1-card-image mb-3`) и `width`/`height` 60 остались прежними.
- **SEO-08 (часть для contact).** Удалены ровно две строки перед `</body>`: `<script src="js/contact.js"></script>` (файла нет, 404) и `<script src="https://smtpjs.com/v3/smtp.js"></script>` (ERR_BLOCKED_BY_ORB). Закомментированная форма (строки 58–81) совпадает с исходной побайтно: `sed -n 58,81p` исходного и текущего файла, `cmp` → exit 0. Перевода строки в конце `contact.html` по-прежнему нет.
- **A11Y-30.** В конец `css/contact.css` добавлен отдельный блок (строки 85–89). Правила выше не менялись:

  ```css
  @media (max-width: 575.98px) {
    .welcome-bg-contact {
      background-image: linear-gradient(90deg, #003366 0%, rgba(0, 51, 102, 0.40) 40%, rgba(0, 51, 102, 0.40) 100%), url("../media/contact.webp");
    }
  }
  ```

  Меняется только `background-image`. `background-size: cover`, `background-position: 50% 100%` и `no-repeat` остаются из основного правила (computed до и после одинаковые на всех 9 ширинах), изображение то же. Форма градиента сохранена: слева тот же `#003366`, а вместо полной прозрачности от 40 % лежит равномерная синяя вуаль с alpha 0.40. При alpha 0 получается ровно исходный градиент. Брейкпоинт 575.98 выбран для единообразия с index и documents. Выбор alpha описан в разделе «Перебор градиента». `text-shadow` не использовался.

Diff против снимка оркестратора (`scratchpad/027/pre/owned.tar`, распакован в `scratchpad/027/orig/`): `/private/tmp/claude-501/s/081452035978/scratchpad/027/owned.diff` (повтор после правки — `scratchpad/027/w4/owned-after.diff`). В нём только 5 описанных правок в `contact.html` (2 обёртки, `h1`→`h2.h1`, `rel`, 2 `alt`, удаление 2 `<script>`) и новый блок `@media` в `css/contact.css`.

## Проверки

Замеры «до» сделаны 2026-12-18 до правки на том же рабочем дереве (`scratchpad/027/w1`, `w2`, `w3`, `before-shot.json`). Замеры «после» повторены независимо 2026-12-19 в отдельных папках `scratchpad/027/w4` (shot.mjs, снимки, хэши, HTTP, diff, файлы), `w5` (геометрия и computed-стили на 9 ширинах, DOM и AX на 390/1440) и `w6` (p5 на реальном файле, axe). Попиксельное сравнение — `scratchpad/027/me/pixdiff2.mjs`, результат в `me/pixdiff.txt`. Все прогоны после правки: `failedRequests` пуст, CDN, Raleway и header загрузились, коды выхода 0, перезапусков не понадобилось. Затем в папках `scratchpad/027/v1` (landmarks, заголовки, ссылки и AX на 390/1440, `grep` ссылок и текстов), `v2` (p5, axe, shot.mjs на 9 ширинах, SHA-256) и `v3` (diff, `cmp` формы, `diff --check`, конец файла, CR, попиксельное сравнение, просмотр всех 8 снимков) проверка повторена ещё раз независимо. Результаты совпали с приведёнными ниже числами, все хэши — с таблицей SHA-256.

Инструменты: `Q=/private/tmp/claude-501/s/081452035978/scratchpad/013-me/q013.mjs`. Для p5 и axe — копия `probe013b.mjs` в `scratchpad/027/probe027.mjs`: в `PHOTO` оставлен только `contact`, ширины 320/375/390/430/576/768/1440 (переменная `WIDTHS`), профиль Chrome в папке 027, в `runAxe` только `contact` в режимах clean и cookie. Добавлена необязательная подстановка стиля `EXTRA_CSS` для перебора. Логика `photoMeasure` не менялась, diff с оригиналом: `scratchpad/027/w3/probe-diff.txt`.

### Landmarks (q013 --ax, cookie)

`node $Q contact <w> cookie "[...document.querySelectorAll('header,nav,main,footer')].map(e => { let d = 0; for (let p = e.parentElement; p; p = p.parentElement) if (p.matches('header,nav,main,footer')) d++; return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ' depth=' + d; })" --ax`

| Ширина | До | После |
| --- | --- | --- |
| 390 | header#header depth=0, header depth=1, nav depth=2 ×2, main depth=0, footer#footer depth=0, footer depth=1 | header depth=0, nav depth=1 ×2, main depth=0, footer depth=0 |
| 1440 | то же | то же, что на 390 |

AX-дерево: до правки 2 `banner` и 2 `contentinfo`, после — ровно 1 `banner` и 1 `contentinfo` (390 и 1440).

### Заголовки (q013, cookie)

| Ширина | До | После |
| --- | --- | --- |
| 390 | H1 Kontakt, H1 Dane kontaktowe, H1 Luklog™ [footer], H1 Dane kontaktowe [footer] | H1 Kontakt, H2 Dane kontaktowe, H1 Luklog™ [footer], H1 Dane kontaktowe [footer] |
| 1440 | то же | то же, что на 390 |

`document.querySelectorAll('h1:not(footer h1)').length`: до 2, после 1 («Kontakt»), на 390 и 1440. В подвале остаются 2 `h1`: это A11Y-09, задача 019. «Один `h1` на всей странице» будет только вместе с ней.

### Computed-стили «Dane kontaktowe» и геометрия (9 ширин, cookie)

Сравнение `scratchpad/027/w5/cmp.mjs`: плоский diff всех полей замера «до» (`w2/geom-before-<w>.json`) и «после» (`w5/geom-after-<w>.json`). На всех 9 ширинах отличаются только `headerTag` HEADER→DIV, `footerTag` FOOTER→DIV, `sectionTitle.cs.tag` H1→H2, `sectionTitle.cs.cls` и на 320–430 `heroBg.image`. Все размеры, отступы, цвета, шрифты, координаты и `background-size/position/repeat` совпадают. `fontFamily` у всех ширин `Raleway, sans-serif`, цвет `rgb(33, 37, 41)`, `letter-spacing` normal, `font-weight` 500, margin 48/48.

| Ширина | Высота страницы до / после | hero y / высота | font-size до / после | line-height до / после | Заголовок y, высота до / после | `.sub` y | Карточки x×y | `#footer` y |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 320 | 1829 / 1829 | 133.08 / 244.5 | 26.8px / 26.8px | 32.16px / 32.16px | 425.58, 32.16 / 425.58, 32.16 | 505.73 | 12×645.73; 12×1019.73 | 1419.73 |
| 375 | 1830 / 1830 | 133.08 / 244.5 | 27.625px / 27.625px | 33.15px / 33.15px | 425.58, 33.14 / 425.58, 33.14 | 506.72 | 37.5×646.72; 37.5×1020.72 | 1420.72 |
| 390 | 1831 / 1831 | 133.08 / 244.5 | 27.85px / 27.85px | 33.42px / 33.42px | 425.58, 33.41 / 425.58, 33.41 | 506.98 | 45×646.98; 45×1020.98 | 1420.98 |
| 430 | 1831 / 1831 | 133.08 / 244.5 | 28.45px / 28.45px | 34.14px / 34.14px | 425.58, 34.14 / 425.58, 34.14 | 507.72 | 65×647.72; 65×1021.72 | 1421.72 |
| 768 | 1424 / 1424 | 194.08 / 244.5 | 33.52px / 33.52px | 40.224px / 40.224px | 486.58, 40.22 / 486.58, 40.22 | 574.8 | 60×690.8; 408×690.8 | 1090.8 |
| 1024 | 1404 / 1404 | 194.08 / 244.5 | 37.36px / 37.36px | 44.832px / 44.832px | 486.58, 44.83 / 486.58, 44.83 | 579.41 | 188×695.41; 536×695.41 | 1095.41 |
| 1280 | 1407 / 1407 | 194.08 / 244.5 | 40px / 40px | 48px / 48px | 486.58, 48 / 486.58, 48 | 582.58 | 316×698.58; 664×698.58 | 1098.58 |
| 1440 | 1407 / 1407 | 194.08 / 244.5 | 40px / 40px | 48px / 48px | 486.58, 48 / 486.58, 48 | 582.58 | 396×698.58; 744×698.58 | 1098.58 |
| 1920 | 1407 / 1407 | 194.08 / 244.5 | 40px / 40px | 48px / 48px | 486.58, 48 / 486.58, 48 | 582.58 | 636×698.58; 984×698.58 | 1098.58 |

Размер обеих карточек 300×350 (на 320 px 296×350), иконки 60×60. Высоты страницы совпадают с эталоном задания 011 (1829/1830/1831/1831/1424/1404/1407/1407/1407). Карточки на 1440: x=396–696 и 744–1044, y≈699, как в отчёте 011.

### Ссылки-иконки (q013 --ax, cookie)

`node $Q contact <w> cookie "[...document.querySelectorAll('.s1-card-contact a')].map(a => a.getAttribute('href') + ' target=' + a.target + ' rel=' + a.rel)" --ax`

| | До (390 и 1440) | После (390 и 1440) |
| --- | --- | --- |
| Ссылка на карту | `link "Biuro"`, `https://maps.app.goo.gl/hHfGeAt7Pdbi1keAA target=_blank rel=` | `link "Otwórz mapę dojazdu do biura"`, `… target=_blank rel=noopener noreferrer` |
| Иконка телефона | `link "Kontakt"`, `tel:+48574317777 target= rel=` | `link "Zadzwoń pod numer +48 574 317 777"`, `tel:+48574317777 target= rel=` |
| Номер в карточке | `link "+48 574 317 777"` | без изменений |
| E-mail в карточке | `link "info@luklog.pl"` | без изменений |

В AX-дереве после правки ссылки-иконки карточек и подвала называются одинаково и ведут на одни и те же адреса. Это допустимо: одинаковое имя означает одинаковую цель.

### failedRequests

| Прогон | До | После |
| --- | --- | --- |
| shot.mjs, 9 ширин | `404 /js/contact.js` + `FAIL net::ERR_BLOCKED_BY_ORB` (smtp.js, на каждой ширине) | `[]` |
| q013 390 / 1440 | `404 /js/contact.js`, `FAIL net::ERR_BLOCKED_BY_ORB` | `[]` |
| probe027 photo, 7 ширин | failed=1 на каждой ширине | failed=0 |

Сбойных запросов от общих фрагментов шапки и подвала нет.

### axe-core 4.10.2 (probe027, только contact, 390 и 1440, режимы clean и cookie)

| Ширина | До | После |
| --- | --- | --- |
| 390 | landmark-banner-is-top-level ×1, landmark-contentinfo-is-top-level ×1, landmark-no-duplicate-banner ×1, landmark-no-duplicate-contentinfo ×1, landmark-unique ×3 (`#header`, `.navbar-expand-md`, `#footer`) | landmark-unique ×1 (`.navbar-expand-md`) |
| 1440 | то же + color-contrast ×2, link-name ×4 | color-contrast ×2, landmark-unique ×1 (`.navbar-expand-md`), link-name ×4 |

Режимы clean и cookie дали одинаковый результат. Четырёх landmark-правил из критериев приёмки после правки нет ни на одной ширине. Оставшиеся нарушения относятся к общим фрагментам и другим задачам:
- color-contrast ×2: `p:nth-child(1)` и `p:nth-child(3)` в верхней полосе шапки, `#828282` на `#f8f9fa`, 3.64:1 (A11Y-25/26, шапка, задача 021);
- link-name ×4: `.nav-link[href="#"]` в шапке без доступного имени (A11Y-01, шапка, задача 021);
- landmark-unique ×1: `.navbar-expand-md`, два `navigation` с пустыми именами (A11Y-06, шапка, задача 021).

### A11Y-30: p5 для `#welcome-title-contact` (метод аудита, photoMeasure)

Команда: `cd /private/tmp/claude-501/s/081452035978/scratchpad/027 && timeout -k 5 120 node probe027.mjs photo w6/photo-after` (второй аргумент — папка вывода, обязателен; для axe — `node probe027.mjs axe w6/axe-after`). Требование: 3.0 (крупный текст, 48px/700).

| Ширина | До: min / p5 / p25 / med | После: min / p5 / p25 / med |
| ---: | --- | --- |
| 320 | 1.38 / **1.57** / 2.05 / 5.67 | 2.98 / **3.30** / 4.02 / 8.02 |
| 375 | 1.40 / **1.52** / 2.09 / 7.03 | 2.99 / **3.21** / 4.08 / 9.06 |
| 390 | 1.38 / **1.51** / 2.06 / 7.96 | 2.98 / **3.18** / 4.03 / 9.70 |
| 430 | 1.37 / **1.49** / 2.42 / 12.73 | 2.95 / **3.14** / 4.52 / 12.73 |
| 576 (справочно) | 4.26 / 7.08 / 13.08 / 15.05 | без изменений |
| 768 (справочно) | 7.76 / 10.29 / 12.75 / 13.51 | без изменений |
| 1440 | 3.57 / **4.16** / 6.09 / 7.52 | без изменений |

До правки доля пикселей ниже 3.0 была 0.28–0.39, после — 0. Самый светлый фон под буквами на 390 px был `#dfdadc`, стал `#8697ad`. Computed `background-image` на 576, 768 и 1440 — исходный градиент (`rgba(0, 51, 102, 0) 40%`), правило там не действует.

### Перебор градиента

Значения подставлялись через `EXTRA_CSS` (стиль в `<head>` после загрузки) на ещё не изменённом файле, `scratchpad/027/w3/sweep-*.log` и `scratchpad/027/me/fine-*.log`. Итоговые числа для 0.40 сняты на реальном файле (таблица выше) и совпали с перебором.

| alpha | p5 320 | p5 375 | p5 390 | p5 430 | min по 4 ширинам |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 0 (исходно) | 1.57 | 1.52 | 1.51 | 1.49 | 1.49 |
| 0.30 | 2.71 | 2.62 | 2.62 | 2.58 | 2.58 |
| 0.35 | 2.97 | 2.88 | 2.86 | 2.83 | 2.83 |
| 0.36 | 3.05 | 2.94 | 2.94 | 2.90 | 2.90 |
| 0.37 | 3.09 | 3.00 | 2.98 | 2.94 | 2.94 |
| 0.38 | 3.17 | 3.07 | 3.05 | 3.02 | 3.02 |
| 0.39 | 3.22 | 3.13 | 3.10 | 3.06 | 3.06 |
| **0.40** | **3.30** | **3.21** | **3.18** | **3.14** | **3.14** |
| 0.45 | 3.66 | 3.58 | 3.55 | 3.50 | 3.50 |
| 0.50 | 4.08 | 4.00 | 3.96 | 3.94 | 3.94 |

Минимальное alpha, при котором p5 ≥ 3.0 на всех четырёх ширинах, — 0.38, но запас на 430 px всего 0.02. Минимальное alpha с запасом ≥ 3.1 на всех четырёх ширинах — 0.40 (при 0.39 на 430 px 3.06). Выбрано 0.40.

### Попиксельное сравнение снимков

`node /private/tmp/claude-501/s/081452035978/scratchpad/027/me/pixdiff2.mjs`. Регионы по замеренной геометрии; «diff>0» — пиксели, у которых отличается хотя бы один канал.

| Снимок | Шапка | Hero | Контент (заголовок, текст, карточки) | Подвал |
| --- | --- | --- | --- | --- |
| 390 (--full, 390×1831) | 0 из 51 870 | 92 511 из 95 550, max 102, средняя яркость 119.7 → 95.0 | 0 из 406 770 | 0 из 159 900 |
| 1440 (--full, 1440×1407) | 0 из 279 360 | 0 из 352 800 | 0 из 950 400 | 0 из 443 520 |
| hero-320 (320×844) | 0 из 42 560 | 75 604 из 78 400, max 102, 123.8 → 98.1 | 0 из 149 120 | — |
| hero-430 (430×844) | 0 из 57 190 | 102 215 из 105 350, max 102, 118.8 → 94.2 | 0 из 200 380 | — |

На 1440 снимки идентичны полностью, даже без различий сглаживания. На телефонах отличается только фото в hero, текст «Kontakt», его положение и всё ниже hero не изменились. Визуально фото осталось узнаваемым (телефон, кнопки и дисплей видны), только темнее и синее.

### shot.mjs, 9 ширин (после)

`SCRATCH=/private/tmp/claude-501/s/081452035978/scratchpad node /private/tmp/claude-501/s/081452035978/scratchpad/shot.mjs http://127.0.0.1:8765/contact.html --shot-widths 390,1440 --out-prefix /Users/maksimuk/m.shumak/VSCodeProjects/luklog/tasks/evidence/027-after --full`

| Ширина | innerWidth | doc / body scrollWidth | Высота до / после | hasHorizontalScroll | raleway400 | headerLoaded | offscreen |
| ---: | ---: | --- | --- | --- | --- | --- | ---: |
| 320 | 320 | 320 / 320 | 1829 / 1829 | false | true | true | 0 |
| 375 | 375 | 375 / 375 | 1830 / 1830 | false | true | true | 0 |
| 390 | 390 | 390 / 390 | 1831 / 1831 | false | true | true | 0 |
| 430 | 430 | 430 / 430 | 1831 / 1831 | false | true | true | 0 |
| 768 | 768 | 768 / 768 | 1424 / 1424 | false | true | true | 0 |
| 1024 | 1024 | 1024 / 1024 | 1404 / 1404 | false | true | true | 0 |
| 1280 | 1280 | 1280 / 1280 | 1407 / 1407 | false | true | true | 0 |
| 1440 | 1440 | 1440 / 1440 | 1407 / 1407 | false | true | true | 0 |
| 1920 | 1920 | 1920 / 1920 | 1407 / 1407 | false | true | true | 0 |

До правки значения те же (`scratchpad/027/before-shot.json`), отличался только `failedRequests`.

### Ссылки и тексты

`grep -c` по `contact.html` после правки: `https://maps.app.goo.gl/hHfGeAt7Pdbi1keAA` 1, `tel:+48574317777` 2, `mailto:info@luklog.pl` 1. Видимые тексты на месте: «Biuro», «Kontakt», «+48 574 317 777», «info@luklog.pl», «Luklog sp z o.o.», «ul. Cieleśnica 14/1», «21-504 Cieleśnica, Polska», «NIP: 5372661663». Текст карточек в DOM до и после: `Biuro Luklog sp z o.o. ul. Cieleśnica 14/1 21-504 Cieleśnica, Polska NIP: 5372661663` и `Kontakt Tel/Fax: +48 574 317 777 Email: info@luklog.pl`.

### HTTP, файлы, SHA-256

HTTP 200 до и после: `contact.html`, `css/contact.css`, `media/contact.webp`, `media/carbon_location.svg`, `media/carbon_phone-voice.svg`.

| Файл | До | После |
| --- | --- | --- |
| `contact.html` | `c63e4beda1828a4d01a5b3db3d4f9d49fe7d3f3eceb8d2dc0ddab2fd1378eb72` | `dc4c732ba44dc479a4a683aba26777cf766009c3df19a6fa53fffcf1b87f134f` |
| `css/contact.css` | `8da08aede4c8835aa6b6451f0420a3e1b37a11bcd3f207d223136fcb7e8cb401` | `9851d76e39e49ad2ba7645262cb5e4b8897a4d723cbeb0b59f4e38ef4cf6d9cc` |
| `media/contact.webp` | `ab35fb9087b06d15aebfb40bf1f6465e570e2a8d0e17505a26c2699d40db4656` | не изменился |
| `media/carbon_location.svg` | `fc453dd4110328cf4b6cbb7ddfb39aebdba3a6bc884158ab6375f4fa749b62dc` | не изменился |
| `media/carbon_phone-voice.svg` | `e32ce4a479dd09f9a7ca110e72108757cfd23a0958d7ae86a5209a21df0d66cb` | не изменился |

Хэши чужих фрагментов в моменты съёмки. «До» — 2026-12-18 23:18:56 и 23:19:30 (`w1/hashes-at-shot-*.txt`), «после» — 2026-12-19 10:49:43 и 10:50:13 (`w4/hashes-at-shot-*.txt`). Все четыре файла в обоих замерах одинаковые, поэтому шапка и подвал на снимках до и после те же:

| Файл | SHA-256 (до и после) |
| --- | --- |
| `header.html` | `1f9c77bb233a55e2095fbf6f0e7e5dce45959610ef5800946ec4b520e3ed4225` |
| `footer.html` | `2ac02e1e35fccc4876810af2b3e2a5723628a4f8e865078a610e1968eb25fca3` |
| `css/header.css` | `28d7497ccce208aea0843dc36e958b5678f5e8bd62eeecde35e612df6c622d6d` |
| `css/footer.css` | `75f47d4b7db385ad8c311f07ecaed6a0e416f8b68b18c3f563917405ea481a86` |

`git --no-optional-locks -c core.whitespace=cr-at-eol diff --check -- contact.html css/contact.css`: без вывода, exit 0. CR в обоих файлах 0, окончания строк LF. `contact.html` заканчивается на `</html>` без перевода строки (было так же), `css/contact.css` — на `}\n`. `wc -l`: `contact.html` 86 → 84, `css/contact.css` 83 → 89.

Сверка списка `tasks/` и `tasks/evidence/` с `scratchpad/027/pre/tasks-ls.txt`: от этой задачи добавились только `tasks/027-contact-a11y-report.md` и 8 файлов `tasks/evidence/027-*`. Остальные новые файлы (`016-*`, `028-*`) принадлежат другим задачам. `tasks/027-contact-a11y.md` не менялся (2175 байт, mtime 2026-12-18 20:26).

## Замечено, но не исправлено

- **Предупреждение о новой вкладке (A11Y-23 → A11Y-36).** Ссылка на карту по-прежнему открывается в новой вкладке (`target="_blank"`), и ни имя, ни подпись об этом не предупреждают. Нужен ли текст вроде «(otwiera się w nowej karcie)» и какой именно, решает пользователь, как и для подвала. Текст не придумывался.
- **2 `h1` в подвале** («Luklog™», «Dane kontaktowe») — A11Y-09, задача 019. Пока она не принята, на странице 3 `h1`: «Kontakt» и два в подвале.
- **p5 на 576–767 px.** Правило ограничено 575.98 px. На 576 px p5 = 7.08, на 768 px 10.29, то есть выше 3.0 с большим запасом. Расширять правило на планшеты не нужно.
- **Форма и SMTP.** Закомментированная форма (строки 58–81) осталась как есть. Если её вернут, понадобится рабочий способ отправки: `js/contact.js` в репозитории нет, а smtpjs блокируется браузером (ORB) и требует ключей на клиенте. Это решение пользователя.
- **Нарушения axe из общих фрагментов** (шапка, задача 021): color-contrast `#828282` на `#f8f9fa` (3.64:1, A11Y-25/26), link-name у 4 ссылок `href="#"` на desktop (A11Y-01), landmark-unique у двух `navigation` без имени (A11Y-06).
- Сопутствующую чистку не делали: `col-xs-4`, вложенный `container-xl`, стили формы (`.s2-*`, `.lub`) остались.

## Снимки

- До, 390 px, вся страница: [evidence/027-before-390.png](evidence/027-before-390.png)
- После, 390 px, вся страница: [evidence/027-after-390.png](evidence/027-after-390.png)
- До, 1440 px, вся страница: [evidence/027-before-1440.png](evidence/027-before-1440.png)
- После, 1440 px, вся страница: [evidence/027-after-1440.png](evidence/027-after-1440.png)
- Hero до и после, 320 px: [evidence/027-before-hero-320.png](evidence/027-before-hero-320.png), [evidence/027-after-hero-320.png](evidence/027-after-hero-320.png)
- Hero до и после, 430 px: [evidence/027-before-hero-430.png](evidence/027-before-hero-430.png), [evidence/027-after-hero-430.png](evidence/027-after-hero-430.png)
