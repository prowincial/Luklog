# Отчёт по заданию 028 — Политика конфиденциальности: SEO и доступность

Статус: принято оркестратором.

## Изменения

Изменён только `privacy-policy.html`. Это три правки, 4 строки: 3 изменены и 1 добавлена. `css/privacy-policy.css` не трогали, это вариант по умолчанию из брифа, обоснование ниже в разделе «Цвет и контраст ссылок».

- Строка 2, SEO-03: `<html lang="pl">` заменён на `<html lang="en">`. Весь текст страницы английский. Других атрибутов `lang` в файле нет (`grep -c 'lang='` = 1).
- Новая строка 8, SEO-06: после `<title>Privacy Policy</title>` добавлена строка `    <link rel="icon" href="media/favicon.webp">`. Отступ 4 пробела, атрибута `type` нет, как на остальных страницах. Путь относительный, как на index/about/spedycja/documents/contact. Абсолютный `/media/...` с livestock сюда не копировали. Сам `media/favicon.webp` не трогали: sha256 `420912fd281bc82b22fa7c033de7deabb06f1e39f8d4dc3195343dfaf66c1449`, 32×32, HTTP 200.
- Строки 59–60 (после вставки это строки 60–61), A11Y-20: в ссылку обёрнуто только значение, подписи «By email: » и «By phone: » остались снаружи `<a>`:
  - `<li>By email: <a href="mailto:info@luklog.pl">info@luklog.pl</a></li>`
  - `<li>By phone: <a href="tel:+48574317777">+48 574 317 777</a></li>`
  
  У `tel:` в адресе только цифры и плюс, видимый номер остался с пробелами. Внутри и вокруг `<a>` нет лишних пробелов и переводов строк.
- Формат файла сохранён: LF (0 символов CR), 69 строк в выводе `wc -l`, после `</html>` нет перевода строки (`tail -c 12 | od -c` даёт `d y > \n \n < / h t m l >`, последний байт `>`). Размер вырос с 3073 до 3188 байт.
- Не делали, как требует бриф: `<title>` (SEO-02), meta description (SEO-01), canonical и OG (SEO-07), ссылку на главную и подключение header/footer (A11Y-19). Год копирайта и юридический текст не меняли.

`diff pre-x/privacy-policy.html privacy-policy.html`, где `pre-x` — распакованный `scratchpad/028/pre/owned.tar`:

```
2c2
< <html lang="pl">
---
> <html lang="en">
7a8
>     <link rel="icon" href="media/favicon.webp">
59,60c60,61
<                 <li>By email: info@luklog.pl</li>
<                 <li>By phone: +48 574 317 777</li>
---
>                 <li>By email: <a href="mailto:info@luklog.pl">info@luklog.pl</a></li>
>                 <li>By phone: <a href="tel:+48574317777">+48 574 317 777</a></li>
```

Других отличий нет.

Видимые изменения (полный список):

1. В разделе «Contact Us» значение `info@luklog.pl` стало ссылкой: синий цвет браузера по умолчанию #0000EE и подчёркивание вместо обычного текста #333. После перехода по ссылке цвет становится visited #551A8B.
2. Так же изменилось значение `+48 574 317 777`.
3. При навигации с клавиатуры на этих двух ссылках появляется стандартное кольцо фокуса браузера (раньше на странице фокусироваться было не на чем).
4. Во вкладке браузера появился значок сайта `media/favicon.webp`. Раньше была пустая или стандартная иконка.

Всё остальное на странице не изменилось: текст, шрифт, переносы строк, отступы, header, footer и высота страницы. Атрибут `lang="en"` визуально ни на что не повлиял, геометрия 28 элементов совпала до пикселя (ниже).

## Проверки

Инструменты: `scratchpad/shot.mjs` (точная CDP-эмуляция, headless Chrome) и `scratchpad/013-me/q013.mjs` в режиме `cookie`. Состояние «до» сняли до правки, сразу после проверки sha256 (`0a7820d2…efb0f` / `be722915…71d64`, совпадают с `pre/owned.sha256`). Каждый прогон прошёл с первого раза, exit 0. Промежуточные файлы лежат в `/private/tmp/claude-501/s/081452035978/scratchpad/028/` (`before-q/`, `before-layout/`, `shot-before.json`, `work/`, `shot-after.json`).

Независимая повторная проверка после правки (`scratchpad/028/verify1–3/`, без записи в репозиторий) дала те же значения: sha256 обоих файлов, тот же diff из трёх фрагментов, `shot.mjs` на 9 ширинах (failedRequests `[]`, pageHeight 1805/1605/1557/1443/1203/1165/1146/1127/1127), q013 на 390 и 1440 (lang, icons, links, title, текст двух последних `li`), Tab 1 и Tab 2 с низом ссылок 801/820 выше верха footer 829, контраст 8.92:1. Снимки «до/после» тоже сравнили визуально.

### Раскладка на 9 ширинах

`shot.mjs` до правки и после. На каждой ширине `innerWidth` равен ширине, `raleway400=true`, `headerLoaded=true`, `offscreen[]` пуст.

| Ширина | docScrollWidth / bodyScrollWidth до → после | hasHorizontalScroll | offscreenCount | pageHeight до → после | footer после (position, y, высота) | `header h1` после | `main` padding-bottom |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 320 | 320/320 → 320/320 | false | 0 → 0 | 1805 → 1805 | static, 1715.1, 90 | rgb(255, 255, 255) | 20px |
| 375 | 375/375 → 375/375 | false | 0 → 0 | 1605 → 1605 | static, 1534.1, 71 | rgb(255, 255, 255) | 20px |
| 390 | 390/390 → 390/390 | false | 0 → 0 | 1557 → 1557 | static, 1486.1, 71 | rgb(255, 255, 255) | 20px |
| 430 | 430/430 → 430/430 | false | 0 → 0 | 1443 → 1443 | static, 1372.1, 71 | rgb(255, 255, 255) | 20px |
| 768 | 768/768 → 768/768 | false | 0 → 0 | 1203 → 1203 | fixed, 829, 71 | rgb(255, 255, 255) | 60px |
| 1024 | 1024/1024 → 1024/1024 | false | 0 → 0 | 1165 → 1165 | fixed, 829, 71 | rgb(255, 255, 255) | 60px |
| 1280 | 1280/1280 → 1280/1280 | false | 0 → 0 | 1146 → 1146 | fixed, 829, 71 | rgb(255, 255, 255) | 60px |
| 1440 | 1440/1440 → 1440/1440 | false | 0 → 0 | 1127 → 1127 | fixed, 829, 71 | rgb(255, 255, 255) | 60px |
| 1920 | 1920/1920 → 1920/1920 | false | 0 → 0 | 1127 → 1127 | fixed, 829, 71 | rgb(255, 255, 255) | 60px |

pageHeight «до» совпал с цифрами из отчёта 012 на всех 9 ширинах. Раскладку дополнительно сняли через q013 (`before-layout/expr.js`, по прогону на ширину, до и после). Отличается на всех ширинах одно поле: `focusables` 0 → 2. Без изменений остались `docSH`, позиция и размер footer, `footerBox` `border-box`, цвет `h1`, `padding-bottom`, цвет текста `rgb(51, 51, 51)`, фон `rgb(248, 249, 250)`, шрифт `Raleway, sans-serif`, `hyphens: manual`.

failedRequests:

- до: `["404 http://127.0.0.1:8765/favicon.ico"]` в `shot.mjs` (общий список для 9 ширин) и в каждом прогоне q013;
- после: `[]` в `shot.mjs` и во всех 17 прогонах q013 (repro, 2 × элементы, Tab 1, Tab 2, 2 × Contact Us, стили ссылок, 9 × раскладка).

Браузер больше не запрашивает `/favicon.ico`: на странице есть `<link rel=icon>`. Новых ошибок нет.

HTTP после правки: `privacy-policy.html` 200, `css/privacy-policy.css` 200, `media/favicon.webp` 200. `/favicon.ico` по-прежнему 404, но страница его больше не запрашивает.

### Критерии находок аудита 013

Одно выражение q013 на 1440 px, `cookie`:

```
node $Q privacy-policy 1440 cookie "({lang: document.documentElement.lang, icons: [...document.querySelectorAll('link[rel~=icon]')].map(l=>l.getAttribute('href')), links: [...document.querySelectorAll('a[href^=mailto], a[href^=tel]')].map(a=>a.getAttribute('href')+'|'+a.textContent), focusables: [...document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]')].length, title: document.title})"
```

До:

```
{"failedRequests":["404 http://127.0.0.1:8765/favicon.ico"],"value":{"lang":"pl","icons":[],"links":[],"focusables":0,"title":"Privacy Policy"}}
```

После:

```
{"failedRequests":[],"value":{"lang":"en","icons":["media/favicon.webp"],"links":["mailto:info@luklog.pl|info@luklog.pl","tel:+48574317777|+48 574 317 777"],"focusables":2,"title":"Privacy Policy"}}
```

| Находка | Критерий | Факт | Итог |
| --- | --- | --- | --- |
| SEO-03 | `document.documentElement.lang` = `"en"`, строка 2 `<html lang="en">`, других `lang` нет | `"en"`, строка 2 `<html lang="en">`, `lang=` в файле 1 раз | выполнено |
| SEO-06 | `link[rel~=icon]` = `["media/favicon.webp"]`, favicon 200, failedRequests пуст | `["media/favicon.webp"]`, 200, `[]` в q013 и в `shot.mjs` на 9 ширинах | выполнено |
| A11Y-20 | ссылки ровно `["mailto:info@luklog.pl\|info@luklog.pl", "tel:+48574317777\|+48 574 317 777"]`, подписи снаружи `<a>` | совпадает; «By email: » и «By phone: » снаружи `<a>` (строки 60–61) | выполнено |

### Текст и геометрия 28 элементов

Выражение `before-q/expr-elems.js`: `title,h1,h2,p,li`, для `title` берётся `textContent`, для остальных `innerText.trim()`, плюс `getBoundingClientRect()`. Сняли на 390 и 1440 до и после, сравнили скриптом `work/cmp.py`:

| Ширина | Элементов до / после | Совпало текстов | Макс. отклонение x/y/width/height, px |
| ---: | --- | --- | ---: |
| 390 | 28 / 28 (title 1, h1 1, h2 7, p 9, li 10) | 28/28 | 0 |
| 1440 | 28 / 28 | 28/28 | 0 |

После правки: пункт 26 «By email: info@luklog.pl», пункт 27 «By phone: +48 574 317 777», пункт 28 «© 2017 — 2025 Luklog. All rights reserved.», `document.title` «Privacy Policy». Всё как до правки. Геометрия совпала точно: смена `lang` и строчные `<a>` переносы не изменили.

### Клавиатура и фокус

Выражение для `--tab N`: `href`, `tagName`, `outlineStyle`/`outlineColor`/`outlineWidth`, `color`, `textDecorationLine`, `:focus-visible`, `top` элемента, `scrollY`.

| Нажатий Tab | До | После |
| ---: | --- | --- |
| 1 | `BODY`, href `null`, outline `none` (фокусироваться не на чем) | `A`, `mailto:info@luklog.pl`, outline `auto` 1px `rgb(0, 95, 204)`, `:focus-visible` true, top 782, scrollY 227 |
| 2 | — | `A`, `tel:+48574317777`, outline `auto` 1px `rgb(0, 95, 204)`, `:focus-visible` true, top 801, scrollY 227 |

Страница прокрутилась до конца (227 = 1127 − 900). Обе ссылки видны над fixed-footer (верх footer 829, высота ссылки 19 px, низ второй ссылки ≈ 820). Кольцо фокуса видно на снимке `028-after-focus-1440.png`. Контраст цвета кольца `#005FCC` к фону `#f8f9fa` 5.68:1, норма для нетекстовых элементов WCAG 1.4.11 ≥ 3:1.

### Цвет и контраст ссылок

Вычисленные стили обеих ссылок на 1440: `color: rgb(0, 0, 238)` (#0000EE, стиль браузера по умолчанию), `text-decoration-line: underline`, `font-family: Raleway, sans-serif`, `font-size: 16px`. Цвет текста пункта `rgb(51, 51, 51)`, фон body `rgb(248, 249, 250)`. Контраст по формуле WCAG 2.x:

| Пара | Контраст | Норма |
| --- | ---: | --- |
| #0000EE (ссылка) к #f8f9fa | 8.92:1 | ≥ 4.5:1, выполнено |
| #551A8B (visited по умолчанию) к #f8f9fa | 10.45:1 | ≥ 4.5:1, выполнено |
| #0000EE к тексту #333 | 1.34:1 | ссылку отличает подчёркивание (WCAG 1.4.1), выполнено |
| #003366 к #f8f9fa (вариант `main a { color: #003366; }`, не применён) | 11.96:1 | — |

Почему CSS не меняли. Подчёркнутая синяя ссылка браузера читается как ссылка без пояснений, контраст 8.92:1 с запасом, фокус виден. CSS-файл и его sha256 остаются как в задании 012. Вариант `main a { color: #003366; }` под цвет заголовков `h2` подходит по контрасту (11.96:1), но от текста #333 ссылка тогда отличалась бы почти только подчёркиванием. К тому же это вкусовое решение о палитре. Его можно принять отдельно по решению пользователя, одним правилом, без удаления подчёркивания и outline.

### Снимки «до/после»

- Первый экран: `028-before-390.png` и `028-after-390.png` совпадают побайтно (sha256 `e0582c30…762f5` у обоих). `028-before-1440.png` и `028-after-1440.png` тоже (`f893aa8f…4b2ff`). Раздел Contact Us в первый экран не попадает.
- Раздел Contact Us (q013, `window.scrollTo(0,1e6)`, scrollTop 713 на 390 и 227 на 1440, до и после одинаковые): отличаются только два значения в списке. Было: обычный текст #333. Стало: синие подчёркнутые `info@luklog.pl` и `+48 574 317 777`. Подписи, переносы, заголовки, отступы и footer не изменились. Это видно при сравнении `028-before-contact-*.png` и `028-after-contact-*.png`.

SHA-256:

| Файл | До (`pre/owned.sha256`, рабочее дерево до правки) | После |
| --- | --- | --- |
| `privacy-policy.html` | `0a7820d2d68921bbc02fbec2eddb8fe63eb8e4a46f1d077d1db016b67e4efb0f` | `90f18c44054760c9feb7717c22ccba57b3b5b5f58b4db2c5bf837dbe25ef0602` |
| `css/privacy-policy.css` | `be722915d2bfc2b4d4c3063d569b9553f0e2e3268b267e9c7ae0cf3872671d64` | не изменился |
| `media/favicon.webp` | `420912fd281bc82b22fa7c033de7deabb06f1e39f8d4dc3195343dfaf66c1449` | не изменился |

`git --no-optional-locks diff --stat HEAD -- privacy-policy.html css/privacy-policy.css`: `privacy-policy.html | 9 ++++++---`, `css/privacy-policy.css | 17 ++++++++++++++++-`. В CSS это принятая правка 012, здесь её не меняли. В HTML к двум строкам Raleway/preconnect из 002 добавились правки этого задания. Состояние других файлов рабочего дерева здесь не оценивается: параллельно работают другие задания. Исполнитель не менял ни одного файла вне разрешённых. В `tasks/` новые только этот отчёт и `evidence/028-*` (9 PNG). `tasks/028-privacy-seo-a11y.md`, `README.md`, `BASELINE.md` и `SEO-ACCESSIBILITY.md` не менялись. Git использовался только на чтение. Процессы Chrome запускали и завершали сами скрипты, ничего по имени не убивали, сервер 8765 не останавливали.

## Замечено, но не исправлено

- A11Y-19: на странице по-прежнему нет ссылки на главную и общего header/footer. Фокусируемых элементов теперь 2 (mailto и tel), но вернуться на сайт можно только кнопкой «Назад». Нужно решение пользователя.
- SEO-02: `<title>Privacy Policy</title>` без бренда («Luklog») и не в формате заголовков остальных страниц. Нужно решение пользователя.
- SEO-01 и SEO-07: нет meta description, canonical и Open Graph.
- Копирайт «© 2017 — 2025» на дату проверки (2026-12-18) устарел.
- Юридическая полнота текста: нет данных администратора данных, оснований обработки по RODO/GDPR, сроков хранения и прав субъекта данных. Это вопрос к пользователю или юристу.
- Корневого `/favicon.ico` в репозитории нет (404). Страницы с `<link rel=icon>` его не запрашивают, но его могут запросить сторонние клиенты (RSS-ридеры, некоторые боты).
- От 768 px fixed-footer при прокрутке закрывает нижние 71 px окна (исходный дизайн, описано в 012). В конце страницы ссылки видны: зазор до footer около 9 px.

## Снимки

### До изменений

![До, 390 px](evidence/028-before-390.png)

![До, 1440 px](evidence/028-before-1440.png)

![До, Contact Us, 390 px](evidence/028-before-contact-390.png)

![До, Contact Us, 1440 px](evidence/028-before-contact-1440.png)

### После изменений

![После, 390 px](evidence/028-after-390.png)

![После, 1440 px](evidence/028-after-1440.png)

![После, Contact Us, 390 px](evidence/028-after-contact-390.png)

![После, Contact Us, 1440 px](evidence/028-after-contact-1440.png)

![После, фокус на mailto после одного Tab, 1440 px](evidence/028-after-focus-1440.png)
