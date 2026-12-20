# Отчёт по заданию 039 — Шрифты и библиотеки с собственного сервера

Статус: принято оркестратором.

Все шрифты, стили и скрипты теперь лежат в новой папке `vendor/` и грузятся с того же сервера, что и сайт. На всех 14 страницах (7 польских, 7 в `en/`) браузер больше не обращается к внешним доменам. До изменения таких адресов было 11–12 на страницу с шапкой и подвалом и 3 на страницах политики. Внешний вид не изменился: высота всех 14 страниц на 9 ширинах та же, снимки «до» и «после» совпадают пиксель в пиксель. Исключения — раздел 3 политики (текст изменён по заданию) и 15–18 пикселей с разницей 1/255 на livestock (разбор ниже). В политике (PL и EN) из раздела 3 убраны Google Fonts, CDN и абзац о соединении браузера с их серверами.

## Изменения

### Страницы и фрагменты — меняли только адреса в `<link>`/`<script>`

Файлы: `index`, `about`, `spedycja`, `livestock`, `documents`, `contact`, `privacy-policy`, `footer` (`.html`) и такие же в `en/`. `header.html` и `en/header.html` не менялись: внешних ссылок в них нет. Окончания строк сохранены, CRLF остался в `index.html`, `livestock.html`, `en/index.html`, `en/livestock.html`. CSS сайта, `media/` и тексты страниц не тронуты: `diff -rq` с копией до правки пуст. Сравнение с этой копией: в 12 страницах и 2 подвалах изменились только строки с адресами ресурсов, в двух политиках — ещё строки раздела 3.

| Было | Стало (корень → `en/`) |
| --- | --- |
| `<link rel="preconnect" href="https://fonts.gstatic.com">` (на 14 страницах) | удалено |
| `fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap` | `vendor/fonts/raleway.css` → `../vendor/fonts/raleway.css` |
| `cdn.jsdelivr.net/npm/bootstrap-icons@1.3.0/font/bootstrap-icons.css` (страницы) и `…/bootstrap-icons/font/bootstrap-icons.css` без версии (подвалы) | `vendor/bootstrap-icons-1.13.2/bootstrap-icons.css` |
| `cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta2/dist/css/bootstrap.min.css` | `vendor/bootstrap-5.0.0-beta2/bootstrap.min.css` (`integrity` и `crossorigin` оставлены, хэш совпадает) |
| `code.jquery.com/jquery-3.3.1.js` | `vendor/jquery-3.3.1/jquery-3.3.1.js` (`integrity` оставлен) |
| `cdnjs…/mdb-ui-kit/3.3.0/mdb.min.js` (about, spedycja и их `en/`) | `vendor/mdb-ui-kit-3.3.0/mdb.min.js` |
| `cdnjs…/cookieconsent2/3.1.0/cookieconsent.min.css` и `.js` (подвалы) | `vendor/cookieconsent-3.1.0/…` |

Пути относительные, как у соседних `css/…`. Фрагменты вставляются в страницу, поэтому их адреса считаются от страницы: `footer.html` → `vendor/…`, `en/footer.html` → `../vendor/…`. Порядок подключения не менялся: на about MDB по-прежнему грузится до jQuery.

### Политика конфиденциальности, раздел 3 (`privacy-policy.html`, `en/privacy-policy.html`)

- Пункт Google: «…obsługa poczty elektronicznej w domenie luklog.pl.» / «…email for the luklog.pl domain.» — «Google Fonts» убрано.
- Пункт о CDN (jsDelivr, cdnjs, code.jquery.com) удалён.
- От абзаца «Podczas wyświetlania strony Państwa przeglądarka łączy się bezpośrednio z serwerami Google Fonts i wymienionych CDN…» / «When a page is displayed, your browser connects directly…» осталась только последняя фраза: «Dane mogą być także udostępnione organom publicznym, jeżeli obowiązek taki wynika z przepisów prawa.» / «Data may also be disclosed to public authorities where the law requires it.»
- Раздел 4 не менялся. Формулировка «Część wymienionych dostawców…» по-прежнему верна: GitHub и Google связаны с США. Дата «20 grudnia 2026 r.» / «20 December 2026» оставлена как есть. Остальные разделы не тронуты.

### Новая папка `vendor/` (1,2 МБ)

Всё скачано curl с официальных CDN в пустую временную папку. Сами файлы не менялись, кроме `fonts/raleway.css`. `vendor/README.md` (на английском, потому что файл публичный) описывает версии, источники, лицензии и SHA-256, а также напоминает: при замене `bootstrap.min.css` или jQuery нужно обновить SRI на страницах.

| Файл | Версия / источник | Размер | SHA-256 | Лицензия |
| --- | --- | --- | --- | --- |
| `fonts/raleway-v37-latin.woff2` | Raleway v37, Google Fonts (`…/s/raleway/v37/1Ptug8zYS_SKggPNyC0IT4ttDfA.woff2`) | 43 120 | `10f1a0ef3f3497901c1c3e9987d0cb97d092a6ce1ff45669a1aed503cf67e6ef` | OFL 1.1 (`fonts/OFL.txt`) |
| `fonts/raleway-v37-latin-ext.woff2` | Raleway v37 (`…1Ptug8zYS_SKggPNyCMIT4ttDfCmxA.woff2`) | 26 520 | `5730d3e0b43947bf35e7816fdbc1564a3017ba4f9f3e185e91f4095ed6af8838` | OFL 1.1 |
| `fonts/raleway.css` | 8 правил `@font-face`: 4 веса × 2 подмножества | 3 286 | `df591d7045efcffd8cf7c781a1df84ccade5dcd4b394a2e0caa671319b06613a` | — |
| `bootstrap-5.0.0-beta2/bootstrap.min.css` | jsDelivr `bootstrap@5.0.0-beta2/dist/css` | 153 402 | `9eaec9d24b1ee74ba959d3625d10ecb8677f0247da1f3d215fc1e0094b020126` | MIT (`LICENSE`) |
| `bootstrap-icons-1.13.2/bootstrap-icons.css` | jsDelivr `bootstrap-icons@1.13.2/font` | 99 556 | `60da58893ec6f16edabdac4f79a10dd73151010407782e90236286db0ee71992` | MIT (`LICENSE`) |
| `bootstrap-icons-1.13.2/fonts/bootstrap-icons.woff2` | там же | 134 012 | `2b7689746f87e0beeae25338bc021dd2515c2f6f003f3d3d064d878d380b2150` | MIT |
| `bootstrap-icons-1.13.2/fonts/bootstrap-icons.woff` | там же | 180 288 | `24929e8a44da027588f833d4e82240ee734bd65bf962b08b0545af58a9ce80fa` | MIT |
| `jquery-3.3.1/jquery-3.3.1.js` | code.jquery.com | 271 751 | `d8aa24ecc6cecb1a60515bc093f1c9da38a0392612d9ab8ae0f7f36e6eee1fad` | MIT (`LICENSE.txt` из npm jquery@3.3.1) |
| `cookieconsent-3.1.0/cookieconsent.min.js` | cdnjs `cookieconsent2/3.1.0` | 20 808 | `cb41292903f6bd996333bdfe6fbc58e1dbdb6109074505ee3ea46373bb23be70` | MIT (`LICENSE`, `licence` из npm cookieconsent@3.1.0) |
| `cookieconsent-3.1.0/cookieconsent.min.css` | там же | 4 064 | `79b378e8f3c1fece39a1472a2e7d920ab80eb5881525a1622d9dbaa954aa23c3` | MIT |
| `mdb-ui-kit-3.3.0/mdb.min.js` | cdnjs `mdb-ui-kit/3.3.0` | 220 911 | `7591721c56f67691f9635b748ce15cf8d4b6bce926c42b96c19613bc7822401d` | MIT (`LICENSE.txt`) |

Сверки:

- **SRI.** `bootstrap.min.css` даёт sha384 `BmbxuPwQa2lc/FVzBcNJ7UAyJxM6wuqIj61tLrc4wSX0szH/Ev+nYRRuWlolflfl`, jQuery — sha256 `2Kok7MbOyxpgUVvAk/HJ2jigOSYS2auK4Pfzbm7uH60=`. Оба совпадают с атрибутами `integrity` на 12 страницах. Браузер файлы принял: ошибок загрузки 0.
- **cdnjs и npm.** `mdb.min.js` и оба файла CookieConsent с cdnjs побайтно совпадают с файлами из npm-пакетов на jsDelivr.
- **Лицензия MDB.** В npm-пакете `mdb-ui-kit@3.3.0` вместо текстового файла лицензии лежит `License.pdf`. Его раздел «FREE version — MIT License, Copyright 2020 MDBootstrap.com» перенесён в `LICENSE.txt` дословно, с пометкой об источнике.
- **Версия Bootstrap Icons.** Выбрана 1.13.2. Неверсионированная ссылка из подвала сейчас отдаёт именно её (data.jsdelivr.com: resolved 1.13.2, CSS побайтно совпадает с `@1.13.2`). Именно она и рисовала иконки раньше: стили подвала подключаются последними и перекрывали и классы, и `@font-face` версии 1.3.0. Если бы выбрали 1.3.0, сменились бы кодовые точки и сами иконки.

  Все `bi-*` классы сайта есть в 1.13.2: `bi-arrow-right-short` (8 вхождений), `bi-envelope` (2), `bi-facebook` (2), `bi-geo-alt` (4), `bi-instagram` (2), `bi-linkedin` (2), `bi-telephone` (6), `bi-twitter` (2). Таблица с кодовыми точками — `evidence/039-vendor.txt`.
- **Raleway.** CSS запрошен у Google с User-Agent Chrome 131. Google отдаёт вариативный шрифт: один woff2 на подмножество для всех весов 400–700. Сохранены только latin и latin-ext. В `raleway.css` та же структура, что у Google: `font-style`, `font-weight`, `font-display: swap`, `unicode-range` без изменений, `url("raleway-v37-….woff2")` — относительно самого CSS. Отброшены cyrillic, cyrillic-ext и vietnamese.

  На всех 14 страницах нет символов, которые попали бы только в отброшенные подмножества. Проверка: `body.innerText` и `title` сверены с диапазонами latin и latin-ext, результат пуст. Символы вне всех подмножеств Raleway (например, «→») и раньше рисовались запасным шрифтом, поэтому их не учитывали.

## Проверки (Chrome headless, сервер 127.0.0.1:8765)

Перед правкой копия сайта сохранена в черновике и для сравнений поведения отдавалась отдельным сервером на :8766. Его запускал я, остановил по PID.

1. **Сеть, чистый профиль, баннер cookie показан, ширины 1440 и 390.** Учитывались все `Network.requestWillBeSent` и `performance` resource entries.
   - Внешних адресов: было 11 (index, livestock, documents, contact и их `en/`), 12 (about, spedycja и их `en/`), 3 (политики); стало 0 на всех 14.
   - Ошибок загрузки 0, ответов ≥ 400 нет.
   - Запросов на страницу стало на 2 меньше (например, index 35 → 33): шрифт иконок 1.3.0 больше не грузится, а CSS Raleway берётся один раз.
   - Отдельный прогон проверки функций: тоже 0 внешних адресов и 0 ошибок на 14 страницах.
   - На en-страницах загружаются `/vendor/…` через `../vendor/`. Файлы: `evidence/039-network.json`.
2. **Высота страниц, 9 ширин** (320, 375, 390, 430, 768, 1024, 1280, 1440, 1920; профиль с согласием на cookie). На 12 страницах все 108 значений совпали с исходными. На двух политиках страница короче на столько, сколько занимал удалённый текст. PL: 5119 → 4910 при 320 … 1884 → 1846 при 1920. EN: 4340 → 4169 … 1827 → 1808. Горизонтальной прокрутки нет ни на одной странице и ширине. Файл: `evidence/039-heights.json`.
3. **Попиксельное сравнение.** Сравнивались 56 пар снимков: на 14 страницах полная страница с согласием и окно с баннером, каждое при 390 и 1440. Скрипт сравнивает PNG по каждому пикселю.
   - **48 пар совпали полностью** (0 отличающихся пикселей), в том числе шапка, иконки, тексты Raleway всех весов, польские буквы, баннер. Разницы от сглаживания шрифта нет: файлы шрифтов те же, что отдавал Google.
   - **`livestock` и `en/livestock`, окно 1440 с баннером: 18 и 15 пикселей**, разница 1/255 на канал. Все они — в скруглённых углах (4 px) карточек `.animal-card` у правого края (x 1018–1019 и 1202–1203). Разница воспроизводится и не зависит от задержки (1,5 и 6 с). Повторный прогон новой версии против новой даёт 0, исходная копия против «до» — тоже 0. Если скрыть `.cc-window`, исходная и новая версии совпадают в 0. Значит, это сглаживание углов в слое, который Chrome собирает под фиксированным баннером, а не шрифты или иконки. Глазом не видно. Полностраничные снимки livestock совпадают в 0.
   - **Политики PL и EN (полные снимки):** совпадают все строки сверху до раздела 3 и снизу после него. Разница только в полосе раздела 3: PL 390 — 1896–2138 → 1896–1986, EN 390 — 1687–1891 → 1687–1739. На 1440 полоса начинается с 900: верх раздела закрыт фиксированной нижней плашкой страницы на снимке «во всю высоту», так было и до правки. Окна с баннером на политиках совпадают в 0. Файл: `evidence/039-pxdiff.txt`.
4. **Шрифты.**
   - `document.fonts.load` и `check` для Raleway 400/500/600/700 с «Aąęłśżźćńó» дают `true` на 14 страницах.
   - Загружаются только `/vendor/fonts/raleway-v37-latin.woff2` и `…-latin-ext.woff2`: latin-ext грузится, когда на странице есть польские буквы; на английских страницах их источник — адрес «Cieleśnica» в подвале.
   - `CSS.getPlatformFontsForNode` на элементах с польскими буквами (по одному на каждый вес, 22 элемента на 14 страницах) везде показывает один шрифт: «Raleway Thin*» (веб-шрифт; так называется вариативный файл Google). Запасных шрифтов нет. Пример: about, вес 400, «śćłąóżńęź» — 342 глифа, все из Raleway. Файл: `evidence/039-diacritics.txt`.
5. **Иконки.** На 12 страницах с подвалом проверено 8–12 элементов `.bi` на странице. У всех `font-family: bootstrap-icons`, кодовые точки из 1.13.2, размеры как раньше (16×19, 14×16, 24×29).
   - Ширина глифа шрифтом иконок 16 px против 11,55 px у запасного serif — значит, рисуется настоящий глиф, а не квадрат-заглушка.
   - Ширина, высота и кодовые точки совпадают с исходной версией.
   - Отличие одно: `document.fonts.check('16px bootstrap-icons')` теперь `false`. Подвал подключает тот же CSS второй раз, и первый из двух одинаковых `@font-face` остаётся «unloaded». Второй, который и работает, — «loaded». Раньше оба были «loaded», потому что это были разные файлы (1.3.0 и 1.13.2). На отрисовку это не влияет: снимки совпадают.
6. **Баннер cookie.** На 12 страницах в чистом профиле он показан с теми же кнопками («Odrzuć / Tylko niezbędne / Zezwól na wszystkie», «Deny / Allow only essentials / Allow all»), прямоугольник при 390 — `[0, 635, 390×209]`, как до правки. Кнопки нажимались по очереди (allow, dismiss, deny). После каждого нажатия баннер скрывается и ставятся cookie, например `cookieconsent_status=dismiss; cookieConsent=essential` или `…=deny; cookieConsent=deny`. Результат совпадает с исходной версией.
7. **Вкладки MDB (about, en/about).** `window.mdb` — объект. Нажатие на 2-ю вкладку: она становится `active`, `aria-selected="true"`, у панели классы `tab-pane fade active show` и она видна, 1-я панель скрыта. На spedycja и en/spedycja `mdb` тоже загружается. Всё как в исходной версии.
8. **Гамбургер (390) и переключатель языка (390 и 1440).**
   - Гамбургер: меню раскрывается с высоты 0 до 148 px, `show`, `aria-expanded="true"`.
   - Переключатель языка: список открывается, `[192, 99, 128×84]` при 390 и `[1240, 160, 128×84]` при 1440, ссылки на парную страницу.
   - На 12 страницах результаты совпадают с исходными. Файл: `evidence/039-functional.json`.
9. **Консоль и Issues DevTools (index, about, en/spedycja, privacy-policy).** Ошибок и предупреждений в консоли нет ни до, ни после. Новое — запись DevTools Issues о синхронном XHR, см. ограничение 1. Файл: `evidence/039-console.txt`.

## Снимки (`tasks/evidence/`)

- `039-privacy-pl-sec3-before-390.png`, `…-after-390.png`, `…-before-1440.png`, `…-after-1440.png` и то же для `en` — разделы 3–4 политики до и после.
- `039-after-index-clean-390.png`, `039-after-index-clean-1440.png` — главная с баннером; совпадает с исходной в 0 пикселей.
- `039-after-en-about-full-1440.png`, `039-after-contact-full-390.png` — полные страницы после правки; совпадают с исходными в 0 пикселей.
- Данные: `039-network.json`, `039-heights.json`, `039-pxdiff.txt`, `039-functional.json`, `039-diacritics.txt`, `039-vendor.txt` (SHA-256, SRI, сверки, таблица `bi-*`), `039-console.txt`.
- Все 112 снимков «до» и «после» лежат в черновике `/private/tmp/claude-501/s/081452035978/scratchpad/039/before/` и `/private/tmp/claude-501/s/081452035978/scratchpad/039/after/`.

## Ограничения и замечания

1. **CookieConsent теперь подгружается синхронным XHR.** Его `<script src>` стоит внутри `footer.html`, который вставляется через jQuery `.load()`. Для адреса со своего домена jQuery 3.3.1 скачивает такой скрипт запросом XHR с `async:false` (`_evalUrl`), а не тегом `<script>`, как раньше для cdnjs.

   DevTools показывает Issue `XMLHttpRequestSynchronousInNonWorkerOutsideBeforeUnload` (jquery-3.3.1.js:9488). Ошибкой это не считается. Файл 20 КБ с того же сервера, баннер работает (п. 6). Скрипт подвала и так ждёт `window.cookieconsent`, поэтому порядок загрузки ему не важен.

   Убрать это можно отдельной задачей: подключить `cookieconsent.min.js` в `<head>` страниц с `defer`. Это изменение разметки сверх замены адресов, поэтому здесь его не делал.
2. **Повторное подключение Bootstrap Icons.** Подвал подключает тот же `bootstrap-icons.css`, что и `<head>` страниц. Повторно он берётся из кэша, отдельного сетевого запроса нет (п. 1). Ссылку в подвале оставил, чтобы фрагмент оставался самодостаточным; её можно убрать отдельной правкой (см. п. 5 проверок).
3. **Кэширование.** GitHub Pages отдаёт все файлы с `Cache-Control: max-age=600`. CDN кэшировали библиотеки на год, и между сайтами этот кэш больше не делится (в современных браузерах он и так разделён по сайтам). Версия есть в имени папки, поэтому при обновлении библиотеки менять адрес всё равно придётся, и старая копия не «залипнет».

   Объём для посетителя почти тот же. jQuery и раньше был неминифицированный, 272 КБ без сжатия; GitHub Pages отдаёт gzip.
4. **Source maps.** `bootstrap.min.css` и `mdb.min.js` ссылаются на `.map`-файлы. Их не вендорил, поэтому с открытыми DevTools разработчик увидит 404 на `.map`. Посетителей это не касается.
5. **Raleway с Google Fonts — подмножества, а не полный шрифт.** Если на сайте появятся символы кириллицы или вьетнамского, они будут нарисованы запасным шрифтом. Сейчас таких символов нет.
6. **Обновления больше не приходят сами.** Футер раньше брал Bootstrap Icons без версии, то есть всегда последнюю. Теперь версия зафиксирована на 1.13.2. Обновление Bootstrap, jQuery и MDB не входило в задачу и не делалось.
7. **Юридический текст.** Раздел 3 только сокращён, новых утверждений не добавлено. Утверждение, что ресурсы теперь грузятся со своего сервера, в текст не вносил, хотя оно верно. Если пользователь хочет его явно, это одна фраза в разделе 3.
