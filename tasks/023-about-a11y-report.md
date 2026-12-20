# Отчёт по заданию 023 — «О компании»: доступность

Статус: принято оркестратором.

Закрыты находки A11Y-11, A11Y-18, A11Y-27 и A11Y-34 из `tasks/SEO-ACCESSIBILITY.md`. Изменены только `about.html` и `css/about.css`. Тексты, изображения, шрифты, `id="logist"`, `id` вкладок и панелей, `aria-controls`/`aria-labelledby`, подключение MDB 3.3.0 и jQuery в `head`, правило `body {font-family}` в `about.css` и принятые правки задания 007 (`viewport`, `col-12 col-lg-4` / `offset-lg-3` / `me-lg-5`, `@media (max-width: 991.98px)` для `.s3-comp-*`) не менялись.

## Изменения

Видимое изменение одно: **до 575.98 px тёмно-синяя заливка слева в hero стала шире, «O firmie» лежит на более тёмном фоне** (A11Y-27). От 576 px страница выглядит как до правки, у `spedycja.html` нет изменений ни на одной ширине. Остальные правки на вид не влияют: смена уровня заголовков, обёртка `main` и поведение вкладок с клавиатуры. Вкладки выглядят так же, меняется только порядок Tab и реакция на клавиши.

- **A11Y-11.** Два заголовка разделов из `h1` стали `h2` с Bootstrap-классом `h1` (`about.html:38`, `:52`):
  - `<h1 class="s1-title">Luklog to logistyka</h1>` → `<h2 class="h1 s1-title">Luklog to logistyka</h2>`;
  - `<h1 class="s1-title mb-4">Nasze podejście</h1>` → `<h2 class="h1 s1-title mb-4">Nasze podejście</h2>`.

  В аудите сказано, что размер 40 px задаёт `.s1-title` из `about.css`. Это неточно: `about.html` не подключает `index.css`, и `.s1-title` на этой странице не стилизован. Размер заголовки получали от Bootstrap `h1` (27.85 px на 390, 40 px на 1440). Если просто заменить тег на `h2`, они уменьшатся до размера `h2`. Класс `.h1` (специфичность 0,1,0 против 0,0,1 у `h2`) возвращает те же значения, так уже сделано в принятых documents (026) и contact. В `about.css` `.s1-title` не добавлялся. `h1#welcome-title-about` «O firmie» остался `h1`.
- **A11Y-18.** Контент между `<div id="header"></div>` и `<div id="footer"></div>` обёрнут в один `<main>` без атрибутов (`about.html:27` и `:87`). Внутри hero `section` и два блока `div` (исходные строки 27–85). `#header` и `#footer` остались прямыми детьми `body`. Внутренние строки не переотступали, чтобы diff был минимальным. Селекторов `body >` и `main` в CSS страницы, шапки и подвала нет.
- **A11Y-34.** В конец `body`, после `#footer`, добавлен inline-скрипт (`about.html:89–112`). Он выполняется после `mdb.min.js` и jQuery из `head`:
  - guard: если `!window.mdb` или нет `#ex1`, скрипт ничего не делает. Если CDN не загрузится, разметка останется как сейчас. Статического `tabindex` в HTML нет;
  - roving tabindex: у вкладки с `aria-selected="true"` `tabindex="0"`, у двух остальных `"-1"`. Функция `sync()` вызывается при старте и из `MutationObserver` на `aria-selected` внутри `#ex1`, поэтому `tabindex` синхронизируется после любой активации: с клавиатуры, мышью и программно;
  - `keydown` на `#ex1`: ArrowRight/ArrowLeft переводят фокус циклически (3→1, 1→3), Home и End переводят его на первую и последнюю вкладку. Это ручная активация (manual activation): стрелки только перемещают фокус, `preventDefault`. Space: `preventDefault`, иначе страница прокручивается, затем `tab.click()`. Клик проходит через делегированный обработчик MDB, тот сам отменяет переход по `href`. Enter не перехватывается, вкладку активирует нативный клик по ссылке, поэтому двойной активации нет (одно событие `shown.bs.tab` на нажатие, см. ниже);
  - при зажатых Alt, Ctrl или Cmd скрипт клавишу не трогает. Без этой проверки на вкладке перехватывались бы Alt+← и Cmd+← («назад» в браузере). Проверку добавил на этапе проверки, после прогонов воркеров (см. «Проверки», sha256);
  - автоматическую активацию по стрелкам не делал. При быстрой смене вкладок во время fade-перехода MDB оставляет две панели `active show` (см. «Ограничения»), а при зажатой стрелке это случалось бы постоянно.
- **A11Y-27.** В конец `css/about.css` добавлен отдельный блок (строки 85–89). Базовое правило `.welcome-bg-about` (строки 11–16, шорткат `background`), правило `body` и блок `@media (max-width: 991.98px)` не менялись:

  ```css
  @media (max-width: 575.98px) {
    .welcome-bg-about {
      background-image: linear-gradient(90deg, #003366 0%, rgba(0, 51, 102, 0) 70%), url("../media/logistyka1.webp");
    }
  }
  ```

  Меняется только `background-image`. Изображение то же, `background-repeat: no-repeat`, `background-size: cover` и `background-position: bottom` остаются из базового правила. Форма градиента исходная (`#003366` → прозрачный), только точка затухания сдвинута с 40 % на 70 % ширины. Выбор 70 % объяснён в разделе «Перебор градиента».
- В конце `css/about.css` появился перевод строки после прежней последней `}` (раньше файл заканчивался без него).

Diff против снимка оркестратора (`scratchpad/023/pre/owned.tar`, распакован в `scratchpad/023/pre-extract/`): `/private/tmp/claude-501/s/081452035978/scratchpad/023/owned.diff`. Скрипт целиком:

```html
  <script>
    (function () {
      var list = document.getElementById('ex1');
      if (!window.mdb || !list) return;
      var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
      function sync() {
        var sel = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] ||
          tabs.filter(function (t) { return t.classList.contains('active'); })[0] || tabs[0];
        tabs.forEach(function (t) { t.setAttribute('tabindex', t === sel ? '0' : '-1'); });
      }
      new MutationObserver(sync).observe(list, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
      list.addEventListener('keydown', function (e) {
        var i = tabs.indexOf(document.activeElement), n = -1;
        if (i < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabs.length - 1;
        else if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); tabs[i].click(); return; }
        if (n >= 0) { e.preventDefault(); tabs[n].focus(); }
      });
      sync();
    })();
  </script>
```

## Проверки

Замеры «до» сделаны на рабочем дереве до правки. После правки всё проверили заново в отдельных папках: `scratchpad/023/v1` (shot.mjs, снимки), `v2` (p5, селекторы на spedycja, заголовки, вкладки), `v3` (зеркало, границы) и `v4` (финальные прогоны после проверки модификаторов). Q = `/private/tmp/claude-501/s/081452035978/scratchpad/013-me/q013.mjs`, профиль cookie (`cookieConsent=essential`, без баннера).

### Сводка по находкам

| Находка | Критерий приёмки | До | После | Команда / скрипт |
| --- | --- | --- | --- | --- |
| A11Y-11 | вне footer ровно 1 `h1` («O firmie»), вид без изменений | 3 `h1` в контенте + 2 в footer | 1 `h1` + 2 `h2` в контенте, 2 `h1` в footer (зона 019), стили совпадают | `node $Q about <w> cookie "[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(...)"` |
| A11Y-18 | 1 `main`, в нём все секции контента, нет header/footer | `main` = 0 | `[1,0,3,true,true]`, `main h1` = 1 | `node $Q about <w> cookie "[document.querySelectorAll('main').length, ...]"` |
| A11Y-27 | p5 ≥ 3.0 на 390, также на 320 и 430; 1440 без изменений | p5 2.39 / 2.41 / 2.41 / 2.42 (320/375/390/430) | p5 3.29 / 3.94 / 4.03 / 4.47; 768 и 1440 прежние (4.36 и 10.15) | `scratchpad/023/probe023.mjs photo` (копия probe013b) |
| A11Y-34 | (1) 1 Tab-остановка в tablist; (2) ArrowRight 1→2, 3→1; (3) Space ставит `aria-selected` и показывает панель | 3 остановки, стрелки не двигают фокус, Space не активирует; 5 из 15 шагов | 1 остановка, стрелки/Home/End работают, Space и Enter активируют; 15 из 15 шагов | `scratchpad/023/tabs023.mjs 390` и `1440` |

### A11Y-11: заголовки и computed-стили (390 и 1440)

`node $Q about <w> cookie "[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h=>{const c=getComputedStyle(h);return [h.tagName,h.textContent.trim(),c.fontSize,c.fontWeight,c.lineHeight,c.color,c.marginTop,c.marginBottom,c.fontFamily,h.getBoundingClientRect().height,!!h.closest('#footer')].join('|')})"`

| Ширина | До | После |
| --- | --- | --- |
| 390, 1440 | H1 O firmie, H1 Luklog to logistyka, H1 Nasze podejście, H1 Luklog™ [footer], H1 Dane kontaktowe [footer] | H1 O firmie, **H2** Luklog to logistyka, **H2** Nasze podejście, H1 Luklog™ [footer], H1 Dane kontaktowe [footer] |

Стили двух бывших `h1`, до (из `scratchpad/023/orch/headings-pre.json`) = после:

| Ширина | Заголовок | font-size / weight / line-height | color | margin top / bottom | высота бокса |
| ---: | --- | --- | --- | --- | ---: |
| 390 | Luklog to logistyka | 27.85px / 500 / 33.42px | rgb(33, 37, 41) | 0 / 8px | 33.41 |
| 390 | Nasze podejście | 27.85px / 500 / 33.42px | rgb(33, 37, 41) | 0 / 24px | 33.41 |
| 1440 | Luklog to logistyka | 40px / 500 / 48px | rgb(33, 37, 41) | 0 / 8px | 48 |
| 1440 | Nasze podejście | 40px / 500 / 48px | rgb(33, 37, 41) | 0 / 24px | 48 |

`font-family` у обоих Raleway, как до правки. «O firmie» на обеих ширинах 48px/700/84.5px, белый, margin 0/24, высота 84.5, как до правки. На зеркале у полных снимков страницы ниже hero 0 отличающихся пикселей на всех 9 ширинах (см. «Попиксельное сравнение»), значит заголовки и всё под ними отрисованы так же.

### A11Y-18: main

`node $Q about <w> cookie "[document.querySelectorAll('main').length, document.querySelectorAll('main header, main footer, main #header, main #footer').length, document.querySelectorAll('main h1, main h2').length, !!document.querySelector('main #logist'), !!document.querySelector('main #ex1'), document.querySelectorAll('main h1').length]"`

- До: `main` = 0.
- После, 390 и 1440: `[1, 0, 3, true, true, 1]`.
- Якорь `#logist` (на него ведёт `index.html`): `location.hash='logist'` на 390 → `scrollY` 426, `#logist` top 0, раздел прокручивается к верху экрана.

### A11Y-27: контраст «O firmie»

Метод аудита: копия `probe013b.mjs` в `scratchpad/023/probe023.mjs`, `PHOTO = { about: ['#welcome-title-about'] }`. Ширины задаются через `WIDTHS`, профиль cookie, DSF 1. Белый текст 48px/700, порог 3.0, 10024 пикселя глифов на каждой ширине. Прогон после правки без `CAND_CSS`, по файлу CSS. Сделано два прогона (`v2/photo-after` и `v2/photo-after2`), `photo.json` у них побайтно совпадают. Метод приближённый: p5 по снимку при DSF 1.

| Ширина | p5 до | p5 после | min до → после | медиана до → после | самый светлый фон до → после | доля < 3.0 до → после | rect текста |
| ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 320 | 2.39 | **3.29** | 1.86 → 2.58 | 3.74 → 6.28 | `#b9bfc2` → `#97a3aa` | 0.39 → 0 | [12,227,191,283] |
| 375 | 2.41 | **3.94** | 1.85 → 3.34 | 4.14 → 6.69 | `#bcbfc0` → `#7b8fa1` | 0.34 → 0 | то же |
| 390 | 2.41 | **4.03** | 1.86 → 3.45 | 4.18 → 6.77 | `#b9bfc2` → `#768da1` | 0.32 → 0 | то же |
| 430 | 2.42 | **4.47** | 1.96 → 3.98 | 4.76 → 7.31 | `#b6babb` → `#6b8298` | 0.23 → 0 | то же |
| 768 | 4.36 | 4.36 | 3.99 → 3.99 | 8.11 → 8.11 | `#708195` → `#708195` | 0 → 0 | [12,288,191,344] |
| 1440 | 10.15 | 10.15 | 8.88 → 8.88 | 13.32 → 13.32 | `#264c73` → `#264c73` | 0 → 0 | [72,288,251,344] |

Логи: `scratchpad/023/photo-before/`, `photo-before2/`, `v2/photo-after/`, `v2/photo-after2/`.

### Перебор градиента

Варианты подставлялись в страницу через `CAND_CSS` (тег `<style>` в памяти), файлы сайта при этом не менялись. Форма: `linear-gradient(90deg, #003366 0%, rgba(0,51,102,0) S%)`, то есть исходный градиент с более дальней точкой затухания. Логи: `scratchpad/023/photo-cand-S65|S70|S75` (+ `.log`).

| Точка затухания S | p5 320 / 375 / 390 / 430 | min p5 |
| ---: | --- | ---: |
| 40 % (исходный) | 2.39 / 2.41 / 2.41 / 2.42 | 2.39 |
| 65 % | 2.99 / 3.62 / 3.70 / 4.15 | 2.99 |
| **70 %** | **3.29 / 3.94 / 4.03 / 4.47** | **3.29** |
| 75 % | 3.60 / 4.26 / 4.33 / 4.80 | 3.60 |

Выбран самый слабый вариант с запасом: 65 % не проходит порог на 320 px (2.99), а 70 % даёт не меньше 3.2 на всех узких ширинах. Полупрозрачная вуаль на всю ширину, как на index (`css/index.css:57–60`, 0.92→0.68), не нужна: правая часть фото остаётся без заливки. Перед этим были предварительные пробы `photo-cand-C1…C7` другой формы, но их CSS в логах не сохранён, поэтому в таблицу они не включены.

### A11Y-34: вкладки (свой CDP-скрипт)

Скрипт `scratchpad/023/tabs023.mjs <ширина>`: headless Chrome, свой профиль, cookie, нажатия через `Input.dispatchKeyEvent`, клик через `Input.dispatchMouseEvent`. Пауза после каждой активации 800 мс. Счётчик `shown.bs.tab` показывает, сколько раз вкладка активировалась. Старый тест `dom013` (aboutTabs) не использовался: после правки Tab уводит фокус из tablist на ссылку footer, и следующий в нём Enter перешёл бы по ней.

| Шаг | До (390 и 1440 одинаково) | После (390 и 1440 одинаково) |
| --- | --- | --- |
| S1 Tab-остановки внутри `#ex1` | 3 (`ex1-tab-1`, `-2`, `-3` подряд) | **1** (`ex1-tab-1`, затем ссылка footer на карту) |
| S2 ArrowRight ×3 с tab1 | фокус остаётся на tab1 | tab2 → tab3 → **tab1**; `aria-selected` остаётся у tab1 (стрелки не активируют) |
| S2 ArrowLeft с tab1, Home, End, ArrowLeft | фокус на tab1 | **tab3**, tab1, tab3, tab2 |
| S3 Space на tab2 | `aria-selected` остаётся у tab1 | tab2 `aria-selected="true"`, видна только `ex1-tabs-2`, `.tab-pane.active` = 1, hash `""`, scrollY 773 → 773 (на 1440 761 → 761), `tabindex` −1/0/−1, `shown.bs.tab` +1 |
| S4 ArrowRight на tab3, Enter | Enter активирует, но `tabindex` нет | tab3 `aria-selected="true"`, видна только `ex1-tabs-3`, active = 1, hash `""`, scrollY без изменений, `tabindex` −1/−1/0, `shown.bs.tab` +1 (двойной активации нет) |
| S5 Tab с выбранной вкладки, затем Shift+Tab | Tab ведёт на соседнюю вкладку | Tab уводит фокус за пределы `#ex1` (ссылка `maps.app.goo.gl`), Shift+Tab возвращает на `ex1-tab-3` |
| S6 клик мышью по tab1 | активирует, `tabindex` нет | tab1 `aria-selected="true"`, `tabindex` 0/−1/−1, active = 1, hash `""` |
| Итог | `passed=5 failed=10` | **`passed=15 failed=0`**, `mdbType=object`, `failedRequests=[]` |

Финальный прогон (с проверкой модификаторов): `scratchpad/023/v4/tabs-390.{log,json}`, `v4/tabs-1440.{log,json}`. До правки: `tabs-before-390.log`, `tabs-before-1440.log`. Прогон воркера на промежуточной версии (`v2/tabs-*.log`) дал тот же результат, 15/15.

Модификаторы (`v4/modkeys.txt`). На tab1 диспатчится `keydown` ArrowLeft с `altKey`/`metaKey`/`ctrlKey`/без модификатора. Результат `[["altKey",false,"ex1-tab-1"],["metaKey",false,"ex1-tab-1"],["ctrlKey",false,"ex1-tab-1"],["none",true,"ex1-tab-3"]]`: с модификатором событие не отменяется и фокус не двигается, без модификатора фокус переходит на tab3. Начальные `tabindex` на 390 и 1440: `0,-1,-1`, `typeof mdb` = `object`.

### shot.mjs (9 ширин README, живой сервер 8765)

`about.html`, до → после (`scratchpad/023/shot-before-about.json` → `v4/shot-final-about.json`):

| Ширина | innerWidth | docScrollWidth | bodyScrollWidth | pageHeight до / после | hasHorizontalScroll | raleway400 | headerLoaded | offscreen до / после |
| ---: | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 320 | 320 | 320 | 320 | 2290 / 2290 | false | true | true | 1 / 1 (`button.cc-btn.cc-allow`, баннер, clippedByAncestor) |
| 375 | 375 | 375 | 375 | 2197 / 2197 | false | true | true | 0 / 0 |
| 390 | 390 | 390 | 390 | 2186 / 2186 | false | true | true | 0 / 0 |
| 430 | 430 | 430 | 430 | 2172 / 2172 | false | true | true | 0 / 0 |
| 768 | 768 | 768 | 768 | 2051 / 2051 | false | true | true | 0 / 0 |
| 1024 | 1024 | 1024 | 1024 | 1730 / 1730 | false | true | true | 0 / 0 |
| 1280 | 1280 | 1280 | 1280 | 1709 / 1709 | false | true | true | 0 / 0 |
| 1440 | 1440 | 1440 | 1440 | 1661 / 1661 | false | true | true | 0 / 0 |
| 1920 | 1920 | 1920 | 1920 | 1661 / 1661 | false | true | true | 0 / 0 |

`failedRequests` у about пуст до и после.

`spedycja.html`, до → после (`shot-before-spedycja.json` → `v4/shot-final-spedycja.json`):

| Ширина | 320 | 375 | 390 | 430 | 768 | 1024 | 1280 | 1440 | 1920 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| pageHeight до / после | 2411 / 2411 | 2348 / 2348 | 2334 / 2334 | 2258 / 2258 | 1803 / 1803 | 1676 / 1676 | 1652 / 1652 | 1655 / 1655 | 1795 / 1795 |

На всех ширинах `innerWidth` = `docScrollWidth` = `bodyScrollWidth`, `hasHorizontalScroll=false`, `raleway400=true`, `headerLoaded=true`. offscreen: только на 320 тот же `button.cc-btn.cc-allow` баннера (clipped), до и после. `failedRequests` до и после одинаковы: `404 …/js/about.js`. Это `<script src="js/about.js">` в `spedycja.html:64`, он есть и в `HEAD`, к 023 не относится.

### spedycja: селекторы и изоляция

- В `css/about.css` добавлен один селектор, `.welcome-bg-about` внутри нового `@media (max-width: 575.98px)`. Правило `body` не тронуто. Новые селекторы в разметке и скрипте about: `#ex1`, `h2.h1.s1-title`.
- `node $Q spedycja <w> cookie "[document.querySelectorAll('.welcome-bg-about').length, document.querySelectorAll('#ex1').length, document.querySelectorAll('h2.h1.s1-title').length, matchMedia('(max-width: 575.98px)').matches, getComputedStyle(document.body).fontFamily]"`: на 320/375/390/430 → `[0,0,0,true,"Raleway,sans-serif"]`, на 768/1024/1280/1440/1920 → `[0,0,0,false,"Raleway,sans-serif"]`. Логи: `v2/sel/<w>.txt`.

### Попиксельное сравнение на зеркале

Копия сайта без `.git` и `tasks`: `scratchpad/023/mirror`. sha256 всех файлов до подмены записаны в `mirror-sha256-initial.txt`, после подмены отличаются только `about.html` и `css/about.css`. Зеркало раздавалось на своём свободном порту, `python3 -m http.server`, PID записывался и убивался в конце каждого прогона (70883, 76459, 79395, `ps -p` пуст). Общий сервер 8765 не трогали. Снимки полной страницы: `scratchpad/023/cap023.mjs`, about и spedycja на 9 ширинах. Сравнение: `diff023.mjs` (декодер PNG из probe013b).

- Стабильность: два прогона с исходными файлами (`before-a` и `before-b`) отличаются на 0 px во всех 18 снимках.
- Исходные файлы (`before-a`) против новых (`after-final`, финальный `about.html` `ca9c9aeb…`):

| Снимок | Размер (до = после) | Отличающихся пикселей | bbox (x0,y0 – x1,y1) | y ≥ 400 |
| --- | --- | ---: | --- | ---: |
| about-320 | 320×2290 | 52255 | 0,133 – 223,377 | 0 |
| about-375 | 375×2197 | 61630 | 0,133 – 261,377 | 0 |
| about-390 | 390×2186 | 64106 | 0,133 – 271,377 | 0 |
| about-430 | 430×2172 | 70783 | 0,133 – 299,377 | 0 |
| about-768 / 1024 / 1280 / 1440 / 1920 | 768×2051 / 1024×1730 / 1280×1709 / 1440×1661 / 1920×1661 | 0 | — | 0 |
| spedycja, все 9 ширин | 320×2411 … 1920×1795 | 0 | — | 0 |

  Hero на 320–430 px занимает y = 133.08 … 377.58 (высота 244.5). Все отличия лежат внутри него, в левой части: правый край bbox совпадает с новой точкой затухания (около 70 % ширины). Высота документа (`docH`) и `scrollWidth` на всех ширинах совпадают.
- Промежуточная версия `about.html` (`04c98f47…`, без проверки модификаторов) против финальной: 0 px во всех 18 снимках (`v4/diff-aftera-final.json`). Проверка модификаторов на отрисовку не влияет.

На живом сервере пары `023-before-1440.png` / `023-after-1440.png`, `023-spedycja-before-390.png` / `-after-390.png`, `023-spedycja-before-1440.png` / `-after-1440.png` побайтно одинаковые (sha256 `3430c35c…`, `94b86750…`, `f960791d…`).

### Хэши, diff, границы

- `about.html` `a7c2efcc57bc70531851054ae7ae49ef14eaa7c6b7edd5ea44b91c638b41d2e7` → `ca9c9aeb5192872f6e2878a1d91363340ec34a85ce8ed302c9691dcd4bd19160`.
- `css/about.css` `edcdd7814936753d926dc3ffe0a86a3c26f82ddd74bd4f21febc307e7facffc4` → `aad829583aa9b19824966434ce5f133d68ea66d0b57f79e0d174ff7a0de3ec68`.
- Воркеры v1–v3 проверяли промежуточную версию `about.html` `04c98f47…`. От финальной она отличается одной строкой: в ней не было `|| e.altKey || e.ctrlKey || e.metaKey`. После этой правки повторены вкладки (15/15 на 390 и 1440), проверка модификаторов, shot.mjs на 9 ширинах обеих страниц и полное сравнение на зеркале. Числа выше относятся к финальной версии. Заголовки, `main` и p5 правка скрипта не затрагивает (на зеркале 0 px отличий между версиями).
- `git --no-optional-locks diff --stat -- about.html css/about.css` (относительно `HEAD`, вместе с принятыми правками 007): `about.html | 39` (+33/−6), `css/about.css | 23` (+22/−1), всего 55 вставок и 7 удалений. `git --no-optional-locks -c core.whitespace=cr-at-eol diff --check -- about.html css/about.css`: пусто, код 0.
- Границы. В `tasks/` по сравнению с `scratchpad/023/pre/tasks-ls.txt` от этой задачи добавились только этот отчёт и 18 файлов `tasks/evidence/023-*`. Новые `022-*` созданы параллельной задачей 022. `tasks/023-about-a11y.md` не менялся: 1640 байт, как в снимке. README, BASELINE, SEO-ACCESSIBILITY и файлы других задач не трогали. Git использовался только на чтение.

## Снимки

Первый экран, живой сервер (`shot.mjs`, чистый профиль; на 320 px снизу виден cookie-баннер, он есть и до правки):

![До, 390 px](evidence/023-before-390.png)

![После, 390 px](evidence/023-after-390.png)

![До, 1440 px](evidence/023-before-1440.png)

![После, 1440 px](evidence/023-after-1440.png)

![До, 320 px](evidence/023-before-320.png)

![После, 320 px](evidence/023-after-320.png)

![До, 375 px](evidence/023-before-375.png)

![После, 375 px](evidence/023-after-375.png)

![До, 430 px](evidence/023-before-430.png)

![После, 430 px](evidence/023-after-430.png)

Hero на 320 px без баннера (probe023, профиль cookie):

![До, hero 320 px](evidence/023-hero-320-before.png)

![После, hero 320 px](evidence/023-hero-320-after.png)

Полная страница на 390 px (зеркало, `cap023.mjs`), видны оба `h2` и вкладки:

![До, полная страница 390 px](evidence/023-full-390-before.png)

![После, полная страница 390 px](evidence/023-full-390-after.png)

spedycja (живой сервер), до и после побайтно одинаковые:

![spedycja до, 390 px](evidence/023-spedycja-before-390.png)

![spedycja после, 390 px](evidence/023-spedycja-after-390.png)

![spedycja до, 1440 px](evidence/023-spedycja-before-1440.png)

![spedycja после, 1440 px](evidence/023-spedycja-after-1440.png)

Что видно. На 320/375/390/430 px тёмно-синяя заливка hero слева заходит дальше вправо: до правки она гасла к 40 % ширины, теперь к 70 % (на 390 px примерно до x≈270). Буквы «O firmie» лежат на тёмно-синем и сине-сером фоне, а не на светлом боку контейнера. Контейнер и буквы «U», «A» справа видны, как раньше. «Luklog to logistyka», «Nasze podejście», текст, вкладки, фото и подвал выглядят так же. На 1440 px и на spedycja изменений нет.

## Ограничения

- p5 замерен приближённым методом аудита: снимок при DSF 1, 5-й перцентиль контраста белого к пикселям под глифами. Точного значения контраста текста на фото не существует. На 320 px запас наименьший: p5 3.29, минимальный пиксель 2.58.
- Правило действует только до 575.98 px, как требует задание. На 768 px p5 = 4.36 (порог пройден). Промежуточные ширины 576–767 px не замерялись, на них градиент исходный.
- В footer остаются 2 `h1` («Luklog™», «Dane kontaktowe»): A11Y-09, задача 019. После неё на странице будет ровно один `h1`. Задачу 023 по ним не оценивали.
- Исходный баг MDB 3.3.0 (BS5-beta) не исправлен. Если быстро сменить вкладку во время fade-перехода (клик по tab3 и сразу по tab1), остаются две панели `active show`. Так было и до правки при кликах мышью. Стрелки сделаны с ручной активацией, поэтому при зажатой стрелке баг не возникает. При очень быстрых Enter/Space или кликах (во время fade-перехода) он остаётся, порог по времени не замерялся. В тесте паузы между активациями 800 мс.
- Клавиатурное поведение вкладок зависит от MDB с CDN. Если `mdb.min.js` не загрузится, скрипт ничего не делает (guard): вкладки, как и раньше, не переключаются, и все три остаются в порядке Tab.
- Скринридеры (VoiceOver, NVDA) не проверялись. Проверены только DOM, `tabindex`, `aria-selected` и фокус через CDP.
- На панели `tabpanel` `tabindex` не добавлялся, это вне критериев аудита. Из выбранной вкладки Tab переходит сразу на следующую ссылку (подвал), потому что в панелях нет фокусируемых элементов.
- Статус в `tasks/023-about-a11y.md` не меняли.

Изменённые файлы: `about.html`, `css/about.css`. Новые: `tasks/023-about-a11y-report.md` и 18 снимков `tasks/evidence/023-*`: `023-before-{320,375,390,430,1440}.png`, `023-after-{320,375,390,430,1440}.png`, `023-hero-320-{before,after}.png`, `023-full-390-{before,after}.png`, `023-spedycja-{before,after}-{390,1440}.png`.
