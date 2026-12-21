# Отчёт по заданию 058 — Новогодний режим: политика конфиденциальности и итоговая проверка

Статус: принято оркестратором.

Статус задания не менял («Ожидает»).

Итог:

- В обе политики конфиденциальности добавлен текст про `localStorage`: в конце раздела 6 «Pliki cookie / Cookies». Дата политики — 21 grudnia 2026 r. / 21 December 2026.
- Итоговая проверка всех 20 страниц (10 PL + 10 EN, в том числе обе политики и livestock) на 9 ширинах:
  - в сезон, вне сезона и при «уменьшении движения» — 540 загрузок;
  - 0 ошибок JS, 0 внешних и 0 неудачных запросов, 0 случаев горизонтальной прокрутки.
- Реальные клики мышью поверх идущего снега: меню, переключатель языка, кнопки cookie-баннера, поля и кнопка формы — **396/396**.
- Нагрузка: 60 кадров/с на 390 и 1920.
- Исправлять в коде сайта ничего не пришлось.

## Изменённые файлы

| Файл | Что сделано |
| --- | --- |
| `privacy-policy.html` | Дата «21 grudnia 2026 r.»; в конце раздела 6 — абзац, список из одного пункта и абзац (текст ниже). Структура разделов и заголовки те же, LF, без BOM; отсутствие перевода строки в конце файла сохранено |
| `en/privacy-policy.html` | То же по-английски, дата «21 December 2026» |
| `tasks/EN-GLOSSARY.md` | Раздел «058» с терминами нового текста |
| `tasks/evidence/058-*` | Снимки, скрипты проверок и их результаты |

Не менялись: `header.html`, `en/header.html`, `css/header.css`, `js/holiday.js`, `js/snow.js`, другие страницы. Git-команды, которые меняют рабочее дерево, индекс или ветки, не запускались.

## Текст политики

**PL** (раздел 6, после абзаца «Swój wybór mogą Państwo zmienić…»):

> Oprócz plików cookie serwis zapisuje w pamięci przeglądarki (`localStorage`) wyłącznie Państwa wybór dotyczący trybu świątecznego (świąteczne logo i padający śnieg) – i tylko wtedy, gdy użyją Państwo przełącznika „Tryb świąteczny” w nagłówku strony:
>
> - `luklog-holiday` – czy tryb jest włączony oraz którego okresu dotyczy wybór (sezonu świątecznego od 1 grudnia do 31 stycznia albo pozostałej części roku); wybór obowiązuje do końca tego okresu, później jest pomijany i nadpisywany przy kolejnym użyciu przełącznika.
>
> Ta informacja nie jest przesyłana na serwer i nie służy do identyfikacji Państwa. Jej zapisanie jest niezbędne do działania funkcji, o którą Państwo proszą, dlatego zgodnie z przepisami Prawa komunikacji elektronicznej nie wymaga zgody. Można ją usunąć, usuwając dane tej strony w ustawieniach przeglądarki; tryb świąteczny będzie wtedy włączany i wyłączany automatycznie według daty.

**EN**:

> Besides cookies, the website stores only one thing in your browser’s local storage (`localStorage`): your choice for the holiday mode (the holiday logo and falling snow), and only after you use the “Holiday mode” switch in the page header:
>
> - `luklog-holiday` – whether the mode is on and which period the choice applies to (the holiday season from 1 December to 31 January, or the rest of the year); the choice applies until the end of that period, after which it is ignored and overwritten the next time you use the switch.
>
> This information is not sent to the server and is not used to identify you. Storing it is strictly necessary for the function you ask for, so under the Polish Electronic Communications Law it does not require your consent. You can remove it by clearing this website’s data in your browser settings; the holiday mode will then switch on and off automatically by date.

### Почему так

- **Форма как у cookie.** Перечень в виде списка `<code>имя</code> – что хранится, срок` повторяет список cookie выше в том же разделе. Заголовок «6. Pliki cookie / Cookies» не менял: структура политики та же.
- **Срок.** Написано «до конца этого периода, потом пропускается и перезаписывается», а не «удаляется». Так точнее по коду 057: загрузчик берёт запись, только если `season` совпадает с текущим ключом (`2026-27` или `off-2027`). Старая запись физически остаётся в браузере, пока её не перезапишет следующий клик. Период — либо сезон (1.12–31.01), либо остальная часть года: выбор можно сделать и летом.
- **«Только после использования переключателя».** Проверено по коду: единственный `localStorage.setItem` — в `LuklogHoliday.set()`, его вызывает только клик по переключателю (`js/holiday.js`). При загрузке значение только читается. В матрице ниже после 540 загрузок без кликов ключ `luklog-holiday` ни разу не появился (`stored: null`).
- **Не уходит на сервер.** В `holiday.js` и `snow.js` нет `fetch`/XHR/`sendBeacon`; значение не попадает и в cookie.
- **Правовое основание.**
  - В разделе 2 и в разделе 6 закон назван без номера статьи: «przepisy Prawa komunikacji elektronicznej». Я сохранил этот стиль и номер статьи (art. 399 ust. 3 pkt 2 PKE — исключение для хранения, необходимого для услуги, о которой просит пользователь) в текст не вставлял.
  - Новый пункт в раздел 2 не добавлял. Выбор режима не связан с человеком и не служит для его идентификации. Отдельное основание по RODO, не согласованное с разделом 2, не придумывал.
  - Если юрист захочет номер статьи, его можно добавить в обе версии одной фразой.
- **Как удалить.** «Usuwając dane tej strony w ustawieniach przeglądarki / clearing this website’s data» — по аналогии с абзацем про cookie. Добавлено, что будет после удаления: режим снова идёт по дате.

Снимки раздела 6: `058-privacy-{pl,en}-{390,1440}-section6.png`. На странице видна дата 21 grudnia 2026 r. / 21 December 2026 (проверено чтением DOM на 390 и 1440).

## Проверки

Headless Chrome по CDP, сайт с `127.0.0.1:8765`, часовой пояс `Europe/Warsaw`.

- Дата подменялась так же, как в 057 (`Page.addScriptToEvaluateOnNewDocument`, подкласс `Date`, часы идут). В каждой загрузке проверено, что страница видит нужный год и месяц: 0 расхождений.
- Перед каждой загрузкой ключ `luklog-holiday` удалялся, то есть работает правило по дате.
- Cookie-баннер в матрице закрыт cookie `cookieConsent=essential`. Сам баннер проверялся отдельно, в кликах.
- Все Chrome, которые я запускал, закрыты по PID. Сервер `:8765` не трогал.

### 1. Матрица: 20 страниц × 9 ширин (`058-matrix.mjs`)

Ширины: 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920.

| | В сезон, 21.12.2026 | Вне сезона, 15.06.2027 | Reduced motion, 21.12.2026 |
| --- | --- | --- | --- |
| Загрузок (страниц × ширин) | 180 (20 × 9) | 180 | 180 |
| Ошибки JS (исключения, `console.error`/`warn`, `Log` error) | **0** | **0** | **0** |
| Внешние запросы | **0** | **0** | **0** |
| Неудачные запросы (≥ 400 / сбой) | **0** | **0** | **0** |
| Горизонтальная прокрутка (`scrollWidth` > ширины окна) | **0** | **0** | **0** |
| Режим на 162 загрузках с шапкой (`holiday-mode`, `aria-pressed`) | вкл. 162/162 | выкл. 162/162 | вкл. 162/162 |
| Снег (`canvas.luklog-snow`, `LuklogSnow.isRunning()`) | 162/162; `pointer-events: none`, `z-index: 1025` | 0 | 0 |
| `holiday.js` / `snow.js` в сети | 162 / 162, тип `Script` | 162 / 0 | 162 / 0 |
| Логотип | `logo-holiday.webp` | `logo.webp` | `logo-holiday.webp` |
| Запись в `localStorage` без клика | нет | нет | нет |
| Страницы политики (18 загрузок) | без класса режима, без canvas, без JS режима; 6–7 запросов | то же | то же |

DevTools Issues:

- на страницах с шапкой — те же, что в 057 и в HEAD: `DeprecationIssue` (синхронный XHR cookieconsent, 039) и `PerformanceIssue` (`document.cookie` в подвале);
- на страницах политики в матрице тоже записан `PerformanceIssue`. Отдельная «чистая» загрузка `privacy-policy.html` (`issue.mjs` в scratchpad, с подменой даты и без неё) даёт 0 issues. Значит, это отчёт предыдущей страницы (`contact.html`), который пришёл после сброса журнала, а не проблема политики. На страницах политики нет ни одного скрипта.

### 2. Клики сквозь снег (`058-inter.mjs`) — **396/396**

PL и EN × 320, 390, 768, 1024, 1440, 1920, 21.12.2026, снег идёт.

- **Как проверялось.** Клики настоящие, через `Input.dispatchMouseEvent`, в центр элемента. Для каждой точки записано:
  - `hitOk` — `elementFromPoint` при обычном снеге возвращает сам элемент;
  - `covered` — на время проверки canvas делался кликабельным. `covered: true` значит, что снег действительно лежит поверх этой точки, то есть проверка не пустая.
- **Итог по точкам:** 258 проверок, снег шёл во всех 258. Поверх элемента — 186. Под элементом — 72: кнопки баннера (z 9999), список «Usługi» при ≥ 992 и меню языка (z 1030), как задумано в 056.

| Что | Проверок | Результат |
| --- | ---: | --- |
| Гамбургер (< 992): клик открывает меню | 6 + 6 | ✓ |
| Пункты меню: попадание при снеге поверх | 60 | ✓ |
| «Usługi / Services»: клик открывает список; 4 пункта списка; клик по «Transport krajowy» → переход | 12 + 48 + 12 | ✓ |
| «O firmie / About»: клик → переход на `about.html` | 12 | ✓ |
| Переключатель языка: клик открывает меню; клик по другому языку → `en/about.html` / `about.html` | 12 + 12 + 12 | ✓ |
| Cookie-баннер, каждая кнопка на свежей загрузке без cookie: «Odrzuć / Deny», «Tylko niezbędne / Essentials only», «Zezwól na wszystkie / Allow all» — попадание, клик закрывает баннер, `cookieConsent` = `deny` / `essential` / `allow` | 36 + 36 | ✓ |
| Форма «Kontakt»: клик по каждому из 4 полей → фокус в поле, ввод текста → значение в поле | 48 | ✓ |
| Кнопка «Wyślij wiadomość / Send message»: клик запускает проверку формы (неверный e-mail → `aria-invalid="true"`, сообщение об ошибке) | 12 | ✓ |
| Переключатель режима: клик → выкл., снег убран | 12 | ✓ |
| Ошибки JS / внешние / неудачные запросы во всех сценариях | 12 × 5 | 0 / 0 / 0 |

Отправку формы с моком 040 не делал: хватило фокуса, ввода и клика по кнопке. Кнопка срабатывает, но до сети дело не доходит из-за неверного e-mail.

### 3. Reduced motion

180 загрузок — третий столбец матрицы:

- режим включён (новогодний логотип, `aria-pressed="true"`);
- canvas нет, `snow.js` не запрашивается;
- 0 ошибок, 0 внешних и неудачных запросов, 0 горизонтальной прокрутки.

### 4. Нагрузка: index, 5 с, снег вкл./выкл. (`058-perf.mjs`)

Headless Chrome с GPU, как в 056.

- Время кадра — интервалы `requestAnimationFrame`.
- «JS в rAF» — время внутри всех колбэков `requestAnimationFrame` страницы. На главной это только снег.
- Script и Task — разница `Performance.getMetrics` за окно.

| Экран | Снег | Кадров за 5 с | Кадр, сред. / p95 / макс., мс | Кадров > 20 мс | JS в rAF за кадр, сред. / макс., мс | Script, мс/с | Task, мс/с | JS heap, МБ |
| --- | --- | ---: | --- | ---: | --- | ---: | ---: | ---: |
| 390×844, DPR 3 (canvas 780×1688) | вкл. | 301 | 16,63 / 16,8 / 16,8 | 0 | 0,21 / 0,4 | 14,8 | 49,8 | 2,1 |
| 390×844, DPR 3 | выкл. | 302 | 16,61 / 16,7 / 16,8 | 0 | — | 1,2 | 9,9 | 2,2 |
| 1920×900, DPR 1 | вкл. | 301 | 16,63 / 16,7 / 16,8 | 0 | 0,55 / 0,8 | 35,1 | 87,4 | 1,7 |
| 1920×900, DPR 1 | выкл. | 302 | 16,58 / 16,8 / 16,8 | 0 | — | 1,1 | 9,3 | 2,5 |
| 390, CPU ×4 (эмуляция) | вкл. | 301 | 16,64 / 16,7 / 16,8 | 0 | см. ниже | — | — | 3,3 |
| 390, CPU ×4 | выкл. | 302 | 16,59 / 16,8 / 16,8 | 0 | — | — | — | 1,1 |

- Со снегом 60 кадров/с без пропусков на обоих экранах, в том числе при замедлении CPU в 4 раза.
- На телефоне снег берёт ≈1,5 % времени основного потока (14,8 мс скрипта в секунду), на 1920 — ≈3,5 %. Цифры того же порядка, что в 056 (11,0 и 30,9 мс/с).
- В прогоне с CPU ×4 `Performance.getMetrics` и `performance.now()` дали время JS **меньше**, чем без замедления (3,2 мс/с, 0,05 мс за кадр). Это неправдоподобно, поэтому эти цифры в таблицу не вписаны. Считаю надёжной только частоту кадров в этом прогоне.

### 5. Снимки

| Файл | Что на нём |
| --- | --- |
| `058-index-390-on.png`, `058-index-1440-on.png` | Главная PL, 21.12.2026, DPR 2, первый экран: новогодний логотип, снег, синий трек переключателя (на 1440 — в верхней полосе слева от соцсетей, на 390 — рядом с флагом) |
| `058-index-390-off.png`, `058-index-1440-off.png` | То же с сохранённым «выкл.»: обычный логотип, снега нет, серый трек |
| `058-privacy-{pl,en}-{390,1440}-section6.png` | Раздел 6 политики с новым текстом |
| `058-*.mjs`, `058-*.json` | Скрипты (`cdp`, `matrix`, `inter`, `perf`, `evid`) и результаты (`matrix-in/out/reduce`, `inter`, `perf`). Скрипты импортируют `./cdp.mjs`, запускались из scratchpad `058/` |

## Ограничения

- Номер статьи PKE в текст не вписан, чтобы сохранить стиль политики (см. «Почему так»). Юридическую формулировку стоит показать юристу.
- Срок в политике описан как «пропускается и перезаписывается»: код 057 старую запись не удаляет. Если нужно «удаляется», загрузчик в `header.html`/`en/header.html` может делать `removeItem` для записи чужого сезона. Это правка принятого 057, решение за оркестратором.
- На страницах политики нет общей шапки, поэтому там нет ни режима, ни снега (как в 057). Политика описывает переключатель «в nagłówku strony» других страниц.
- Замеры нагрузки — headless Chrome на Mac. Настоящий телефон, Safari и Firefox не проверялись. Замедление CPU ×4 — эмуляция, и время JS в ней Chrome посчитал неправдоподобно.
- axe для страниц политики не запускался: добавлены только обычные `<p>`, `<ul>/<li>`, `<code>`, такие же, как в соседнем списке cookie.
