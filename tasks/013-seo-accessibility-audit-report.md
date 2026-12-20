# Отчёт по заданию 013 — Аудит SEO и доступности

Статус: принято оркестратором.

## Изменения

- Новый файл `tasks/SEO-ACCESSIBILITY.md`: 8 находок SEO (SEO-01…SEO-08) и 36 находок доступности (A11Y-01…A11Y-36). У каждой находки есть страницы, элемент (файл:строка, селектор), шаг воспроизведения, факт, ожидаемый результат, измеримые критерии приёмки, файлы для исправления и ограничения. Там же сводная таблица и матрица «пункт × страница», разделы «Проверено, дефектов нет» и «Не проверено имеющимися средствами».
- Новый файл — этот отчёт.
- 12 новых снимков `tasks/evidence/013-*.png` (список в разделе «Снимки»).
- Сайт не менялся: ни один `.html`, `.css`, файл в `media/` или `docs/`. `tasks/README.md`, `tasks/BASELINE.md`, файлы заданий (включая `013-seo-accessibility-audit.md` и `014-image-optimization.md`), прошлые отчёты и снимки не трогались. Новых файлов заданий `NNN-*.md` нет: порядок исправлений определят оркестратор и пользователь.
- Скрипты, JSON, черновики и axe-core лежат только в scratchpad `/private/tmp/claude-501/s/081452035978/scratchpad/` (`013-w1/`, `013-w2/`, `013-w3/`, `013-me/`, `axe/`). В репозитории нет `package.json`, `node_modules` и временных файлов.

## Проверки

Инструменты: Google Chrome 159.0.8154.108 headless по CDP, Node v26.13.0, без npm-зависимостей. Каждый запуск получал отдельный профиль в scratchpad. Ширина эмулировалась через `Emulation.setDeviceMetricsOverride` (`mobile: true` ниже 768 px). Аудит проводился на 390×844 и 1440×900, контрольный прогон — на 9 ширинах из README.

- `013-w3/dom013.mjs` — 28 прогонов (7 страниц × 390/1440 × «чистый профиль» / «cookie `cookieConsent=essential`»). Собирает отрендеренный DOM после `.load()`: `document.title`, все `title`/`meta`/`link` в `body`, `lang`, description/canonical/OG/icon, список `h1`–`h6`, landmarks с вложенностью, все `img`, все ссылки и кнопки, доступные имена из `Accessibility.getFullAXTree`, полный обход Tab через `Input.dispatchKeyEvent` (стили в фокусе и без), гамбургер (Enter/Tab/Escape/Space), вкладки about (ArrowRight/Tab/Enter/Space) и пары контраста.
- `013-me/probe013b.mjs`:
  - `hover` — цвета в `:hover`/`:focus`/`:active` через `CSS.forcePseudoState`, анимации отключены, чтобы не ловить промежуточные цвета;
  - `photo` — контраст текста на фото по пикселям: текст перекрашен в `transparent`, взят снимок, по каждому пикселю под строками посчитан контраст, указаны p5 и медиана;
  - `obscure` — Tab с паузой 900 мс (у Bootstrap `scroll-behavior: smooth`), доля элемента в фокусе под баннером;
  - `banner` — появился ли баннер и тайминги `load` и `footer.html`;
  - `axe` — axe-core на 7 страницах × 390/1440, чистый профиль;
  - `shots` — снимки.
- `013-me/q013.mjs` — разовый запрос к отрендеренной странице. Этой командой записаны все шаги «Как воспроизвести» в `SEO-ACCESSIBILITY.md`, и ей же перепроверены ключевые значения: `document.title`, `lang`, `h1`, landmarks, `aria-current`, `img`/`alt`, `target=_blank`, `title`/`meta` в `body`, дубли `id` на 7 страницах при 1440 px.
- Статический разбор 9 HTML через python `html.parser` с номерами строк (`013-w2/static013.py`). HTTP-статусы через `curl`: `robots.txt`, `sitemap.xml`, `favicon.ico`, `js/*.js` → 404; 7 страниц, `header.html`, `footer.html`, 3 PDF и `media/favicon.webp` → 200.
- axe-core 4.10.2 из `https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js`, 553290 байт, SHA-256 `b511cd9dec01c76f4b2ad1723b66b6db37d4c2eb4ed199076e1829d9ee7b75e3`. Повторная загрузка с того же URL дала тот же хеш. Внедрялся через `Runtime.evaluate`, лежит только в `scratchpad/axe/`. Каждое нарушение axe подтверждено ручным замером, соответствие перечислено в конце `SEO-ACCESSIBILITY.md`. axe по видам: `link-name` (4 на каждой из 6 страниц при 1440), `color-contrast` (2 при 1440 на 6 страницах, на spedycja 5 при 1440 и 3 при 390), `landmark-unique`, `region`, `landmark-one-main` (documents), `image-alt` (documents ×3), `landmark-banner/contentinfo-is-top-level` и `landmark-no-duplicate-*` (spedycja, contact). На privacy-policy 0 нарушений.

Находки: SEO 8, A11Y 36. По приоритету: высокий 2 (A11Y-01, A11Y-02), средний 29, низкий 13. Решение пользователя нужно для 10 (SEO-01, SEO-02, SEO-04, SEO-07, A11Y-01, A11Y-03, A11Y-05, A11Y-07, A11Y-19, A11Y-36).

Ключевые числа, которые оркестратор может перепроверить шагами из `SEO-ACCESSIBILITY.md`:

| Что | Значение |
| --- | --- |
| Число `h1` в отрендеренном DOM | index 6, about 5, spedycja 7, livestock 3, documents 7, contact 4, privacy-policy 1 |
| `document.title` | «Luklog», «O Nas», «Spedycja», «Livestock», «Dokumenty», «Kontakt», «Privacy Policy» |
| `documentElement.lang` | `pl` на всех 7 |
| `title` / `meta[charset]` в `body` | по 2 и 2 на 6 страницах с фрагментами, 0 на privacy-policy |
| Доступные имена соцссылок (1440) | 4 × `""` на 6 страницах |
| Имя логотипа-ссылки | «logo» |
| `aria-current` | на всех 6 страницах только «Strona główna -> index.html» |
| Контраст «Masz pytania?» | `#828282`/`#f8f9fa` = 3.65:1 (axe 3.64) |
| Перекрытие фокуса баннером | index 1440: «Skontaktuj się» 100% (Tab №16, чистый профиль) |

Неудачные запросы (одинаковы в аудите и в контрольном прогоне):

| Страница | failedRequests |
| --- | --- |
| `index.html` | `404 /js/scripts.js` |
| `about.html` | — |
| `spedycja.html` | `404 /js/about.js` |
| `livestock.html` | — |
| `documents.html` | — |
| `contact.html` | `404 /js/contact.js`; `net::ERR_BLOCKED_BY_ORB` для `https://smtpjs.com/v3/smtp.js` (в `shot.mjs` повторяется по разу на каждую из 9 ширин; curl получает 403) |
| `privacy-policy.html` | `404 /favicon.ico` |

MDB (`about.html`), CookieConsent и Bootstrap Icons с CDN загрузились во всех прогонах: `typeof mdb === "object"`, `typeof cookieconsent === "object"`.

Контрольный прогон `shot.mjs` после аудита (`013-me/final/`) на 320, 375, 390, 430, 768, 1024, 1280, 1440 и 1920 px. На всех 63 сочетаниях страница × ширина `innerWidth` равен ширине, `docScrollWidth` и `bodyScrollWidth` равны ширине, `hasHorizontalScroll=false`, Raleway 400 загружен, header загружен, offscreen-элементов без обрезки предком нет. Колонки 1–10 (страница, ширина, innerWidth, docScrollWidth, bodyScrollWidth, высота, прокрутка, шрифт, header, offscreen) побайтно совпали с прогоном «до» (`013-w1/summary.tsv`):

| Страница | Высота страницы на 320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 | offscreen (все обрезаны предком) |
| --- | --- | --- |
| `index.html` | 5862 / 5773 / 5750 / 5732 / 4137 / 4059 / 4059 / 3505 / 3505 | 11/6/6/6/1/1/0/0/0 |
| `about.html` | 2290 / 2197 / 2186 / 2172 / 2051 / 1730 / 1709 / 1661 / 1661 | 1/0/0/0/0/0/0/0/0 |
| `spedycja.html` | 2411 / 2348 / 2334 / 2258 / 1803 / 1676 / 1652 / 1655 / 1795 | 1/0/0/0/0/0/0/0/0 |
| `livestock.html` | 1524 / 1524 / 1524 / 1494 / 1428 / 1404 / 1404 / 1404 / 1404 | 1/0/0/0/0/0/0/0/0 |
| `documents.html` | 1623 / 1592 / 1593 / 1569 / 1380 / 1148 / 1151 / 1245 / 1245 | 0/0/0/0/0/0/0/0/0 |
| `contact.html` | 1829 / 1830 / 1831 / 1831 / 1424 / 1404 / 1407 / 1407 / 1407 | 0/0/0/0/0/0/0/0/0 |
| `privacy-policy.html` | 1805 / 1605 / 1557 / 1443 / 1203 / 1165 / 1146 / 1127 / 1127 | 0/0/0/0/0/0/0/0/0 |

SHA-256 ключевых файлов. «До» — перед аудитом (`pre-013-site-sha.txt`), «После» — после записи отчёта:

| Файл | До | После |
| --- | --- | --- |
| `index.html` | `164bc243ec5c4362683261aa0baff4937aa009af0436b3048400a6b15e689299` | не изменился |
| `about.html` | `a7c2efcc57bc70531851054ae7ae49ef14eaa7c6b7edd5ea44b91c638b41d2e7` | не изменился |
| `spedycja.html` | `083c0d5dd3f162a99b03e8f51f48d909f30edb531bbee4dad4aee4c27ecaee49` | не изменился |
| `livestock.html` | `9ad97a7533b5337c39d754e3fad4d2949d73d6f594b58b10ca94d6678d5d254d` | не изменился |
| `documents.html` | `597e1f2e141f5ba1a75770017f95a47e2e5348e2626675c1a4ab4085987b60d4` | не изменился |
| `contact.html` | `c63e4beda1828a4d01a5b3db3d4f9d49fe7d3f3eceb8d2dc0ddab2fd1378eb72` | не изменился |
| `privacy-policy.html` | `0a7820d2d68921bbc02fbec2eddb8fe63eb8e4a46f1d077d1db016b67e4efb0f` | не изменился |
| `header.html` | `1f9c77bb233a55e2095fbf6f0e7e5dce45959610ef5800946ec4b520e3ed4225` | не изменился |
| `footer.html` | `2ac02e1e35fccc4876810af2b3e2a5723628a4f8e865078a610e1968eb25fca3` | не изменился |

`git ls-files -z | xargs -0 shasum -a 256` после аудита (61 строка) побайтно совпадает с `/private/tmp/claude-501/s/081452035978/scratchpad/pre-013-site-sha.txt`. `git diff --stat 6b67cb84a926311f8c2442edcaf72d05ca620977 -- . ':!tasks'` пуст. `git status --short` показывает те же 17 изменённых файлов, что до задания, плюс `?? tasks/`. По сравнению с `pre-013-tasks.txt` в `tasks/` добавились только `SEO-ACCESSIBILITY.md`, этот отчёт и 12 файлов `evidence/013-*.png`. У прежних файлов размер и время изменения те же, у каталога `evidence/` поменялся только размер записи. Git использовался только на чтение (`diff`, `status`, `ls-files`, `cat-file`).

Независимая перепроверка (воркеры 013-v1…013-v3, только чтение):

- 013-v1: хеши 61 файла совпали, `git diff --stat` против снимка пуст (0 байт), `git status --short` — те же 17 `M` и `?? tasks/`. Новые файлы в `tasks/`: `SEO-ACCESSIBILITY.md`, отчёт, 12 PNG. Файлов `NNN-*` в `tasks/` стало 20 вместо 19 — это новый отчёт `013-seo-accessibility-audit-report.md`, прежние файлы не изменились. Повторный контрольный прогон `shot.mjs` по 7 страницам: 63 строки, колонки 1–10 побайтно совпали с `013-w1/summary.tsv`, строк с прокруткой или `docScrollWidth ≠ innerWidth` — 0, `failedRequests` те же, что в таблице выше (на contact 9 записей ORB — по одной на ширину).
- 013-v2: 19 проверок через `q013.mjs` совпали с ожидаемыми: `document.title`, `lang`, число `h1`, `main` и `title` в `body` на 7 страницах; `aria-current` только у «Strona główna»; 4 соцссылки с именем `""` и логотип с именем «logo»; 3 `img` без `alt` на documents; «Masz pytania?» `rgb(130,130,130)` на `rgb(248,249,250)` = 3.646:1; вложенные header/footer на spedycja и contact; фокус на Tab №16 «Skontaktuj się» y=822–870 внутри полосы баннера y=819–900; баннер на documents и contact — `false` в обоих прогонах, на index — `true`; на privacy-policy 0 фокусируемых элементов и `404 /favicon.ico`; `aria-label="Toggle navigation"`; 6 элементов с `id="lv-head-text"`; 3 × `#828282` у `.s1_text`.
- 013-v3: 12 PNG, размеры 390×844 и 1440×900 по имени файла, на все есть ссылки. Содержимое снимков совпадает с описанием. По замечаниям воркера уточнены подписи: на 9 снимках «с cookie» баннера нет (так и задумано, см. «Снимки»), подписи к `013-contact-hero-390.png`, `013-spedycja-hero-390.png`, `013-index-cards-hover-1440.png` и `013-livestock-hero-1440.png` переписаны по тому, что на них видно. Числа замера не менялись.

Chrome. Все экземпляры, которые запускали исполнитель и воркеры (профили `cdp-prof-013*`), закрыты: `pgrep -fl cdp-prof-013` ничего не находит. Работает процесс 33908 (`--remote-debugging-port=9222 --user-data-dir=/private/tmp/luklog-cdp-profile`) — он запущен не в этом задании, его не трогали. Сервер на 8765 оставлен.

## Ограничения

- Полный список того, что не проверялось имеющимися средствами, — в конце `SEO-ACCESSIBILITY.md`: скринридеры VoiceOver/NVDA, HTML-валидатор (vnu не установлен, был только разбор через python `html.parser`), точный контраст текста на фото, реальная индексация и выдача, robots/sitemap/canonical/OG без известного домена, Lighthouse, масштаб 200% и text-spacing, другие браузеры.
- Контраст на фото (A11Y-27…A11Y-32) — приближённый замер по пикселям снимка при deviceScaleFactor 1, только на 390 и 1440 px. На других ширинах кадрирование фона другое, числа будут другими.
- Скрипты на CDP иногда зависают без вывода: при перепроверке один прогон `shot.mjs` (contact) и один `q013.mjs` (index) висели 6–9 минут. У них нет общего таймаута. Воркеры остановили только свои процессы и повторили прогон с тем же результатом. Повторять проверки лучше через `timeout -k 5 90 node …`.
- Баннер cookie на documents и contact не появляется (см. ниже), поэтому перекрытие фокуса баннером (A11Y-02) на этих двух страницах не измерено. Если баннер починят, A11Y-02 нужно перемерить и там.

## Замечены, но не вошли в аудит

- **Cookie-баннер не появляется на documents.html и contact.html.** Это не SEO и не a11y: согласие на cookie вообще не запрашивается. В 8 из 8 прогонов в чистом профиле (`probe013b.mjs banner`, 390 и 1440 px по 2 раза) баннера нет и cookie не ставится. Обработчик `load` из `footer.html` на этих страницах не выполняется вообще: в прогонах `dom013.mjs` с выставленной cookie на index, about, spedycja и livestock в консоли есть «Cookie consent already given. No banner shown.» (по 1 сообщению), а на documents и contact — 0 сообщений. Причина видна по таймингам: `footer.html` приходит после события `load` страницы (documents: load 345–704 мс, footer.html 349–708 мс; contact: load 353–453 мс, footer.html 356–456 мс). Скрипт фрагмента вешает `window.addEventListener("load", …)` (`footer.html:75`) уже после того, как `load` произошёл, и обработчик не вызывается. На index, about, spedycja и livestock `footer.html` приходит раньше `load` (на 93–200 мс), и баннер есть в 16 из 16 прогонов. Значит, на медленной сети или из кеша баннер может пропасть и там. Чинить в `footer.html`, например запускать инициализацию сразу, если `document.readyState === "complete"`. Юридический смысл баннера это не меняет.
- `livestock.html` использует абсолютные пути `/css/livestock.css`, `/media/*.svg`, `/media/favicon.webp`. На сервере из корня репозитория они работают. При публикации в подкаталоге (например, GitHub Pages проекта) сломаются. Это не находка a11y.
- `footer.html:10` подключает `bootstrap-icons` без версии (`https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css`) поверх `bootstrap-icons@1.3.0` на страницах: шрифт иконок загружается дважды. `spedycja.html:63` подключает `mdb.min.js`, хотя вкладок на странице нет.
- `spedycja.html:8` — `meta name="keywords"`: поисковики его не используют, на работу не влияет.
- `about.html:54` — текст вкладки «Wspólpraca» (вероятно, имелось в виду «Współpraca»). Это маркетинговый текст, его не меняли: решение пользователя.
- Юридическая полнота privacy policy (администратор данных, основания обработки по RODO/GDPR, сроки хранения, права субъекта) и копирайт «2017 — 2025» — вопрос к пользователю или юристу (см. отчёт 012).
- Пункты SEO/a11y из «Замечены, но не исправлены» прошлых отчётов подтвердились и вошли в аудит:
  - 011: два `h1` на contact → A11Y-15; «Kontakt» на фото при 320 px → A11Y-30 (замер на 390 px); `js/contact.js` и `smtp.js` → SEO-08.
  - 012: `lang="pl"` у английской страницы → SEO-03; нет навигации и ссылки на главную → A11Y-19; нет favicon → SEO-06; email и телефон не ссылки → A11Y-20.
  - 010: несколько `h1` на documents → A11Y-13, A11Y-14.
  - В отчётах 008 и 009 таких пунктов не было.

## Снимки

Сайт не менялся, поэтому снимков «до/после» нет. Снимки — доказательства находок, видимых глазами. Все сняты в Chrome headless через CDP при deviceScaleFactor 1: 390 px — viewport 390×844, 1440 px — viewport 1440×900. Сохранено только видимое окно, без полностраничных снимков. «Чистый профиль» — без cookie, баннер CookieConsent виден. «С cookie» — в профиль заранее записана cookie `cookieConsent=essential`, поэтому баннера на снимке нет: так сняты все снимки, кроме первых трёх.

![Index, 390 px, чистый профиль: баннер](evidence/013-index-cookie-390.png)

`013-index-cookie-390.png` — первый экран index в чистом профиле. Чёрный баннер «This website uses cookies to improve your experience. Learn more» с кнопками «Deny», «Allow only essentials», «Allow all» занимает нижние 200 px (y=644–844, 23.7% экрана) и закрывает всё, что ниже hero. A11Y-02, A11Y-03.

![Index, 1440 px: фокус под баннером](evidence/013-index-banner-focus-1440.png)

`013-index-banner-focus-1440.png` — index 1440, чистый профиль, после 16 нажатий Tab фокус на «Skontaktuj się» (y=822–870). Кнопки не видно: на её месте полоса баннера (y=819–901). A11Y-02.

![About, 390 px: фокус под баннером](evidence/013-about-footer-focus-390.png)

`013-about-footer-focus-390.png` — about 390, чистый профиль, после 12 нажатий Tab фокус на ссылке «+48 574 317 777» в footer (y=694–713). Видны заголовки footer «LUKLOG™» и «Dane kontaktowe» и начало адреса. Строку «Tel/Fax: +48 574 317 777» и рамку фокуса закрывает баннер (y=644–844). A11Y-02.

![Footer, 1440 px: кольцо фокуса](evidence/013-footer-focus-1440.png)

`013-footer-focus-1440.png` — index 1440 с cookie (баннера нет), фокус с клавиатуры на «+48 574 317 777» в footer. Вокруг ссылки видно кольцо фокуса Chrome (синее с белой окантовкой) на тёмно-синем фоне. Это доказательство к «Проверено, дефектов нет», п. 8.

![Index, 1440 px: фокус на карточке](evidence/013-index-cards-focus-1440.png)

`013-index-cards-focus-1440.png` — index 1440 с cookie (баннера нет), фокус с клавиатуры на заголовке карточки «Spedycja»: тонкая синяя рамка фокуса вокруг строки заголовка (x≈93–698, y≈375–452). Подписи «Czytaj więcej» нет ни на одной из 4 карточек. Белые «Spedycja», «Logistyka» лежат на светлых участках фото. A11Y-24, A11Y-32.

![Index, 1440 px: hover на карточке](evidence/013-index-cards-hover-1440.png)

`013-index-cards-hover-1440.png` — то же состояние (с cookie, фокус на «Spedycja»), плюс принудительный `:hover` на карточке «Spedycja»: заголовок поднялся (центр с y≈413 на y≈365), под ним появилась подпись «Czytaj więcej →» (y≈424). Рамка фокуса поднялась вместе с заголовком (y≈327–403) и вышла за правый край карточки: от x≈93 до x≈720, где её закрывает соседняя карточка «Transport krajowy». При `:hover` ссылка получает `position: absolute` (`css/index.css:163–166`), отсюда другая геометрия рамки. A11Y-24.

![Index, 1440 px: верхняя полоса header](evidence/013-header-top-1440.png)

`013-header-top-1440.png` — первый экран index 1440 с cookie (баннера нет, кнопка «Skontaktuj się» видна целиком, y≈822–870; ср. с `013-index-banner-focus-1440.png`). В верхней полосе серые «Masz pytania?» и «lub» (3.65:1) рядом с тёмно-синими телефоном и email; справа 4 иконки соцсетей без подписей. A11Y-25, A11Y-01.

![Spedycja, 1440 px: серый текст](evidence/013-spedycja-text-1440.png)

`013-spedycja-text-1440.png` — spedycja 1440 с cookie (баннера нет), раздел «Zapewniamy spedycję». Три абзаца («Nasza firma przygotowała…», «W ramach usług organizacji…», «Specjalizujemy się…») заметно светлее тёмных заголовков «Transport towaru», «Ładunki ADR», «Masz pytania?»; значения `#828282` на `#f8f9fa` взяты из computed style, по снимку их не проверить. Внизу тёмно-синяя кнопка «Skontaktuj się» со своей рамкой (`border`, не фокус: Tab на этом снимке не нажимали). A11Y-26.

![Livestock, 1440 px](evidence/013-livestock-hero-1440.png)

`013-livestock-hero-1440.png` — livestock 1440 с cookie (баннера нет). «We transport:» стоит на светлой морде коровы. Подписи «Cattle» и «Sheep» на полупрозрачных карточках лежат на размытых чёрно-белых боках коров, то есть частично на светлом фоне. Слева на синем градиенте «Livestock», «We offer:» и список читаются хорошо. A11Y-31.

![Livestock, 390 px](evidence/013-livestock-hero-390.png)

`013-livestock-hero-390.png` — livestock 390 с cookie (баннера нет). «The best and safest solution for the transport of live animals.» и часть пунктов списка («Conditioning system», «Possibility of following whole route») лежат на светлом небе и корове. A11Y-31.

![Spedycja, 390 px: hero](evidence/013-spedycja-hero-390.png)

`013-spedycja-hero-390.png` — spedycja 390 с cookie (баннера нет). Белый заголовок «Spedycja»: «S» на синем градиенте, «pe» на тёмно-красном контейнере, верхняя половина «ycja» на светлой стене склада, нижняя — на оранжевой кабине грузовика. Градиент закрывает только левую часть. A11Y-28.

![Contact, 390 px: hero](evidence/013-contact-hero-390.png)

`013-contact-hero-390.png` — contact 390 с cookie (баннера нет). Белый заголовок «Kontakt»: «Ko» на синем градиенте и тёмной части трубки, «ntakt» на глянцевом светло-сером корпусе трубки (самый светлый пиксель под текстом `#dfdadc`). Светлые клавиши телефона правее заголовка (x≈200–390) и под текст не попадают. A11Y-30.

Снимки первых экранов всех 7 страниц на 390 и 1440 px (воркер 013-w1, состояние до аудита) лежат только в scratchpad (`013-w1/*-390.png`, `*-1440.png`) и в `tasks/evidence/` не копировались.
