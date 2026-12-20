# Исходное состояние Luklog

Аудит задания 001. Исходные файлы сайта не изменялись.

## Снимки и ограничения среды

Снимки страниц при 390 и 1440 px получить не удалось. В системе установлен Google Chrome 158, но headless-запуск завершается с кодом `134` без снимка. Локальный `python3 -m http.server` не может открыть loopback: `PermissionError: [Errno 1] Operation not permitted`. Доступного browser/screenshot-инструмента в сессии нет; sandbox не эскалировался. Визуальный baseline снимками не подтверждён.

## Структура и запуск

- Статический сайт в корне репозитория: семь страниц `.html`, каталоги `css/`, `media/`, `docs/`.
- В последнем проверенном состоянии `HEAD` — `1e65cc2` (`fix docs`); локальная ветка `refactoring`, remote `origin` указывает на `prowincial/Luklog`.
- В репозитории нет `package.json`, каталога `js/`, `.github/workflows`, `CNAME` или `.nojekyll`. Настройка GitHub Pages в исходниках не зафиксирована.
- `index.html`, `about.html`, `spedycja.html`, `livestock.html`, `documents.html` и `contact.html` загружают `header.html` и `footer.html` через jQuery `.load()`. Оба фрагмента оформлены как полные HTML-документы (`doctype`, `html`, `head`, `body`) и вставляются в контейнеры страницы.
- `privacy-policy.html` использует отдельную разметку и не загружает общий header/footer.
- Навигация в `header.html` содержит «Главная», «О фирме», «Документы», «Контакт»; отдельных пунктов на `spedycja.html` и `livestock.html` нет. Социальные ссылки в header ведут на `#`.
- `index.html` содержит два пункта «Transport krajowy» со ссылкой `#`. Ссылки `about.html#logist` имеют соответствующий `id="logist"`.
- `livestock.html` использует абсолютные пути `/css/...` и `/media/...`; остальные страницы в основном используют относительные пути. Поведение абсолютных путей зависит от корня публикации.

## Страницы и текущие зависимости

| Страница | Язык и содержание | Стили и скрипты |
|---|---|---|
| `index.html` | Польский лендинг: hero, услуги, карточки направлений, этапы работы, блок о компании | `css/index.css`; Bootstrap 5.0.0-beta2, Bootstrap Icons 1.3.0, Google Fonts Raleway, jQuery 3.3.1; запрашивает отсутствующий `js/scripts.js` |
| `about.html` | Польская страница компании, блок логистики и вкладки «Współpraca / Rozwój / Etyka» | `css/about.css`; Bootstrap, Icons, Raleway, jQuery и MDB UI Kit 3.3.0 |
| `spedycja.html` | Польская страница спедиции, грузовые перевозки и ADR | `css/about.css`, `css/spedycja.css`; Bootstrap, Icons, Raleway, jQuery, MDB UI Kit; запрашивает отсутствующий `js/about.js` |
| `livestock.html` | Англоязычная страница перевозки скота, список животных и карта | `css/livestock.css`; Bootstrap, Icons, Raleway и jQuery |
| `documents.html` | Польская страница загрузки REGON, KRS и лицензий | `css/documents.css`; Bootstrap, Icons, Raleway и jQuery |
| `contact.html` | Польские адрес, телефон и email; форма в HTML закомментирована | `css/contact.css`; Bootstrap, Icons, Raleway и jQuery; запрашивает отсутствующий `js/contact.js` и SMTP.js |
| `privacy-policy.html` | Англоязычный текст privacy policy при `lang="pl"` | `css/privacy-policy.css`; в странице нет подключения Raleway, хотя stylesheet задаёт этот шрифт |

Общий header включает `css/header.css`; общий footer — `css/footer.css`, Bootstrap Icons и CookieConsent 3.1.0. Код в `footer.html` создаёт cookie `cookieConsent`; функции включения/отключения несущественных cookie содержат только `console.log` и комментарии. Локальных файлов шрифтов и исходных JavaScript-файлов нет. Страницы `index.html`, `about.html`, `spedycja.html`, `livestock.html`, `documents.html` и `contact.html` подключают Raleway по URL `https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap`. `privacy-policy.html` это подключение не содержит, хотя её CSS задаёт `'Raleway', sans-serif`. В `css/livestock.css` также задан `font-weight: 250`.

## Исходные CSS и особенности раскладки

- Страничные стили: `css/index.css`, `about.css`, `spedycja.css`, `livestock.css`, `documents.css`, `contact.css`, `privacy-policy.css`; общие `header.css`, `footer.css`, а также `footer1.css`.
- Во всех CSS-файлах 731 строк суммарно. Правил `@media` и локальных `@font-face` нет; адаптивные grid-классы страниц зависят от Bootstrap CDN.
- Есть фиксированные размеры, которые участвуют в расположении: главные service-card 300×300 px; home feature-card 636 px шириной; about composition 550×450 px и изображения 535 px шириной; documents container 1450×450 px; spedition sections 1450 px шириной; livestock shape 1500×1200 px, text area 1200×400 px, а также вертикальные отступы по 1000 px; contact cards 300×350 px и текстовая область формы 760 px.
- `privacy-policy.css` задаёт footer `position: fixed` у нижнего края окна.
- `index.html`, `about.html`, `documents.html` и `spedycja.html` используют несколько `<h1>` на странице; `index.html` и `about.html` не содержат `<main>`. Это зафиксированные особенности текущей разметки, не исправления.

## Растровые изображения

Размер файла указан в байтах; размеры изображения — в пикселях. Размеры получены через `sips`.

| Путь | Байты | Пиксели |
|---|---:|---:|
| `media/about.webp` | 914722 | 4608×3072 |
| `media/contact.webp` | 156896 | 5992×908 |
| `media/cows.webp` | 778044 | 2880×2962 |
| `media/doc.webp` | 328956 | 7336×1896 |
| `media/favicon.webp` | 640 | 32×32 |
| `media/klient.webp` | 324112 | 3840×5760 |
| `media/klient1.webp` | 354754 | 5184×3456 |
| `media/livestock.webp` | 99626 | 1440×511 |
| `media/logistyka.webp` | 198982 | 4933×3289 |
| `media/logistyka1.webp` | 72258 | 4185×797 |
| `media/logo.webp` | 230444 | 9837×6713 |
| `media/luklogCar.webp` | 1451562 | 5900×3933 |
| `media/main.webp` | 274294 | 5547×4160 |
| `media/map.webp` | 177994 | 3134×1528 |
| `media/map1.webp` | 191636 | 3134×1570 |
| `media/spedycja.webp` | 763046 | 5953×3969 |
| `media/spedycja1.webp` | 112162 | 3018×598 |
| `media/transport-krajowy.webp` | 409288 | 5184×3456 |
| `media/welcome-bg.webp` | 49128 | 1688×874 |

## Векторные изображения

SVG: `media/carbon_document-download.svg` (858 B, 60×60), `carbon_location.svg` (1915 B, 60×60), `carbon_phone-voice.svg` (1981 B, 60×60), `cow.svg` (2623 B, 24×24), `droga.svg` (867 B, 64×64), `logistyka.svg` (1156 B, 60×60), `mail.svg` (670 B, 64×64), `mdi_cow.svg` (2617 B, 24×24), `mdi_pig.svg` (2758 B, 24×24), `mdi_sheep-1.svg` (1771 B, 24×24), `mdi_sheep.svg` (2011 B, 24×24), `pasek.svg` (542 B, 36×407), `przesylka.svg` (1063 B, 64×64), `quote.svg` (2811 B, 67×67), `spedycja.svg` (2418 B, 60×60), `transport.svg` (2531 B, 60×60), `truck.svg` (996 B, 64×64). Размеры взяты из SVG `width`, `height`, `viewBox`.

Главная использует `main.webp`, `transport-krajowy.webp`, `spedycja.webp`, `logistyka.webp`, `livestock.webp`, `luklogCar.webp` и тематические SVG. `about.html` использует `logistyka1.webp` и `klient1.webp`; `spedycja.html` — `spedycja1.webp`, `logistyka.webp`; `livestock.html` — `cows.webp`, `map1.webp` и SVG иконки животных; `documents.html` — `doc.webp` и SVG скачивания; `contact.html` — `contact.webp` и SVG контакта. `header.html` показывает `logo.webp`. Остальные файлы перечислены выше; их использование визуально не подтверждалось снимками.

## Документы компании

`docs/regon.pdf` — 273212 B; `docs/krs.pdf` — 41357 B; `docs/licencje.pdf` — 6821546 B. Они используются как ссылки загрузки на `documents.html`.

## Проверки аудита

- Прочитаны семь страниц и оба общих HTML-фрагмента, все 10 CSS-файлов, локальный список файлов и GitHub Pages / build-маркеры в корне.
- Локальный разбор ссылок нашёл ссылки на отсутствующие `js/scripts.js`, `js/about.js`, `js/contact.js`. Вызовы находятся в исходных HTML.
- Размеры всех WebP получены `sips`; размеры SVG взяты из корневых атрибутов файлов. PDF-ы проверены по размеру файла.
- Визуальную раскладку и качество изображений через браузер проверить не удалось по причинам в разделе «Снимки и ограничения среды».
