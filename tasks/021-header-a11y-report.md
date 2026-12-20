# Отчёт по заданию 021 — Шапка: доступность и разметка фрагмента

Статус: принято оркестратором.

В общей шапке (`header.html` + `css/header.css`, подключается через jQuery `.load()` на index, about, spedycja, livestock, documents, contact) закрыты находки SEO-05 (часть `header.html`), A11Y-04, A11Y-06, A11Y-08 и A11Y-25 из `tasks/SEO-ACCESSIBILITY.md`. Изменены только `header.html` и `css/header.css`. Тексты, классы, порядок элементов, `hr.myhrline`, инлайн-стили ссылок `tel:`/`mailto:`, цвет иконок `.social-icons` (`#BDBDBD`), тело скрипта гамбургера и стили фокуса не менялись. Оба файла остались с переводами строк CRLF, как в исходных.

Видимое изменение одно:

1. **Серый текст «Masz pytania?» и «lub» в верхней полосе шапки стал немного темнее**: `#828282` → `#727272` (A11Y-25). Полоса видна от 768 px, поэтому изменение есть только на 768 px и шире. Размер (14px), вес (500), положение и перенос не изменились: прямоугольники `[72,32,91.66,21]` и `[299.05,32,21.14,21]` при 1440 те же.

Остальные правки на вид не влияют: обёртка документа, тег `div` вместо первого `nav`, `alt` логотипа и `aria-current`. Это подтверждено попиксельным сравнением: на 390 0 отличающихся пикселей на всех 6 страницах, на 1440 отличаются 680 пикселей, все внутри двух `.contact-mini p`.

## Изменения

`header.html` (`1f9c77bb…4225` → `c76377467535e47e9c1dedde6dcd26a356a0cec127e8d59491cf48df47d3d5e2`, 84 → 81 строка):

- **SEO-05.** Удалены `<!DOCTYPE html>`, `<html lang="pl">`, пустая строка, `<head>`, `<meta charset="utf-8">`, `<title>Luklog</title>` (были строки 1–6), `</head>`, пустая строка, `<body>` (строки 8–10), `</body>`, пустая строка, `</html>` (строки 82–84). `<link rel="stylesheet" href="css/header.css">` теперь первая строка фрагмента (была 7) и стоит перед `<header>`. Поэтому `header.css` по-прежнему попадает в `#header` внутри `body`, после CSS страницы, и порядок каскада не изменился. `<script>` остался после `</header>`. Отступы оставшихся строк не менялись, чтобы diff был минимальным.
- **A11Y-06.** Первый `<nav class="navbar navbar-expand-md navbar-light bg-light">` (была строка 12, стала 3) → `<div class="navbar navbar-expand-md navbar-light bg-light">`, его `</nav>` (была 33, стала 24) → `</div>`. Классы те же. Второй `nav` (меню, строки 26–42) не менялся, `aria-label` не добавлен: подпись — это новый текст, решение пользователя. Селекторов по тегу `nav` в CSS проекта нет.
- **A11Y-08.** У логотипа (была строка 37, стала 28) `alt="logo"` → `alt="Luklog"`. `src="media/logo.webp"`, `width="132"`, `height="90"` и класс ссылки `navbar-brand` не менялись. Вариант с назначением ссылки («Luklog — strona główna») — решение пользователя, не взят.
- **A11Y-04.** Из ссылки «Strona główna» (была строка 44, стала 35) удалён захардкоженный `aria-current="page"`. В начало `<script>` добавлен отдельный IIFE (строки 45–52) и пустая строка перед IIFE гамбургера:

  ```js
  (() => {
      const currentPage = location.pathname.split("/").pop() || "index.html";
      document.querySelectorAll("#navbarNavAltMarkup a.nav-link").forEach((link) => {
          const linkPage = new URL(link.href, location.href).pathname.split("/").pop();
          if (linkPage === currentPage) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
      });
  })();
  ```

  Код стоит отдельно, поэтому ранние `return` скрипта гамбургера его не пропускают. Он работает только с 4 пунктами меню `#navbarNavAltMarkup a.nav-link`, логотип (тоже `href="index.html"`) не затрагивается. Класс `active` и стили для `[aria-current]` не добавлены: Bootstrap стилизует `.active`, и вид меню изменился бы. jQuery `.load()` выполняет инлайн-скрипт после вставки разметки (на этом же держится скрипт гамбургера), поэтому ссылки к этому моменту уже в DOM. Тело IIFE гамбургера (строки 54–80) не менялось.

`css/header.css` (`28d7497c…2d6d` → `7bda779beafb09d1e8ec0ef80bf97dddf5bfc4467989d0cb4565aa8e4a12491d`):

- **A11Y-25.** В `.contact-mini` (строка 23) `color: #828282;` → `color: #727272;`. Это самый светлый нейтральный серый с контрастом ≥ 4.5:1 к фону `#f8f9fa`. Контраст по WCAG (sRGB, L = 0.2126R + 0.7152G + 0.0722B, (L1 + 0.05) / (L2 + 0.05)): `#828282` = 3.646, `#737373` = 4.498 (не проходит), `#6c757d` = 4.449 (не проходит), `#727272` = 4.564 (проходит). Тот же цвет взят в принятом 024 для `.s1_text`. `!important` и повышение специфичности не понадобились: `header.css` подключается после CSS страниц, и при равной специфичности его правило побеждает. Это подтверждено замером на index и livestock, где в `css/index.css:19–25` и `css/livestock.css:19–25` остались дубли `.contact-mini` со старым `#828282` (см. «A11Y-25»).

Полный diff против снимка оркестратора (`diff <(tar xOf scratchpad/021/pre/owned.tar header.html) header.html`, вывод без `\r`):

```
1,6d0     DOCTYPE, html, пустая, head, meta charset, title Luklog
8,10d1    /head, пустая, body
12c3      <nav class="navbar navbar-expand-md …"> → <div class="navbar navbar-expand-md …">
33c24     </nav> → </div>
37c28     alt="logo" → alt="Luklog"
44c35     <a class="nav-link" aria-current="page" href="index.html"> → <a class="nav-link" href="index.html">
54a46,54  7 строк IIFE aria-current + пустая строка + "(() => {" гамбургера (сдвиг совпадения diff)
82,84d81  /body, пустая, /html
```

Для `css/header.css` diff — одна строка `23c23` (`#828282` → `#727272`). CR в конце каждой строки: `header.html` 81 из 81, `css/header.css` 57 из 57.

### Что сознательно не тронуто

- **A11Y-01** — 4 соцссылки `.social-icons a.nav-link` с `href="#"` и без доступного имени. Нужны адреса профилей и подписи, это решение пользователя. axe по-прежнему даёт `link-name` ×4 при 1440.
- **A11Y-05** — `aria-label="Toggle navigation"` у гамбургера (английский текст на польском сайте). `aria-controls="navbarNavAltMarkup"` и `aria-expanded` тоже не менялись.
- **A11Y-07** — ссылка пропуска к контенту не добавлена.
- Подписи (`aria-label`) для `nav` не добавлены: после правки на странице один `nav`, и `landmark-unique` больше не срабатывает.
- Дубли `.contact-mini` с `#828282` в `css/index.css` и `css/livestock.css` — файлы других заданий. Они перекрываются правилом `header.css`.

## Проверки

S = `/private/tmp/claude-501/s/081452035978/scratchpad`, Q = `$S/013-me/q013.mjs`, P = `$S/013-me/probe013b.mjs`. Замеры «до» сняты в 20:43:45–20:48:37 до первой правки (`header.html` изменён в 20:49:27, `css/header.css` в 20:49:31): `scratchpad/021/before` (shot.mjs), `q-before` (q013), `dom-before` (dom013), `axe-before`. «После» — 23:30–23:34: `after`, `q-after2`, `dom-after`, `axe-after`; сводки в `w-shot`, `w-dom`, `w-q`. q013 — в режиме cookie (без баннера), axe — в чистом профиле, как в аудите. Выражение q013 для всех замеров одно: `scratchpad/021/q-before/expr.js`, оно возвращает title, `body title, body meta`, `#header title, #header meta`, список CSS, aria-current, `#header .active`, `nav, [role=navigation]`, логотип, тексты меню, `.contact-mini p`, прямоугольник `#header`, атрибуты гамбургера, href соцссылок, инлайн-стили ссылок `tel:`/`mailto:`.

### Сводка по находкам

| Находка | Критерий приёмки | До | После | Команда / скрипт |
| --- | --- | --- | --- | --- |
| SEO-05 (header) | `body title, body meta` = 0, `#header title, #header meta` = 0; title страницы прежний; `header.css` после CSS страницы | 2 и 2 на 6 страницах × 5 ширин | 0 и 0 на 6 страницах × 5 ширин (390/768/1024/1440/1920); title Luklog / O Nas / Spedycja / Livestock / Dokumenty / Kontakt | `node $Q <page> <w> cookie "$(cat q-before/expr.js)"` |
| A11Y-04 | `aria-current="page"` только у пункта текущей страницы, у логотипа нет; `#header .active` = 0 | «Strona główna -> index.html = page» на всех 6 страницах | index → «Strona główna», about → «O Firmie», documents → «Dokumenty», contact → «Kontakt», spedycja и livestock → `[]`; у логотипа нет; `.active` 0 | то же; `node node-test/match.mjs` |
| A11Y-06 | `nav, [role=navigation]` = 1; в landmarks 1 navigation; нет axe `landmark-unique` | 2; landmarks с `nav.navbar-expand-md` и `nav.navbar-expand-lg`; `landmark-unique` ×1 (`.navbar-expand-md`) на 6 страницах при 390 и 1440 | 1 на 6 страницах × 5 ширин; в dom013 1 navigation (24 из 24 прогонов); `landmark-unique` нет | q013; dom013; `node $P axe scratchpad/021/axe-after` |
| A11Y-08 | alt логотипа «Luklog», в AX link «Luklog» index.html, link «logo» нет; src/размеры прежние | alt «logo», AX link «logo» и image «logo» | alt «Luklog», AX link «Luklog» index.html и image «Luklog» media/logo.webp, «logo» 0 раз; `media/logo.webp` 132×90 | `node $Q <page> 1440 cookie "…" --ax` |
| A11Y-25 | у обоих `.contact-mini p` контраст ≥ 4.5 при 768/1024/1440/1920; нет axe `color-contrast` на них | `rgb(130, 130, 130)`, 3.646; axe `color-contrast` ×2 (cr 3.64) на 6 страницах при 1440 | `rgb(114, 114, 114)`, 14px, 500, фон `rgb(248, 249, 250)`, 4.564 на 6 страницах × 5 ширин; `color-contrast` в violations нет | q013; axe |

### SEO-05: обёртка документа

`node $Q <page> <w> cookie "$(cat q-before/expr.js)"`, 6 страниц × 390/768/1024/1440/1920, 30 прогонов до и 30 после, все exit 0:

- `document.querySelectorAll('body title, body meta').length`: до 2 во всех 30, после 0 во всех 30. `#header title, #header meta`: до 2, после 0. После задания 019 в подвале этих элементов уже не было, поэтому теперь их нет в `body` совсем.
- `document.title` до и после одинаковый: Luklog / O Nas / Spedycja / Livestock / Dokumenty / Kontakt.
- Список `link[rel=stylesheet]` при 1440 (до и после одинаковый): `css/header.css [in #header]` на 5-м месте после `css/index.css`, `css/about.css`, `/css/livestock.css`, `css/documents.css`, `css/contact.css` (4-е место); на spedycja на 6-м месте после `css/about.css`, `css/spedycja.css?version=2`.
- dom013 (`inBody`): до `meta charset=utf-8` и `title Luklog` в `body` на 24 из 24 прогонов, после их нет ни в одном; `link css/header.css` есть во всех 24.
- Кодировка: тексты меню `["Strona główna","O Firmie","Dokumenty","Kontakt"]` во всех 30 прогонах после, «Masz pytania?» и «lub» без искажений. Страницы задают `<meta charset>` сами. Фрагмент приходит через XHR (сервер отдаёт `Content-type: text/html` без charset), и браузер декодирует его как UTF-8. `meta` внутри фрагмента на это не влияла, поэтому её удаление кодировку не меняет.

### A11Y-04: aria-current

q013, поле `ariaCurrent` = `[...document.querySelectorAll('[aria-current]')].map(a => a.textContent.trim() + ' -> ' + a.getAttribute('href') + ' = ' + a.getAttribute('aria-current'))`, одинаково на 390, 768, 1024, 1440 и 1920:

| Страница | До | После | `#header .active` до / после | aria-current у логотипа |
| --- | --- | --- | --- | --- |
| index | `Strona główna -> index.html = page` | `Strona główna -> index.html = page` | 0 / 0 | нет |
| about | `Strona główna -> index.html = page` | `O Firmie -> about.html = page` | 0 / 0 | нет |
| spedycja | `Strona główna -> index.html = page` | `[]` | 0 / 0 | нет |
| livestock | `Strona główna -> index.html = page` | `[]` | 0 / 0 | нет |
| documents | `Strona główna -> index.html = page` | `Dokumenty -> documents.html = page` | 0 / 0 | нет |
| contact | `Strona główna -> index.html = page` | `Kontakt -> contact.html = page` | 0 / 0 | нет |

dom013 после (24 прогона, clean и cookie) даёт то же. На spedycja и livestock пункта меню нет, поэтому `aria-current` не ставится никому. Это и есть правильное поведение: метка не должна указывать на другую страницу.

Логика сопоставления адреса проверена той же формулой вне браузера (`node scratchpad/021/node-test/match.mjs`, меню `index.html, about.html, documents.html, contact.html`, база `http://127.0.0.1:8765/`):

```
"/" -> pathname "/" currentPage index.html aria-current: ["index.html"]
"" -> pathname "/" currentPage index.html aria-current: ["index.html"]
"/index.html" -> pathname "/index.html" currentPage index.html aria-current: ["index.html"]
"/about.html" -> pathname "/about.html" currentPage about.html aria-current: ["about.html"]
"/sub/about.html" -> pathname "/sub/about.html" currentPage about.html aria-current: ["about.html"]
"/spedycja.html" -> pathname "/spedycja.html" currentPage spedycja.html aria-current: []
"/about.html?x=1#logist" -> pathname "/about.html" currentPage about.html aria-current: ["about.html"]
```

### A11Y-06: одна навигация

- q013 `document.querySelectorAll('nav, [role=navigation]').length`: до 2 во всех 30 прогонах (`NAV.navbar navbar-expand-md …`, `NAV.navbar navbar-expand-lg …`), после 1 во всех 30 (6 страниц × 390/768/1024/1440/1920), `navs = ["NAV.navbar navbar-expand-lg navbar-light bg-light"]`.
- dom013 (`timeout -k 5 600 node $S/013-w3/dom013.mjs $S/021/dom-after index about spedycja livestock documents contact`, exit 0, 24 JSON): ландмарки до `header, nav.navbar-expand-md, nav.navbar-expand-lg, main, footer` (+ `div.cc-window` в чистом профиле), после `header, nav.navbar-expand-lg, main, footer`. AX navigation: до 2, после 1 на 24 из 24.
- axe (`timeout -k 5 420 node $P axe $S/021/axe-after`, exit 0): `landmark-unique` до ×1 (`.navbar-expand-md`) на 6 страницах при 390 и 1440, после нет ни на одной.

### A11Y-08: имя логотипа

`node $Q <page> 1440 cookie "$(cat q-before/expr.js)" --ax`, 6 страниц, exit 0:

- `logo` после: `{alt: "Luklog", src: "media/logo.webp", w: "132", h: "90", linkHasAriaCurrent: false}` на всех 6 (до alt `logo`, остальное то же).
- AX: отличие от «до» на всех 6 страницах одно и то же — было `link "logo" index.html` и `image "logo" media/logo.webp`, стало `link "Luklog" index.html` и `image "Luklog" media/logo.webp`. Имя «logo» после не встречается ни разу. Других отличий в списке AX-ссылок нет.

### A11Y-25: цвет `.contact-mini p`

q013, поле `contactMini` = `[...document.querySelectorAll('.contact-mini p')].map(p => [текст, color, fontSize, fontWeight, фон .bg-light, контраст, rect])`:

| | До (30 прогонов) | После (30 прогонов) |
| --- | --- | --- |
| «Masz pytania?» | `rgb(130, 130, 130)`, 14px, 500, фон `rgb(248, 249, 250)`, 3.646 | `rgb(114, 114, 114)`, 14px, 500, фон `rgb(248, 249, 250)`, 4.564 |
| «lub» | `rgb(130, 130, 130)`, 14px, 500, фон `rgb(248, 249, 250)`, 3.646 | `rgb(114, 114, 114)`, 14px, 500, фон `rgb(248, 249, 250)`, 4.564 |

Значения одинаковы на 6 страницах × 390/768/1024/1440/1920 (на 390 полоса скрыта, но computed-стиль тот же). На **index** и **livestock**, где в CSS страницы есть дубль `.contact-mini { color: #828282 }`, после правки тоже `rgb(114, 114, 114)` на всех 5 ширинах: правило `header.css` подключено позже и перекрывает дубль. Прямоугольники при 1440 до и после: `[72,32,91.66,21]` и `[299.05,32,21.14,21]`.

dom013, группы контраста шапки при 1440 (12 прогонов): до `#828282` 3.65 pass=false ×2, `#707070` 4.7 ×4, `#003366` 11.96 ×2; после `#727272` 4.56 pass=true ×2, остальные группы без изменений.

### axe (`probe013b.mjs axe`, чистый профиль)

| Страница | 390 до → после | 1440 до → после |
| --- | --- | --- |
| index | landmark-unique ×1 → нет | color-contrast ×2 (`.me-auto > p:nth-child(1)`, `p:nth-child(3)`, `#828282`, cr 3.64), landmark-unique ×1, link-name ×4 → link-name ×4 |
| about | landmark-unique ×1 → нет | то же → link-name ×4 |
| spedycja | landmark-unique ×1 → нет | то же → link-name ×4 |
| livestock | landmark-unique ×1 → нет | то же → link-name ×4 |
| documents | landmark-unique ×1 → нет | то же → link-name ×4 |
| contact | landmark-unique ×1 → нет | то же (цели `p:nth-child(1)`, `p:nth-child(3)`) → link-name ×4 |
| privacy-policy | нет → нет | нет → нет (JSON совпадает целиком) |

Новых id нарушений нет. Оставшийся `link-name` ×4 — 4 соцссылки `.nav-link[href="#"]` (A11Y-01, вне объёма). `incomplete` не изменились (например, index 390 color-contrast ×8, livestock 390 ×16 до и после).

### Клавиатура и гамбургер (dom013 до и после)

Сравнение `w-dom/compare.mjs` по тегу, селектору, тексту, href и aria-label (индексы DOM не сравнивались: из `body` ушли 2 элемента):

| Страница | clean 390 | clean 1440 | cookie 390 | cookie 1440 |
| --- | --- | --- | --- | --- |
| index | 17 → 17 | 26 → 26 | 13 → 13 | 22 → 22 |
| about | 12 → 12 | 21 → 21 | 8 → 8 | 17 → 17 |
| spedycja | 12 → 12 | 21 → 21 | 8 → 8 | 17 → 17 |
| livestock | 11 → 11 | 20 → 20 | 7 → 7 | 16 → 16 |
| documents | 14 → 14 | 23 → 23 | 10 → 10 | 19 → 19 |
| contact | 15 → 15 | 24 → 24 | 11 → 11 | 20 → 20 |

Порядок остановок Tab совпадает во всех 24 прогонах, отличий по шагам 0. Отличия в AX-именах только у логотипа (link и image «logo» → «Luklog») и исчезнувший безымянный ландмарк `navigation` (`nav.navbar-expand-md`), то есть прямое следствие A11Y-06.

- Первый Tab при cookie 1440: `a "+48 574 317 777" tel:+48574317777` на всех 6 страницах до и после (q013 `--tab 1` даёт то же). При cookie 390: `a.navbar-brand` index.html, как до.
- Гамбургер при 390 (cookie, 6 страниц) до и после одинаково: фокус — `aria-expanded=false`; Enter — `true`, меню `.show`, высота 148; Tab — `a.nav-link` «Strona główna»; Escape — `false`, фокус вернулся на `button.navbar-toggler`; Space — открыл; второй Space — закрыл.
- q013: `toggler = ["Toggle navigation","navbarNavAltMarkup","false"]`, `social = ["#","#","#","#"]`, инлайн-стили обеих ссылок `tel:`/`mailto:` (`font-weight: 600; color: #003366; text-decoration: none; margin-inline: 6px; font-family: sans-serif;`) до и после совпадают.

### README: shot.mjs на 9 ширинах

`SCRATCH=$S node $S/shot.mjs http://127.0.0.1:8765/<page>.html --shot-widths 390,1440 --out-prefix $S/021/<before|after>/<page>`, 6 страниц до и 6 после, все exit 0 без повторов, stderr пуст. Сравнение `w-shot/compare.mjs` по 54 парам: везде `innerWidth = docScrollWidth = bodyScrollWidth`, `hasHorizontalScroll=false`, `headerLoaded=true`, `raleway400=true`, `offscreen[]` до и после совпадают по JSON. `failedRequests` `[]` на всех 6 страницах до и после. Расхождений 0 из 54.

pageHeight (до = после) и offscreenCount (до = после):

| Ширина | index | about | spedycja | livestock | documents | contact |
| --- | --- | --- | --- | --- | --- | --- |
| 320 | 5957 / 6 | 2514 / 1 | 2635 / 1 | 1748 / 1 | 1847 / 1 | 2053 / 1 |
| 375 | 5875 / 1 | 2397 / 0 | 2548 / 0 | 1724 / 0 | 1792 / 0 | 2030 / 0 |
| 390 | 5860 / 1 | 2386 / 0 | 2534 / 0 | 1724 / 0 | 1793 / 0 | 2031 / 0 |
| 430 | 5919 / 3 | 2427 / 2 | 2513 / 2 | 1749 / 2 | 1824 / 2 | 2086 / 2 |
| 768 | 4267 / 1 | 2181 / 0 | 1933 / 0 | 1558 / 0 | 1510 / 0 | 1554 / 0 |
| 1024 | 4141 / 1 | 1812 / 0 | 1758 / 0 | 1486 / 0 | 1230 / 0 | 1486 / 0 |
| 1280 | 4141 / 0 | 1791 / 0 | 1734 / 0 | 1486 / 0 | 1233 / 0 | 1489 / 0 |
| 1440 | 3587 / 0 | 1743 / 0 | 1737 / 0 | 1486 / 0 | 1327 / 0 | 1489 / 0 |
| 1920 | 3587 / 0 | 1743 / 0 | 1877 / 0 | 1486 / 0 | 1327 / 0 | 1489 / 0 |

Все offscreen-элементы — с `clippedByAncestor=true` (кнопки cookie-баннера на 320, карточки на 320/430), они были и до правки и к шапке не относятся. Прямоугольник `#header` до и после: `[0,0,390,133.08]` при 390, `[0,0,W,194.08]` при 768/1024/1440/1920 на всех 6 страницах.

### Шапка попиксельно

`w-shot/diff.mjs` (декодер PNG скопирован из `probe013b.mjs`, исходник не менялся). Снимки `before/<page>-<w>.png` и `after/<page>-<w>.png`, 390×844 и 1440×900, DPR 1. Область шапки: x 0..w−1, y 0..133 при 390 и y 0..194 при 1440 (по `getBoundingClientRect` `#header`).

| Страница | 390: отличий в шапке | 1440: отличий в шапке | 1440: вне `.contact-mini p` (±1 px) | 1440: рамка отличий | Ниже шапки |
| --- | --- | --- | --- | --- | --- |
| index | 0 | 680 | 0 | x 73..319, y 36..50 | 0 |
| about | 0 | 680 | 0 | x 73..319, y 36..50 | 0 |
| spedycja | 0 | 680 | 0 | x 73..319, y 36..50 | 0 |
| livestock | 0 | 680 | 0 | x 73..319, y 36..50 | 0 |
| documents | 0 | 680 | 0 | x 73..319, y 36..50 | 0 |
| contact | 0 | 680 | 0 | x 73..319, y 36..50 | 0 |

Прямоугольники `.contact-mini p` при 1440: R1 «Masz pytania?» x 72..163.66, y 32..53; R2 «lub» x 299.05..320.19, y 32..53. Отличающиеся пиксели — серые глифы, они стали темнее: самый тёмный 130 → 114, светлый край 249 → 248. Пять самых частых пар: `130,130,130 → 114,114,114` ×123, `131 → 118` ×27, `136 → 127` ×27, `130 → 116` ×21, `133 → 122` ×19. Максимум отличия канала 16 (= 0x82 − 0x72). Снимки в `tasks/evidence` дают то же: `021-before-1440` → `021-after-1440` 680 px, рамка x 73..319, y 36..50; `021-before-header-1440` → `021-after-header-1440` 680 px; `021-before-390` и `021-after-390` совпадают побитно (sha256 `c996f3a4…dc31b` у обоих).

### Изоляция

- `cd /Users/maksimuk/m.shumak/VSCodeProjects/luklog && shasum -a 256 -c $S/021/pre/ctx.sha256 | grep -v ': OK$'`:

  ```
  header.html: FAILED
  css/header.css: FAILED
  shasum: WARNING: 2 computed checksums did NOT match
  ```

- sha256 до (`pre/owned.sha256`): `header.html` `1f9c77bb…4225`, `css/header.css` `28d7497c…2d6d`. После: `c76377467535e47e9c1dedde6dcd26a356a0cec127e8d59491cf48df47d3d5e2` и `7bda779beafb09d1e8ec0ef80bf97dddf5bfc4467989d0cb4565aa8e4a12491d`.
- `tasks/` против `pre/tasks-ls.txt`: добавлены только `tasks/evidence/021-*` (6 PNG) и этот отчёт, удалённых нет. `tasks/021-header-a11y.md`, `README.md`, `BASELINE.md`, `SEO-ACCESSIBILITY.md` не менялись, в файле задания по-прежнему «Статус: Ожидает».
- git-команд, меняющих дерево, индекс или stash, не запускалось. Процессы по имени не останавливались, сервер 8765 не останавливался.

## Снимки

`shot.mjs`, окно 390×844 и 1440×900, чистый профиль (внизу cookie-баннер). Полоса шапки 1440 — кадр 1440×200 сверху того же снимка (`cwebp -lossless -crop 0 0 1440 200` + `dwebp`). Снимки «до» сделаны в 20:45–20:48, до первой правки.

| | До | После |
| --- | --- | --- |
| index 390 | ![до 390](evidence/021-before-390.png) | ![после 390](evidence/021-after-390.png) |
| index 1440 | ![до 1440](evidence/021-before-1440.png) | ![после 1440](evidence/021-after-1440.png) |
| шапка 1440 | ![до шапка 1440](evidence/021-before-header-1440.png) | ![после шапка 1440](evidence/021-after-header-1440.png) |

На 390 отличий нет: логотип, гамбургер, линия и hero те же. На 1440 «Masz pytania?» и «lub» чуть темнее, при таком масштабе разница почти не заметна. Логотип, иконки соцсетей, телефон, e-mail, линия и меню не изменились. Снимки остальных 5 страниц (390 и 1440, до и после) лежат в `scratchpad/021/before/<page>-<w>.png` и `scratchpad/021/after/<page>-<w>.png`. Попиксельно они дают те же числа, что index (таблица выше).

## Ограничения

- SEO-05 теперь закрыт целиком: часть `footer.html` — задание 019, часть `header.html` — это задание. В отрендеренном `body` на 6 страницах нет ни `title`, ни `meta`.
- `aria-current` ставится скриптом, как и сама шапка: без JavaScript фрагмент не загружается вообще, так что новой зависимости нет. Сравнивается только имя файла в конце пути. Если когда-нибудь появятся одноимённые страницы в разных каталогах или адреса без `.html` (например, `/about`), правило надо будет пересмотреть.
- На spedycja и livestock ни один пункт меню не помечен, потому что этих страниц нет в меню. Добавлять их в меню — решение пользователя.
- Перекрытие дублей `.contact-mini` из `css/index.css` и `css/livestock.css` держится на порядке подключения при равной специфичности. Если `header.css` перенесут выше CSS страницы или дубли получат более специфичный селектор, на index и livestock вернётся `#828282`. Дубли лучше удалить в заданиях этих страниц.
- В шапке остаются находки A11Y-01 (`link-name` ×4, соцссылки), A11Y-05 (английский `aria-label` гамбургера) и A11Y-07 (нет ссылки пропуска). Они требуют решения пользователя.
- Проверки сделаны на живом сервере 8765. По условию этой партии параллельно с 021 на страницах с шапкой ничего не шло, и расхождения вне шапки на снимках равны 0, так что другие файлы на сравнение не повлияли.
