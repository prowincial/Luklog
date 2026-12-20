# Отчёт по заданию 029 — Английская версия: каркас, переключатель языка, главная

Статус: принято оркестратором.

Ветка `language-en`. Сделаны: переключатель языка в шапке (польской и английской), английские фрагменты `en/header.html` и `en/footer.html`, английская главная `en/index.html`, hreflang у пары главных и глоссарий `tasks/EN-GLOSSARY.md`. Картинки, CSS и `docs/` в `en/` не копировались: английские страницы берут общие файлы через `../`.

## Видимые изменения

На польских страницах (index, about, spedycja, livestock, documents, contact):

1. **Появилась кнопка языка «PL ▾»** (стрелка нарисована CSS-треугольником). Шрифт Raleway 14px, вес 600, цвет `#003366`, при наведении `#0056b3`, без рамки и фона.
   - До 991 px она стоит в строке логотипа, слева от гамбургера: при 390 px — `[273, 55, 47×40]`, гамбургер на прежнем месте `[324, 56, 54×38]`. При 320 px между логотипом (правый край 144, плюс отступ `.navbar-brand` 16) и кнопкой 59 px, между кнопкой и гамбургером 4 px.
   - От 992 px кнопка стоит последней в строке меню, после «KONTAKT», выровнена по правому краю контейнера: при 1440 — `[1321, 116, 47×40]`.
2. **Пункты меню на ширине от 992 px сдвинулись влево на 55 px**, чтобы освободить место для кнопки: при 1440 «STRONA GŁÓWNA» x 966 → 911, «KONTAKT» 1287 → 1232. Вертикаль та же (y 118), высота шапки та же. До 991 px меню свёрнуто в гамбургер, и там ничего не сдвинулось.
3. **По нажатию открывается список** из двух пунктов: «Polski» и «English» (у текущего языка вес 700). Белая карточка 128 px шириной, рамка `rgba(0,0,0,.15)`, скругление 4px, тень; выравнивание по правому краю кнопки, под ней. При 390 px — `[192..320] × [99..183]`, при 1440 — `[1240..1368] × [160..244]`. Наведение и фокус на пункте — фон `#e9ecef`, текст `#0056b3`. Стрелка на кнопке переворачивается.

Больше на польских страницах ничего не изменилось. Попиксельное сравнение снимков «до» и «после» (закрытый список) на 6 страницах: при 390 px отличаются 128 пикселей, все внутри `[282,69]–[311,79]` (текст «PL» и стрелка); при 1440 px — 3629–3710 пикселей, все внутри `[919,128]–[1359,141]` (строка меню и кнопка). Высота страниц на всех 9 ширинах совпадает с исходной.

На новой английской главной `en/index.html` — та же раскладка с английским текстом, кнопка «EN ▾», в меню «HOME / ABOUT US / DOCUMENTS / CONTACT», в подвале «Contact details».

## Изменения

### `header.html` (CRLF сохранён, 81 → 137 строк, `c7637746…` → `6733422f…`)

- **Разметка (строки 41–49)** — после `#navbarNavAltMarkup`, последним элементом `.container-xl` основной `nav`:

  ```html
  <div class="lang-switch">
      <button class="lang-switch__button" type="button" aria-expanded="false" aria-controls="langSwitchMenu">
          <span class="visually-hidden">Język: </span>PL
      </button>
      <ul class="lang-switch__menu" id="langSwitchMenu" hidden>
          <li><a href="index.html" data-lang-base="" hreflang="pl" lang="pl" aria-current="true">Polski</a></li>
          <li><a href="en/index.html" data-lang-base="en/" hreflang="en" lang="en">English</a></li>
      </ul>
  </div>
  ```

  Почему здесь: верхняя полоса «Masz pytania?» скрыта до 768 px, а пункты меню прячутся в гамбургер до 992 px. Переключатель должен быть виден всегда, поэтому он стоит в строке логотипа, вне свёрнутого блока. В DOM он после меню, поэтому на десктопе порядок Tab совпадает с видимым: логотип → пункты меню → язык. На узких экранах CSS `order` ставит его перед гамбургером, а Tab идёт так: логотип → гамбургер → (пункты, если меню открыто) → язык.

  Шаблон — disclosure (кнопка + список ссылок), а не ARIA `menu`: так работает обычная навигация Tab-ом и не нужны стрелки. `href` в разметке — запасной вариант без JS (главная каждого языка).

- **Скрипт (строки 89–135)** — третий отдельный IIFE после скрипта гамбургера; первые два IIFE не тронуты:
  - адрес: `currentPage = location.pathname.split("/").pop() || "index.html"`, `href = data-lang-base + currentPage`. В польской шапке `en/` + страница, в английской `../` + страница. Адрес относительный, поэтому работает и на `luklog.pl`, и на локальном сервере. `/` и `/en/` дают `index.html`;
  - `setOpen()` меняет `aria-expanded` и атрибут `hidden` у списка;
  - закрытие: повторное нажатие на кнопку, клик вне переключателя, клик по пункту, уход фокуса Tab-ом за пределы переключателя (`focusout`), `Esc` (фокус возвращается на кнопку), `pageshow` (чтобы при возврате «Назад» список не остался открытым);
  - `Esc` обрабатывается в фазе capture с `stopImmediatePropagation()`, только когда список открыт. Если открыты и гамбургер, и список, первый `Esc` закрывает только список (фокус на кнопке языка), второй — гамбургер (фокус на гамбургере, как раньше).
- Скрипт `aria-current` для меню (задание 021) не менялся: он сравнивает последний сегмент пути, поэтому работает и в `/en/` (на `en/index.html` и `/en/` отмечен «Home»).

### `css/header.css` (LF, 62 → 176 строк, `82f78b1a…` → `a76fd233…`)

- Строка 63: у последней `}` появился перевод строки (раньше файл кончался без него).
- Строки 65–176 — новый блок `/* Language switcher */`: `.lang-switch` (`position: relative`); до 991.98 px — `order: 1; margin-left: auto; margin-right: 4px` и `order: 2` / `order: 3` для `.navbar-expand-lg .navbar-toggler` / `.navbar-collapse` (они видны только в основном `nav`, первый `div.navbar` — `expand-md`, у него гамбургера нет); от 992 px — `margin-left: 8px`. Кнопка `min-width: 44px; min-height: 40px; padding: 8px`, фокус `outline: 2px solid #003366; outline-offset: 2px` (как у гамбургера). Список — `position: absolute; top: 100%; right: 0; z-index: 1030`. При `prefers-reduced-motion: reduce` поворот стрелки без анимации. Существующие правила не менялись.

### `index.html` (только `<head>`, CRLF, `546e14a0…` → `6197d529…`)

Строки 8–10, после `<title>`:

```html
<link rel="alternate" hreflang="pl" href="https://luklog.pl/">
<link rel="alternate" hreflang="en" href="https://luklog.pl/en/">
<link rel="alternate" hreflang="x-default" href="https://luklog.pl/">
```

Для главной взяты адреса каталогов (`/` и `/en/`): так их обычно индексируют. Для остальных страниц в глоссарии записан шаблон `https://luklog.pl/about.html` ↔ `https://luklog.pl/en/about.html`.

### Новые файлы

- **`en/header.html`** (CRLF, 137 строк) — копия новой `header.html`. Отличаются 11 строк: `../css/header.css`, `../media/logo.webp`, «Questions?», «or», «Home», «About us», «Documents», «Contact», `Language: </span>EN`, у ссылок `data-lang-base="../"` (Polski, `href="../index.html"`) и `data-lang-base=""` (English, `aria-current="true"`). Ссылки меню и логотипа — `index.html`, `about.html` и т. д., из `/en/` они ведут на `en/*.html`. Скрипт такой же, как в `header.html`.
- **`en/footer.html`** (LF, 179 строк, как `footer.html`) — копия `footer.html`, отличаются 5 строк: `../css/footer.css`, «Contact details», `aria-label="Open the map with directions to the office"`, `aria-label="Call +48 574 317 777"`, `"href": "../privacy-policy.html"` в настройках cookie-баннера. Адрес, NIP, телефон, e-mail, «Tel/Fax», «Email», «© 2017 — 2027» и вся логика баннера (`startCookieConsent` с повтором, `watchCookieBanner`, cookie `path=/`) — без изменений. Cookie общая для `/` и `/en/`, поэтому выбор на одной версии действует и на другой.
- **`en/index.html`** (CRLF, 157 строк, как `index.html`) — та же разметка и классы. Отличия: `<html lang="en">`; `../media/favicon.webp`, `../css/index.css`, 9 картинок `../media/*.svg`; 27 строк текста (список — в «Переводе»). `.load("header.html")` / `.load("footer.html")` без изменений: из `/en/` это `en/header.html` и `en/footer.html`. Ссылки `contact.html`, `spedycja.html`, `livestock.html`, `about.html#logist` ведут на `en/…` — эти страницы появятся в 030–034, пока там 404.
- **`tasks/EN-GLOSSARY.md`** — правила перевода (британский английский, что не переводится, регистр заголовков, имена файлов), таблицы: навигация/шапка/подвал (13 строк), услуги и разделы (18), кнопки и повторяющиеся фразы (8), отдельные термины (18), технические соглашения для `/en/*.html` с шаблоном hreflang.

## Перевод (просьба вычитать)

`en/index.html`:

| Польский | Английский |
| --- | --- |
| `<title>` Luklog | Luklog — без изменений, в польском только название компании |
| Eksperci w `<br>` branży logistyki | Experts in the `<br>` logistics industry |
| Jesteśmy na rynku od 2017 roku | We have been on the market since 2017 |
| Skontaktuj się | Contact us |
| Czym się zajmujemy | What we do |
| Proponujemy profesjonalne rozwiązania w branży logistyki | We offer professional solutions in the logistics industry |
| Przewozimy ładunki na terenie Unii Europejskiej i innych państw na całym świecie. | We carry cargo within the European Union and to other countries around the world. |
| Spedycja (карточка и плитка) | Freight forwarding |
| Nasza specjalizacja szybki przewóz przesyłek z gwarancją dostarczenia. | Our speciality is the fast transport of shipments with guaranteed delivery. |
| Logistyka (карточка и плитка) | Logistics |
| Kontrola logistyki oraz całego łańcuchu dostaw do Państwa przedsiębiorstwa. | Control of logistics and of the entire supply chain to your company. |
| Livestock logistyka do tego celu służy automatyczna waga. | Livestock logistics: an automatic scale is used for this purpose. |
| Transport krajowy | Domestic transport |
| Czytaj więcej (×5) | Read more |
| Jak pracujemy? | How do we work? |
| Specjalizujemy się w organizacji transportu kontenerów każdego typu. Pracujemy dla firm w całej Europie. | We specialise in organising the transport of containers of every type. We work for companies all over Europe. |
| Otrzymujemy informację o zamówieniu | We receive the order details |
| Dobieramy transport i drogę | We select the transport and the route |
| Podpisujemy umowę i wysyłamy transport | We sign the contract and dispatch the transport |
| Zamówienie dostarczone! | Order delivered! |
| Luklog to logistyka | Luklog is logistics |
| Podejmujemy się realizacji transportu zarówno niewielkich, jak i wielkogabarytowych towarów, gwarantując terminowe doręczenie oraz atrakcyjne ceny. | We undertake the transport of both small and oversized goods, guaranteeing on-time delivery and attractive prices. |

Шапка и подвал: Masz pytania? → Questions?; lub → or; Strona główna / O Firmie / Dokumenty / Kontakt → Home / About us / Documents / Contact; Dane kontaktowe → Contact details; подписи `aria-label` — см. выше.

Что стоит решить пользователю:

- **`<title>` главной** оставлен «Luklog», как в польской. Если нужен описательный, можно взять «Luklog — Experts in the logistics industry», но тогда стоит поменять и польский.
- **«Livestock logistyka do tego celu służy automatyczna waga.»** — в оригинале фраза оборвана, перевод передаёт её буквально. Улучшать смысл я не стал, потому что это был бы новый текст.
- **«Kontrola logistyki … do Państwa przedsiębiorstwa»** → «Control of logistics and of the entire supply chain to your company» — тоже дословно; естественнее было бы «…of your company's entire supply chain», но смысл немного меняется.
- **«Spedycja» → «Freight forwarding»** — длиннее польского, в карточке и на плитке помещается (см. снимки), но если хочется короче — «Forwarding».
- **Адрес в подвале** оставлен «21-504 Cieleśnica, Polska» и «NIP: …» по правилу «адрес и NIP без изменений». Для англоязычного читателя можно заменить «Polska» на «Poland» и «NIP» на «NIP (Tax ID)».
- **«Luklog sp z o.o.»** оставлено как в оригинале (без точки после «sp»).
- Подпись кнопки для экранных дикторов: «Język: PL» / «Language: EN» (видимый текст — только код языка).

## Проверки

Локальный сервер `http://127.0.0.1:8765/` уже работал (curl 200), я его не запускал и не останавливал. Скрипты — в `/private/tmp/claude-501/s/081452035978/scratchpad/029/`: `cdp.mjs` (обёртка CDP, headless Chrome, свой профиль, по завершении Chrome убивается по PID, профиль удаляется), `geo.mjs`, `interact.mjs`, `burger.mjs`, `cookie.mjs`, `axe.mjs`, `full.mjs`, `sbs.mjs`, `pxdiff.mjs`. Режим «cookie» = cookie `cookieConsent=essential` (без баннера), «чистый» = без cookie. Резервные копии исходных файлов — `scratchpad/029/pre/` (+ `sha.txt`).

### Геометрия шапки, 6 польских страниц + `en/index.html` × 9 ширин (`geo.mjs`, cookie)

«До» — `before/geo.json` (снято до первой правки), «после» — `after/geo.json`; 63 замера после, 54 до.

| Ширина | `#header`, высота | `nav`, высота | логотип `[x,y,w,h]` | гамбургер | кнопка языка (PL / EN) | scrollWidth |
| --- | --- | --- | --- | --- | --- | --- |
| 320 | 133.08 = до | 116.08 = до | `[12,30,132,90.08]` = до | `[254,56.03,54,38]` = до | `[203.09,55.03,46.91,40]` / `[200.81,…,49.19,40]` | 320 |
| 375 | 133.08 | 116.08 | = до | `[309,…]` = до | x 258.09 / 255.81 | 375 |
| 390 | 133.08 | 116.08 | = до | `[324,…]` = до | x 273.09 / 270.81 | 390 |
| 430 | 133.08 | 116.08 | = до | `[364,…]` = до | x 313.09 / 310.81 | 430 |
| 768 | 194.08 | 116.08 | `[12,91,…]` = до | `[702,117.03,54,38]` = до | x 651.09 / 648.81, y 116.03 | 768 |
| 1024 | 194.08 | 116.08 | = до | скрыт | x 965.09 / 962.81 | 1024 |
| 1280 | 194.08 | 116.08 | `[82,91,…]` = до | скрыт | x 1151.09 / 1148.81 | 1280 |
| 1440 | 194.08 | 116.08 | `[72,91,…]` = до | скрыт | x 1321.09 / 1318.81 | 1440 |
| 1920 | 194.08 | 116.08 | `[312,91,…]` = до | скрыт | x 1561.09 / 1558.81 | 1920 |

- Скрипт сравнения «до/после» по `#header`, `header nav`, логотипу, гамбургеру, высоте страницы и `scrollWidth`: **0 расхождений** на 6 страницах × 9 ширин. Горизонтальной прокрутки нет ни в одном из 63 замеров; `failedRequests` пуст во всех 63.
- Пункты меню: до 768 px включительно смещение 0; на 1024/1280/1440/1920 — −55 px по x (в отдельных пунктах −54 из-за округления), по y 0.
- `en/index.html` и `/en/` дают одинаковые замеры; шапка `en/index.html` совпадает с польской на всех 9 ширинах.

### Переключатель: мышь и клавиатура (`interact.mjs`, 7 страниц × 320/390/1440, cookie)

Во всех 21 прогоне:

- исходно `aria-expanded="false"`, список `hidden`, `display: none`;
- клик по кнопке → `true`, список виден: 320 `[122..250]×[99..183]`, 390 `[192..320]×[99..183]`, 1440 `[1240..1368]×[160..244]`; горизонтальной прокрутки нет; фокус на кнопке;
- второй клик → закрыт; клик вне (точка `5,600` / `5,700`) → закрыт;
- фокус на кнопке, `Enter` → открыт; `Tab` → «Polski», `Tab` → «English»; `Esc` → закрыт, фокус на кнопке; `Space` → открыт; три `Tab` → фокус ушёл на следующую ссылку страницы, список закрылся;
- выбор другого языка мышью: страница переходит по адресу (таблица ниже), список перед уходом закрывается.

| Страница | «Polski» | «English» | Переход по клику |
| --- | --- | --- | --- |
| `index.html` | `/index.html` (current) | `/en/index.html` | `/en/index.html`, `lang=en`, 200 |
| `about.html` | `/about.html` (current) | `/en/about.html` | `/en/about.html` — 404 до задания 030 |
| `spedycja.html` | `/spedycja.html` | `/en/spedycja.html` | 404 до 031 |
| `livestock.html` | `/livestock.html` | `/en/livestock.html` | 404 до 032 |
| `documents.html` | `/documents.html` | `/en/documents.html` | 404 до 033 |
| `contact.html` | `/contact.html` | `/en/contact.html` | 404 до 034 |
| `en/index.html`, `/en/` | `/index.html` | `/en/index.html` (current) | `/index.html`, `lang=pl`, 200 |

У всех ссылок `hreflang` и `lang` = `pl` / `en`; `aria-current="true"` только у текущего языка.

### Гамбургер вместе с переключателем (`burger.mjs`, 7 страниц × 320/390/768, cookie)

Во всех 21 прогоне: гамбургер открывается (`aria-expanded="true"`, `.show`, меню 390 `[12..378]×[125..273]`); затем открывается список языка (`true` / `true`); первый `Esc` → язык закрыт, гамбургер открыт, фокус на кнопке языка; второй `Esc` → гамбургер закрыт, фокус на гамбургере (поведение из задания 021 сохранено); повторное открытие гамбургера и клик по 2-му пункту → `about.html` (из `/en/` → `/en/about.html`). Когда открыты оба, список языка перекрывает правую часть раскрытого меню; пункты меню выровнены влево и не закрыты (снимок `029-after-burger-and-lang-en_index-390.png`).

Первый прогон (`interact.mjs`) дал на 4 из 21 замеров «гамбургер не открылся». Это была ошибка теста: после Tab-ов страница была прокручена вниз, а `scrollTo(0,0)` с `scroll-behavior: smooth` не успевал, и клик уходил мимо. В отдельном прогоне со свежей загрузкой (`burger.mjs`) 21 из 21 в порядке.

### Подвал и cookie-баннер на `en/index.html` (`cookie.mjs`, чистый профиль, 390/1440)

- Баннер показан, текст «This website uses cookies to improve your experience. Learn more», кнопки Deny / Allow only essentials / Allow all; класс `luklog-cc-open` ставится.
- «Learn more»: `href="../privacy-policy.html"` → `http://127.0.0.1:8765/privacy-policy.html`, статус 200. На `index.html` для сравнения: `privacy-policy.html` → тот же адрес, 200.
- «Allow only essentials» → cookie `cookieConsent=essential`, `luklog-cc-open` снят.
- Подвал: заголовки «Luklog™», «Contact details»; `aria-label` — английские; «© 2017 — 2027».
- CSS страницы: `/css/index.css`, `/css/header.css`, `/css/footer.css`; Raleway 600 загружен; картинок с `naturalWidth = 0` нет; `failedRequests` пуст.

### axe-core и AX-дерево (`axe.mjs`, index / en/index / contact × 390/1440, cookie, список закрыт и открыт)

- 390: нарушений 0 (закрыт и открыт). 1440: только `link-name ×4` — это соцссылки с `href="#"` (A11Y-01, известно с 013), на переключатель нарушений нет.
- AX: `button "Język: PL" expanded=true` (на `en/` — `"Language: EN"`), `link "Polski"`, `link "English"`.

### `en/index.html` против `index.html` (`full.mjs`, полностраничные снимки, cookie)

Высоты секций `main > div` + подвал:

| Ширина | `index.html` | `en/index.html` |
| --- | --- | --- |
| 390 | 429, 1628, 1244, 1238, 578, 410 (5660) | 429, 1628, 1244, 1238, **551**, 410 (5633) |
| 1440 | 748, 629, 670, 544, 411, 309 (3505) | те же (3505) |

На 390 секция «Luklog is logistics» на 27 px ниже: английский абзац на строку короче. h1 в обоих случаях занимает 2 строки (366×90 при 390, 1296×169 при 1440). По 9 ширинам высота страницы EN/PL: 320 — 5695/5733, 375 — 5621/5675, 390 — 5633/5660, 430 — 5664/5664, 768 — 4083/4137, 1024 — 4059/4059, 1280 — 4032/4059, 1440 и 1920 — 3505/3505. Разница — только перенос строк текста; раскладка, картинки, порядок блоков совпадают (снимки рядом).

### Граница задания

`git status`: изменены `css/header.css`, `header.html`, `index.html`; новые `en/` (3 файла), `tasks/EN-GLOSSARY.md`, этот отчёт и `tasks/evidence/029-*` (в `.gitignore`). `tasks/README.md` и `tasks/029…035-*.md` были изменены/новыми до начала работы, я их не трогал. `footer.html`, остальные страницы и CSS не менялись.

## Ограничения

- **Меню на десктопе сдвинулось на 55 px влево** — это цена того, что кнопка стоит в той же строке. Вариант без сдвига — кнопка в верхней полосе рядом с соцсетями от 768 px и отдельная кнопка у гамбургера на узких экранах. Тогда в шапке было бы две кнопки и две логики, поэтому я его не делал.
- До заданий 030–034 «English» на about, spedycja, livestock, documents, contact ведёт на 404 (так и задумано в задании). Ссылки `en/index.html` на `contact.html`, `spedycja.html`, `livestock.html`, `about.html#logist` — тоже 404 до этих заданий.
- Переключатель не переносит якорь (`about.html#logist` → `en/about.html`, без `#logist`) и строку запроса.
- `privacy-policy.html` (своя шапка, уже на английском) переключателя не получила: она вне задания.
- Если сайт будут отдавать без `.html` (`/about`), адрес будет `en/about` — на GitHub Pages это работает; `aria-current` в меню в этом случае не сработает, но это было так и до задания.
- hreflang есть только у пары главных страниц; остальные пары добавляются в 030–034 (шаблон — в глоссарии).
- Проверка только в headless Chrome; Safari/Firefox не проверялись.

## Снимки

До / после, 390 и 1440 px (список закрыт):

![До, главная 390](evidence/029-before-index-390.png)
![После, главная 390](evidence/029-after-index-390.png)
![До, главная 1440](evidence/029-before-index-1440.png)
![После, главная 1440](evidence/029-after-index-1440.png)

Остальные польские страницы — те же пары: `evidence/029-before-<page>-<w>.png` и `evidence/029-after-<page>-<w>.png` для about, spedycja, livestock, documents, contact.

Открытый список:

![PL, открыт, 390](evidence/029-after-open-index-390.png)
![PL, открыт, 1440](evidence/029-after-open-index-1440.png)
![EN, открыт, 390](evidence/029-after-open-en_index-390.png)
![EN, открыт, 1440](evidence/029-after-open-en_index-1440.png)
![PL about, открыт, 320](evidence/029-after-open-about-320.png)

Примечание оркестратора: первые снимки с открытым списком были сделаны с прокруткой и не показывали шапку. Они пересняты с кадрированием верхних 320 px; прокрутка страницы при этом 0.

Гамбургер и список открыты одновременно: `evidence/029-after-burger-and-lang-<page>-<320|390|768>.png` (7 страниц), например:

![EN, гамбургер и язык, 390](evidence/029-after-burger-and-lang-en_index-390.png)

Главная PL и EN рядом (полная страница; 1440 — в масштабе 50 %):

![PL и EN, 390](evidence/029-after-home-pl-en-390.png)
![PL и EN, 1440](evidence/029-after-home-pl-en-1440.png)

Полные страницы по отдельности: `evidence/029-after-index-<390|1440>-full.png`, `evidence/029-after-en_index-<390|1440>-full.png`. Английская главная с cookie-баннером: `evidence/029-after-cookie-en_index-390.png`. Английская главная, закрытый список: `evidence/029-after-en_index-390.png`, `evidence/029-after-en_index-1440.png`.
