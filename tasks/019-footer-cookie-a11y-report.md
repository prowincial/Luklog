# Отчёт по заданию 019 — Подвал: cookie-баннер и доступность

Статус: принято оркестратором.

В общем подвале (`footer.html` + `css/footer.css`, подключается через jQuery `.load()` на index, about, spedycja, livestock, documents, contact) исправлены четыре вещи: баннер согласия теперь появляется на всех 6 страницах, элемент в фокусе больше не уходит под баннер (A11Y-02), в подвале нет `h1` (A11Y-09), из фрагмента убрана обёртка полного документа (SEO-05, часть `footer.html`). Изменены только `footer.html` и `css/footer.css`. Тексты баннера, ссылка «Learn more» (с `target=_blank`, `aria-label`, `tabindex`), набор и порядок кнопок, объект `initialise` и логика cookie `cookieConsent` не менялись.

Видимые изменения:

1. На documents и contact в чистом профиле внизу появляется чёрный cookie-баннер. Он такой же, как на остальных страницах: 200 px на 390, 82 px на 1440 ([019-after-documents-banner-390.png](evidence/019-after-documents-banner-390.png), [019-after-contact-banner-1440.png](evidence/019-after-contact-banner-1440.png)).
2. Баннер теперь появляется и при повторном заходе на любую из 6 страниц, пока выбор не сделан. До правки он пропадал со второй загрузки, когда `footer.html` брался из кэша (см. «Подтверждение причины»).
3. Пока баннер открыт, внизу страницы есть пустое место высотой с баннер (`padding-bottom` у `body`). Подвал целиком прокручивается выше баннера, а элемент в фокусе браузер прокручивает над баннером. После выбора в баннере резерв снимается, вёрстка становится такой же, как до правки.

Без баннера (cookie уже есть) подвал выглядит как раньше: попиксельное сравнение 12 снимков (6 страниц × 390/1440) дало 0 отличающихся пикселей.

## Изменения

`footer.html` (`2ac02e1e…` → `b0dc8e8bb51a36f95a9c6cec193d61eb94965ee6b063e4e1223ec9c784f94e3c`):

- **SEO-05.** Удалены `<!DOCTYPE html>`, `<html lang="pl">`, `<head>`, `<meta charset="utf-8">`, `<title>Luklog</title>`, `</head>`, `<body>`, `</body>`, `</html>`. Файл начинается с тех же строк, что и раньше: `<link href="css/footer.css">`, `<link cookieconsent.min.css>`, `<script src=cookieconsent.min.js>`, `<link bootstrap-icons.css>`. Порядок и отступы не менялись. Потом идёт `<footer>…</footer>`, за ним инлайн-скрипт.
- **A11Y-09.** `<h1 class="footer-heading text-uppercase">Luklog™</h1>` → `<h2 …>` (было `footer.html:19`, стало `:10`). `<h1 class="footer-heading">Dane kontaktowe</h1>` → `<h2 …>` (было `:23`, стало `:14`). Классы и тексты те же.
- **Баннер.** Строка `window.addEventListener("load", function () {` заменена на `function initCookieConsent() {`, закрывающая `});` заменена на `}`. Тело (ранняя проверка `getCookie("cookieConsent")`, объект `initialise`, `applyCookieChoice`, `enableAllCookies`, `enableEssentialCookies`, `disableCookies`) не менялось. `setCookie`/`getCookie` остались глобальными функциями с теми же именами. Ниже добавлены две функции и запуск:
  - `startCookieConsent(tries)` ждёт, пока появится `window.cookieconsent.initialise` (до 600 попыток по 50 мс, то есть до 30 с), и один раз вызывает `initCookieConsent()` и `watchCookieBanner()`.
  - Запуск: `if (document.readyState === "complete") startCookieConsent(); else window.addEventListener("load", …)`. В случае `interactive` срабатывает ровно один путь, двойной инициализации нет.
  - Ожидание библиотеки нужно потому, что предпосылка брифа о синхронной загрузке `cookieconsent.min.js` не подтвердилась. Скрипт лежит на другом домене, и jQuery 3.3.1 вставляет его тегом `<script>`, а такой скрипт выполняется асинхронно. В момент выполнения инлайн-кода библиотеки ещё нет ни на одной странице (`ccLoadedAtListener=false` во всех 24 строках `rs019` до правки). На index/about/spedycja/livestock это не мешало: обработчик `load` ждал, пока скрипт догрузится. На documents и contact `load` уже прошёл, и простой вызов при `readyState === "complete"` упал бы на `window.cookieconsent` = undefined.
  - `watchCookieBanner()` (A11Y-02) берёт `.cc-window.cc-bottom`. Если окна нет (согласие уже дано), функция ничего не делает. Пока окно открыто (`style.display !== "none"` и нет `cc-invisible`), на `<html>` стоит класс `luklog-cc-open`, а в `--luklog-cc-height` записана `ceil(clientHeight − top окна)` px. Когда окно закрыто, класс и переменная снимаются. Обновление срабатывает от `MutationObserver` (атрибуты `class`/`style` окна: библиотека при выборе сразу добавляет `cc-invisible`), от `resize` и один раз сразу после инициализации.

`css/footer.css` (`75f47d4b…` → `ec602bf2c5530ef55810fdd2cc395188187b534907a9afccaac43c5b14857484`). В конец добавлены два правила, остальные правила (в том числе `a { text-decoration: none; }` и `footer { font-family }`) не тронуты:

```css
/* Space for the fixed cookie banner while it is open (A11Y-02) */
html.luklog-cc-open {
    scroll-padding-bottom: var(--luklog-cc-height, 0px);
}

html.luklog-cc-open body {
    padding-bottom: var(--luklog-cc-height, 0px);
}
```

Без класса `luklog-cc-open` правила не действуют, поэтому в режиме cookie вёрстка исходная. Режим `static`/`top`, цвета, размеры и позиция баннера не менялись.

Полный diff со снимком оркестратора (`scratchpad/019/pre/owned.tar`): `diff scratchpad/019/cmp/footer.pre.html footer.html` — только описанные строки. Объект `initialise` вырезан из обоих файлов (по 36 строк), `diff` пуст. Блок `applyCookieChoice…disableCookies` (27 строк) и `setCookie`/`getCookie` (19 строк) тоже дают пустой `diff`.

## Подтверждение причины (до правки)

`node $P banner scratchpad/019/before-banner` (`P=scratchpad/013-me/probe013b.mjs`, чистый профиль, 2 прогона на страницу и ширину, время в мс от начала навигации):

| Страница / ширина | banner | loadEventStart | footer.html responseEnd | cc.js responseEnd | footer после load |
| --- | --- | --- | --- | --- | --- |
| index 390 #1 / #2 | true / true | 534 / 745 | 376 / 588 | 463 / 702 | нет |
| index 1440 #1 / #2 | true / true | 777 / 667 | 519 / 368 | 775 / 510 | нет |
| about 390 / 1440 (#1) | true / true | 500 / 633 | 403 / 534 | 430 / 564 | нет |
| spedycja 390 / 1440 (#1) | true / true | 786 / 696 | 489 / 613 | 785 / 639 | нет |
| livestock 390 / 1440 (#1) | true / true | 519 / 734 | 345 / 581 | 461 / 667 | нет |
| documents 390 #1 / #2 | **false / false** | 621 / 632 | 625 / 636 | 735 / 752 | **да** |
| documents 1440 #1 / #2 | **false / false** | 398 / 762 | 401 / 767 | 539 / 1287 | **да** |
| contact 390 #1 / #2 | **false / false** | 367 / 400 | 372 / 404 | 495 / 492 | **да** |
| contact 1440 #1 / #2 | **false / false** | 441 / 416 | 445 / 419 | 564 / 557 | **да** |

Итого до правки: banner=true в 16 из 24 прогонов, все 8 false приходятся на documents и contact. Полный лог: `scratchpad/019/before-banner/banner.log`.

`readyState` в момент выполнения инлайн-скрипта фрагмента записал `scratchpad/019/rs019.mjs` (перехват `addEventListener('load')` до загрузки страницы, лог `before-rs/rs.log`). На index, about, spedycja, livestock во всех 16 прогонах (390/1440 × clean/cookie) `readyState=interactive`: обработчик ставится до `load` и срабатывает. На documents и contact во всех 8 прогонах `readyState=complete`, обработчик ставится уже после `load`, например documents 390 clean: `loadEventStart=328`, `footer.html end=331`, обработчик поставлен на 333 мс. Он не вызывается: `ccWindows=0`, а в режиме cookie нет даже строки `Cookie consent already given. No banner shown.` (`console=[]`). Это значит, что тело обработчика не выполнялось вообще.

Дополнительно найдено: та же причина убирала баннер при повторном заходе и на остальных страницах. `scratchpad/019/nav2-019.mjs` открывает страницу дважды в одном профиле без клика. Запуск на копии сайта с исходным подвалом (`scratchpad/019/pre-site`, свой сервер на 127.0.0.1:8779, остановлен по своему PID):

| Страница, 390 | Исходный подвал: заход 1 / 2 | После правки: заход 1 / 2 |
| --- | --- | --- |
| index | ccWindows=1 / **0**, cookie пуст | 1 / 1 |
| about (430) | 1 / **0** | 1 / 1 |
| contact | 0 / 0 | 1 / 1 |

Из кэша `footer.html` приходит после `load` и на index. Поэтому в прогонах `shot.mjs` «до» баннер был только на первой ширине (320), а с 375 его не было. Это объясняет разницу clean-режима в разделе «Ширины README».

## Проверки

Все прогоны после правки: коды выхода 0, перезапусков `shot.mjs` не понадобилось. Скрипты и данные лежат в `/private/tmp/claude-501/s/081452035978/scratchpad/019/`.

### 1. Границы

SHA-256 в начале (`before-sha256.txt`) и в конце работы:

| Файл | До | После |
| --- | --- | --- |
| `footer.html` | `2ac02e1e…` (= `pre/owned.sha256`) | `b0dc8e8b…` |
| `css/footer.css` | `75f47d4b…` (= `pre/owned.sha256`) | `ec602bf2…` |
| `css/footer1.css` | `08cb602d…` | `08cb602d…` |
| `header.html` | `1f9c77bb…` | `1f9c77bb…` |
| `css/header.css` | `28d7497c…` | `28d7497c…` |

`header.html` и `css/header.css` за время работы не менялись, задание 021 их не трогало. Кроме двух файлов подвала созданы только этот отчёт и `tasks/evidence/019-*`. Git использовался только для чтения (`git --no-optional-locks status`).

### 2. Баннер на всех страницах (`node $P banner scratchpad/019/after-banner`)

| | index | about | spedycja | livestock | documents | contact |
| --- | --- | --- | --- | --- | --- | --- |
| До: banner, 390 ×2 / 1440 ×2 | true ×4 | true ×4 | true ×4 | true ×4 | **false ×4** | **false ×4** |
| После: banner и bannerVisible | true ×4 | true ×4 | true ×4 | true ×4 | true ×4 | true ×4 |

Итого после правки 24 из 24 (`banner.json`: `banner && bannerVisible` = 24). На documents и contact `footerAfterLoad=true` и после правки: фрагмент по-прежнему приходит после `load`, но инициализация срабатывает.

Число окон и исключения (`rs019.mjs`, `after-rs-all.log`, 6 страниц × 390/1440 × clean/cookie = 24 строки): clean везде `ccWindows=1`, `ccVisible=1` (ровно одно окно, в том числе на index, где фрагмент приходит до `load`). Cookie везде `ccWindows=0` и в консоли `Cookie consent already given. No banner shown.`. Во всех 24 строках `exceptions=[]` и `failed=[]`.

### 3. Выбор сохраняется, баннер больше не показывается

`scratchpad/019/consent019.mjs`, один профиль Chrome на сценарий, лог `after-consent.log`, исключений нет:

| Кнопка | Старт | cookie после клика | Резерв через 100 мс | scrollHeight после клика = cookie-режим | Перезагрузка и 5 других страниц |
| --- | --- | --- | --- | --- | --- |
| `.cc-deny` | documents 390 | `cookieConsent=deny` | класс и переменная сняты, `bodyPB=0px`, `scrollPB=auto` | 1793 → 1593 = 1593 | `ccWindows=0` на всех 6 |
| `.cc-dismiss` | contact 1440 | `cookieConsent=essential` | то же | 1489 → 1407 = 1407 | `ccWindows=0` на всех 6 |
| `.cc-allow` | documents 1440 | `cookieConsent=allow` | то же | 1327 → 1245 = 1245 | `ccWindows=0` на всех 6 |
| `.cc-allow` | index 390 | `cookieConsent=allow` | то же | 5860 → 5660 = 5660 | `ccWindows=0` на всех 6 |

Высоты в режиме cookie на остальных страницах тоже совпали с эталоном: index 5660/3505, about 2186/1661, spedycja 2334/1655, livestock 1524/1404, documents 1593/1245, contact 1831/1407 (390/1440). Через 1.7 с после клика окно получает `display:none`, после перезагрузки его в DOM нет.

Смена ширины при открытом баннере (тот же скрипт): 390 → 1440 → 390 даёт `--luklog-cc-height` 200px → 82px → 200px при высоте окна 199.88 → 81.5 → 199.88. `body padding-bottom` и `scroll-padding-bottom` равны переменной.

### 4. Конфигурация баннера

Подробности в разделе «Изменения». `diff` объекта `initialise` (36 строк), функций согласия (27 строк) и `setCookie`/`getCookie` (19 строк) пуст. Проверка `getCookie("cookieConsent")` перед инициализацией на месте. На index ровно один `.cc-window` (пункт 2).

### 5. A11Y-02 — фокус под баннером

Критерий аудита: при `obscure` на index, about, spedycja, livestock (390/1440, чистый профиль) у каждого шага вне баннера `coveredPct = 0`. Брифом список расширен до 6 страниц: копия `scratchpad/019/probe019.mjs`, единственное отличие от `probe013b.mjs` — список страниц в `runObscure` (`probe019.diff`). Прогоны: `timeout -k 5 600 node probe019.mjs obscure before-obscure` / `after-obscure`, сводка `sum-obscure.mjs`.

| Страница / ширина | Шагов до → после | Перекрыто до | Перекрыто после |
| --- | --- | --- | --- |
| index 390 | 17 → 17 | 6: Tab 9 «Livestock» 100 %, 11 «Logistyka» 100 %, 13 карта 92 %, 14 телефон-иконка 100 %, 15 «+48 574 317 777» 100 %, 16 «info@luklog.pl» 100 % | 0 |
| index 1440 | 26 → 26 | 1: Tab 16 «Skontaktuj się» 100 % (rect y=822, scrollY=0) | 0 (rect y=385, scrollY=437) |
| about 390 | 12 → 12 | 4: Tab 8 карта 43 %, 9–11 телефон, номер, email 100 % | 0 |
| about 1440 | 21 → 21 | 0 | 0 |
| spedycja 390 | 12 → 12 | 4: Tab 8 карта 49 %, 9–11 100 % | 0 |
| spedycja 1440 | 21 → 21 | 0 | 0 |
| livestock 390 | 11 → 11 | 4: Tab 7 карта 42 %, 8–10 100 % | 0 |
| livestock 1440 | 20 → 20 | 0 | 0 |
| documents 390 | 10 → 14 | баннера не было | 0 |
| documents 1440 | 19 → 23 | баннера не было | 0 |
| contact 390 | 11 → 15 | баннера не было | 0 |
| contact 1440 | 20 → 24 | баннера не было | 0 |

После правки `hidden=[]` во всех 12 прогонах. На documents и contact шагов стало на 4 больше: это ссылка «Learn more» и 3 кнопки появившегося баннера. Случай index 1440, Tab 16 (элемент уже на экране, но под баннером) показывает, что Chrome учитывает `scroll-padding-bottom` и при фокусе на видимом элементе: страница прокрутилась на 437 px, и кнопка встала на y=385. Поэтому запасной обработчик `focusin` не понадобился. До правки это же проверено подстановкой CSS в чистую страницу (`pre-sp1.js`, `sp1-obscure/`): 0 перекрытий на 4 страницах с баннером.

Пример (about 390, чистый профиль, 11 × Tab до «info@luklog.pl»; `before-focus/` и `after-focus/about-390-tab11.json`): до правки ссылка на top=718, bottom=737 при верхней границе баннера 644 (scrollY=1342), то есть под баннером. После правки top=518, bottom=537 (scrollY=1542), ссылка над баннером, рамка фокуса видна. Снимки: [019-before-focus-390.png](evidence/019-before-focus-390.png), [019-after-focus-390.png](evidence/019-after-focus-390.png).

Копирайт над открытым баннером (`copy-expr.js`, q013 clean, прокрутка до конца + 500 мс):

| Страница | 390: низ «© 2017 — 2025» / верх баннера | 1440: низ / верх | Переменная = `body pb` = `scroll-padding` |
| --- | --- | --- | --- |
| index | 627.8 / 644.13 | 802.27 / 818.5 | 200px / 82px |
| about | 628.06 / 644.13 | 802.38 / 818.5 | 200px / 82px |
| spedycja | 627.56 / 644.13 | 801.97 / 818.5 | 200px / 82px |
| livestock | 627.67 / 644.13 | 801.88 / 818.5 | 200px / 82px |
| documents | 627.58 / 644.13 | 802.38 / 818.5 | 200px / 82px |
| contact | 627.58 / 644.13 | 802.38 / 818.5 | 200px / 82px |

Во всех 12 случаях `ok=true`, `ccWindows=1`, класс `luklog-cc-open`, переменная равна `ceil(высоты окна)`: 199.88 → 200px, 81.5 → 82px.

### 6. A11Y-09 — заголовки подвала

Критерий аудита: на 6 страницах `document.querySelectorAll('footer h1').length === 0`, вид подвала не изменился.

`node $Q <page> 1440 cookie "document.querySelectorAll('footer h1, #footer h1').length + '|' + document.querySelectorAll('#footer title, #footer meta').length + '|' + document.querySelectorAll('body title, body meta').length + '|' + document.title"`:

| Страница | До | После |
| --- | --- | --- |
| index | `2\|2\|4\|Luklog` | `0\|0\|2\|Luklog` |
| about | `2\|2\|4\|O Nas` | `0\|0\|2\|O Nas` |
| spedycja | `2\|2\|4\|Spedycja` | `0\|0\|2\|Spedycja` |
| livestock | `2\|2\|4\|Livestock` | `0\|0\|2\|Livestock` |
| documents | `2\|2\|4\|Dokumenty` | `0\|0\|2\|Dokumenty` |
| contact | `2\|2\|4\|Kontakt` | `0\|0\|2\|Kontakt` |

Значения «до» взяты из `before-q/<page>-<w>.json` (тот же набор полей в `q-expr.js`).

Полный замер подвала (`q-expr.js`, режим cookie, прокрутка до конца, 6 страниц × 390/1440, сравнение `cmp-q.py` → `q-compare.txt`). Во всех 12 парах отличаются только `footerH1` 2 → 0, `footerH2` 0 → 2, `footerTitleMeta` 2 → 0, `bodyTitleMeta` 4 → 2, `bodyTitleMetaList` и `headings[*].tag` H1 → H2. Совпадают: класс, текст, rect, font-size, font-weight, color, text-transform, line-height, margin, font-family заголовков, rect `.primary-background`, `footer` и копирайта, `scrollHeight`, `innerText`. На index:

| | 390 до / после | 1440 до / после |
| --- | --- | --- |
| «Luklog™» | H1 / H2, rect 12, 5298.2, 366×28.8 | H1 / H2, rect 72, 3244.47, 196×28.8 |
| «Dane kontaktowe» | H1 / H2, rect 0, 5335, 390×28.8 | H1 / H2, rect 304, 3244.47, 660×28.8 |
| computed (оба) | 24px, 700, rgb(255, 255, 255), line-height 28.8px, margin-bottom 8px; text-transform uppercase / none | то же |
| `.primary-background` | 0, 5250.2, 390×409.59 | 0, 3196.47, 1440×308.8 |
| «© 2017 — 2025» | 0, 5619.8, 390×24 | 60, 3465.27, 1320×24 |

### 7. SEO-05 — часть footer.html

Критерий аудита: на 6 страницах `document.querySelectorAll('body title, body meta').length === 0`. Для `footer.html` он выполнен: `#footer title, #footer meta` 2 → 0 на всех 6 страницах. Всего в `body` осталось 2 элемента (`META@header`, `TITLE@header`) из `header.html`, это задание 021 (таблица в пункте 6). `document.title` на всех страницах прежний.

- `#footer link` до и после: `css/footer.css`, `https://cdnjs.cloudflare.com/ajax/libs/cookieconsent2/3.1.0/cookieconsent.min.css`, `https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css`, в том же порядке.
- `#footer script`: `cookieconsent.min.js`, затем `inline`, порядок прежний.
- `grep -n -i -E "<!DOCTYPE|<html|<head|<body|<meta|<title" footer.html` ничего не находит.
- `innerText` `#footer` до и после совпадает побайтно на всех 12 замерах (166 символов), в нём «ul. Cieleśnica 14/1» и «21-504 Cieleśnica, Polska». Буквы ó, ę, ń в подвале есть только в `aria-label`. Их доступные имена после правки прочитаны правильно: «Otwórz mapę dojazdu do biura», «Zadzwoń pod numer +48 574 317 777» (шаги `obscure`). Удаление `<meta charset>` на кодировку не повлияло.

### 8. Ширины README (`shot.mjs`, 6 страниц × 9 ширин)

Прогоны: `before-shot/`, `after-shot/` (чистый профиль, сам `shot.mjs`) и `before-shot-cookie/`, `after-shot-cookie/` (копия `shot019.mjs` с `--cookie`, `cookieConsent=essential` до загрузки; diff — `shot019.diff`). Сводки: `before-shot-summary.txt`, `after-shot-summary.txt`, `shot-compare.txt`.

Во всех 108 замерах после правки (54 × 2 режима): `hasHorizontalScroll=false`, `docScrollWidth` и `bodyScrollWidth` равны ширине, `failedRequests=[]`, `headerLoaded=true`, `raleway400=true`.

**Режим cookie (баннера нет):** `pageHeight` до и после совпадает во всех 54 парах, `offscreenCount` тоже.

| Страница | 320 | 375 | 390 | 430 | 768 | 1024 | 1280 | 1440 | 1920 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| index | 5733 | 5675 | 5660 | 5664 | 4137 | 4059 | 4059 | 3505 | 3505 |
| about | 2290 | 2197 | 2186 | 2172 | 2051 | 1730 | 1709 | 1661 | 1661 |
| spedycja | 2411 | 2348 | 2334 | 2258 | 1803 | 1676 | 1652 | 1655 | 1795 |
| livestock | 1524 | 1524 | 1524 | 1494 | 1428 | 1404 | 1404 | 1404 | 1404 |
| documents | 1623 | 1592 | 1593 | 1569 | 1380 | 1148 | 1151 | 1245 | 1245 |
| contact | 1829 | 1830 | 1831 | 1831 | 1424 | 1404 | 1407 | 1407 | 1407 |

offscreen в режиме cookie (до = после, все `clippedByAncestor`): index 5 на 320, 1 на 375–1024, 0 на 1280+; остальные страницы 0.

**Чистый профиль (баннер открыт):** `pageHeight` после = до + высота баннера на этой ширине. Разница одинакова на всех 6 страницах: +224 (320), +200 (375, 390), +255 (430), +130 (768), +82 (1024, 1280, 1440, 1920). Это `body padding-bottom` из A11Y-02. До правки этой прибавки не было, к тому же в прогонах «до» баннер был только на первой ширине (см. «Подтверждение причины»). Поэтому `pageHeight` «до» в чистом профиле совпадает с режимом cookie.

offscreen в чистом профиле, до → после (только элементы с `clippedByAncestor=true`, горизонтальной прокрутки нет):

| Страница | 320 | 430 | Остальные ширины |
| --- | --- | --- | --- |
| index | 6 → 6 | 1 → 3 | без изменений |
| about, spedycja, livestock, documents | 1 → 1 | 0 → 2 | без изменений |
| contact | 0 → 1 | 0 → 2 | без изменений |

Рост на 430 и на contact 320 — это элементы самого баннера: `div.cc-compliance.cc-highlight` (x=128–461) и `button.cc-btn.cc-allow` (x=316–456 на 430, x=217–357 на 320). Оба шире viewport и обрезаны `overflow:hidden` окна. В прогонах «до» на 430 баннера не было вовсе: это вторая навигация в том же профиле, а исходный подвал из кэша баннер не показывал. Сам баннер правка не меняла. Это проверено в свежем профиле, когда 430 — первая ширина:

- `shot.mjs --widths 430,390,1440` на копии с исходным подвалом: на 430 `offscreenCount=2`, те же 2 элемента;
- q013 about 430 clean: исходный подвал и текущий дают одинаковую геометрию (окно 0, 590, 430×254; `.cc-compliance` 128–461; «Allow all» 316–456) и попиксельно одинаковые снимки (`totalDiff=0`): [019-before-banner-430.png](evidence/019-before-banner-430.png), [019-after-banner-430.png](evidence/019-after-banner-430.png).

То же на 320 (`cc-allow` 217–357) было и до правки на всех страницах, где баннер показывался. На contact он теперь просто появился.

### 9. Подвал попиксельно (режим cookie, прокрутка до конца)

q013 с `q-expr.js` (`scrollTo` до `scrollHeight`, пауза 500 мс) и `--shot`, 6 страниц × 390/1440, сравнение `scratchpad/019/pxdiff019.mjs` (декодер PNG без зависимостей; `footerAreaDiff` — строки ниже верха подвала: y0=434 на 390, y0=591 на 1440). Результат `pxdiff-footer.txt` и повторные снимки:

| Страница | 390: totalDiff / footerAreaDiff | 1440: totalDiff / footerAreaDiff |
| --- | --- | --- |
| index | 0 / 0 | 0 / 0 (повторный снимок, см. ниже) |
| about | 0 / 0 | 0 / 0 |
| spedycja | 0 / 0 | 0 / 0 |
| livestock | 0 / 0 | 0 / 0 |
| documents | 0 / 0 | 0 / 0 |
| contact | 0 / 0 | 0 / 0 |

index 1440: первый снимок после правки дал `totalDiff=13352`, `footerAreaDiff=5464`, bbox [60, 45, 1320, 879]. Это сглаживание текста по всему экрану, начиная с «Zamówienie dostarczone!» в шапке. DOM-замер этого снимка совпал с «до» (кроме разрешённых полей). Разобрано отдельно:

- 3 повторных снимка с текущим подвалом: r1 и r3 — `totalDiff=0`, r2 побайтно совпал с первым «выбросом» (13352/5464).
- 4 снимка на копии сайта с **исходным** подвалом (`q019pre.mjs`, `rerun-pre/`): p1, p3, p4 — 0, а p2 побайтно совпал с тем же «выбросом».

Значит, Chrome на этой странице выдаёт один из двух вариантов растеризации независимо от правки. Отличие не связано с подвалом. В `tasks/evidence/019-after-1440.png` лежит снимок r3, он попиксельно совпадает с `019-before-1440.png` (`totalDiff=0`). Первый снимок сохранён как `scratchpad/019/rerun/index-1440-first-outlier.png`.

### 10. HTTP и внешние ресурсы

`curl` на 127.0.0.1:8765: `footer.html` 200, `css/footer.css` 200 (`after-http.txt`). `cookieconsent.min.css/js` и `bootstrap-icons.css` загружаются: `failedRequests=[]` во всех прогонах `shot.mjs`, q013, `banner` и `rs019`. `Runtime.exceptionThrown` нет ни в одном из 24 прогонов `rs019` (clean и cookie) и ни в одном из 4 сценариев `consent019`.

## Снимки

### Подвал index, режим cookie, прокрутка до конца

До:

![До, 390 px](evidence/019-before-390.png)

![До, 1440 px](evidence/019-before-1440.png)

После:

![После, 390 px](evidence/019-after-390.png)

![После, 1440 px](evidence/019-after-1440.png)

Пары попиксельно совпадают (`totalDiff=0` на 390 и 1440).

### Баннер появился на documents и contact (чистый профиль, первый экран)

![После: documents, 390 px](evidence/019-after-documents-banner-390.png)

![После: contact, 1440 px](evidence/019-after-contact-banner-1440.png)

До правки на этих страницах баннера не было (снимки «до» в `scratchpad/019/before-shot/documents-390.png` и `contact-1440.png`). Вид баннера такой же, как на index и about: чёрный фон, белый текст, «Deny» текстовой кнопкой, «Allow only essentials» и «Allow all» жёлтыми (#f1d600).

### Фокус на ссылке подвала (about, 390, чистый профиль, 11 × Tab)

До: «info@luklog.pl» под баннером, рамки фокуса не видно.

![До: фокус под баннером](evidence/019-before-focus-390.png)

После: страница прокручена дальше, ссылка с рамкой фокуса над баннером, под копирайтом видно место под баннер.

![После: фокус над баннером](evidence/019-after-focus-390.png)

### Баннер на 430 px (не менялся, см. замечания)

Исходный подвал (копия сайта в scratch) и текущий, about 430, чистый профиль. Снимки совпадают попиксельно.

![До: баннер на 430 px](evidence/019-before-banner-430.png)

![После: баннер на 430 px](evidence/019-after-banner-430.png)

## Ограничения и замечания

- **SEO-05 закрыт только для `footer.html`.** В `body` по-прежнему 2 элемента `META@header` и `TITLE@header` из `header.html`. Это задание 021, `header.html` не трогали. Критерий аудита «`body title, body meta` = 0» будет выполнен только вместе с ним.
- **A11Y-03 и A11Y-36 не трогали** (нужно решение пользователя): баннер по-прежнему на английском, «Learn more» открывается в новой вкладке без предупреждения, на ссылке остаются `aria-label="learn more about cookies"` и `tabindex="0"`.
- **Баннер на ширинах примерно 415–470 px обрезает кнопку «Allow all».** Найдено при проверке, в аудите 013 этого нет, исправлением 019 не вызвано. В `cookieconsent.min.css` колоночная раскладка включается только до 414 px (portrait). На 430 текст и кнопки стоят в ряд, блок кнопок занимает x=128–461, а «Allow all» — x=316–456, то есть правые 26 px кнопки срезаны `overflow:hidden` окна (снимки выше). На 500 px блок уже помещается (138–471). С исходным подвалом картина та же (попиксельно). В «до»-прогонах `shot.mjs` этого не было видно, потому что там на 430 баннера не было. Бриф запрещает менять вид баннера, поэтому это не исправлялось. Нужно отдельное решение: например, правило для `.cc-window.cc-banner` до ~575 px в `css/footer.css`.
- **В чистом профиле страница длиннее на высоту баннера**, пока выбор не сделан (+82…+255 px в зависимости от ширины). Это и есть резерв A11Y-02. После выбора он снимается сразу (через 100 мс `scrollHeight` уже равен значению в режиме cookie).
- **Инициализация ждёт библиотеку до 30 с.** Если CDN cookieconsent недоступен дольше, баннера не будет, как и раньше при недоступном CDN. Ошибок в консоли при этом нет.
- **bootstrap-icons подключается без версии** (упомянуто в SEO-05). Это не менялось: смена версии может изменить глифы.
- Снимок index 1440 в Chrome бывает в двух вариантах растеризации, независимо от правки (пункт 9). В отчёт положен вариант, совпадающий с «до».
- Временные файлы: всё в `/private/tmp/claude-501/s/081452035978/scratchpad/019/`. Копия сайта с исходным подвалом — `pre-site/`, её сервер на 127.0.0.1:8779 запускался и был остановлен по своему PID. Общий сервер 8765 не трогали. Новые скрипты: `rs019.mjs`, `probe019.mjs`, `consent019.mjs`, `pxdiff019.mjs`, `nav2-019.mjs`, `q019pre.mjs`, `shot019.mjs`, `copy-expr.js`, `q-expr.js`.
