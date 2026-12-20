# Отчёт по заданию 034 — Английская версия: «Контакты»

Статус: принято оркестратором.

Ветка `language-en`. Создана английская страница контактов `en/contact.html`, у польской `contact.html` в `<head>` добавлены три строки hreflang. CSS, картинки, шапка и подвал (польские и английские) не менялись.

## Изменения

### `contact.html` (только `<head>`, LF, 84 → 87 строк, `dc4c732b…` → `9b157dd4…`)

Строки 7–9, сразу после `<title>`, по шаблону из глоссария:

```html
<link rel="alternate" hreflang="pl" href="https://luklog.pl/contact.html">
<link rel="alternate" hreflang="en" href="https://luklog.pl/en/contact.html">
<link rel="alternate" hreflang="x-default" href="https://luklog.pl/contact.html">
```

Больше в файле ничего не менялось: `diff` с резервной копией показывает только эти 3 строки.

### `en/contact.html` (новый, LF, 87 строк, `1b36e808…`)

Копия новой `contact.html` с теми же разметкой, классами и `id`. `diff contact.html en/contact.html` — 12 строк:

- `<html lang="en">`;
- пути: `../media/favicon.webp`, `../css/contact.css`, `../media/carbon_location.svg`, `../media/carbon_phone-voice.svg`;
- текст (см. таблицу ниже): `<title>`, `h1`, `h2`, абзац, два заголовка карточек, два `alt`.

Остальное как в польской странице:
- тот же блок hreflang;
- `.load("header.html")` / `.load("footer.html")`: из `/en/` это `en/header.html` и `en/footer.html`;
- ссылки `tel:+48574317777` (×2), `mailto:info@luklog.pl` и ссылка на карту `https://maps.app.goo.gl/hHfGeAt7Pdbi1keAA` с `target="_blank" rel="noopener noreferrer"`;
- адрес, NIP, «Tel/Fax», «Email».

Закомментированная форма (строки 61–84) скопирована как есть: не переведена и не раскомментирована, польские `placeholder` внутри комментария остались. `meta description` в польской странице нет, поэтому её нет и в английской.

У ссылки на карту в польской странице нет `aria-label`: ссылку подписывает `alt` картинки внутри неё. В английской он переведён по глоссарию («Open the map with directions to the office»), `aria-label` я не добавлял, потому что разметка должна совпадать с польской.

## Перевод (просьба вычитать)

| Польский | Английский | Источник |
| --- | --- | --- |
| `<title>` Kontakt | Contact | глоссарий |
| `h1` Kontakt | Contact | глоссарий |
| `h2` Dane kontaktowe | Contact details | глоссарий |
| Serdecznie zapraszamy do kontaktu. Jesteśmy do Państwa dyspozycji. | You are warmly welcome to contact us. We are at your disposal. | мой перевод |
| Biuro (заголовок карточки) | Office | глоссарий |
| Kontakt (заголовок карточки) | Contact | глоссарий |
| `alt` Otwórz mapę dojazdu do biura | Open the map with directions to the office | глоссарий (подвал) |
| `alt` Zadzwoń pod numer +48 574 317 777 | Call +48 574 317 777 | глоссарий (подвал) |

Новых терминов, которых нет в глоссарии, нет. Своим переводом сделана только одна фраза: приглашение к контакту.

Что вычитать:
- **«You are warmly welcome to contact us. We are at your disposal.»** — перевод близок к оригиналу. «At your disposal» в деловом английском звучит формально, но это нормальный оборот. Если хочется естественнее, есть вариант «Please feel free to contact us. We are here to help.», но он дальше от оригинала, поэтому я его не ставил.
- **Адрес** «ul. Cieleśnica 14/1, 21-504 Cieleśnica, Polska» и «NIP» оставлены по правилу глоссария (так же, как в подвале `en/footer.html`). Вопрос «Polska → Poland» и «NIP (Tax ID)» уже вынесен на решение в отчёте 029: если его решат менять, это нужно сделать и в карточке «Office» этой страницы.

## Проверки

Сервер `http://127.0.0.1:8765/` уже работал, я его не запускал и не останавливал. Мои скрипты лежат в `/private/tmp/claude-501/s/081452035978/scratchpad/034/`: `check.mjs` (геометрия, ссылки, переключатель, cookie-режим, снимки без баннера) и `pxdiff.mjs`; сырые данные — `before.json`, `after-pl.json`, `after-en.json`, `check.json`. Резервная копия исходной `contact.html` — `scratchpad/034/pre/` (+ `sha.txt`). Chrome запускался скриптами со своим профилем и закрывался по PID.

### Метрики `shot.mjs` (чистый профиль, cookie-баннер показан), 9 ширин

| Ширина | `contact.html` до | `contact.html` после | `en/contact.html` |
| --- | --- | --- | --- |
| 320 | 2053 | 2053 | 2053 |
| 375 | 2030 | 2030 | 2030 |
| 390 | 2031 | 2031 | 2031 |
| 430 | 2086 | 2086 | 2086 |
| 768 | 1554 | 1554 | 1554 |
| 1024 | 1486 | 1486 | 1486 |
| 1280 | 1489 | 1489 | 1489 |
| 1440 | 1489 | 1489 | 1489 |
| 1920 | 1489 | 1489 | 1489 |

- `hasHorizontalScroll = false` и `headerLoaded = true` во всех 27 замерах, `failedRequests` пуст у всех трёх прогонов.
- `offscreen` на 320 (`button.cc-allow`) и 430 (`div.cc-compliance`, `button.cc-allow`) одинаковый у PL до/после и EN, везде с `clippedByAncestor: true`. Это кнопки cookie-баннера, их обрезает контейнер баннера; так было и до задания.
- Эти высоты больше, чем в cookie-режиме (например, 2031 против 1831 на 390), потому что открытый баннер добавляет отступ внизу страницы. Сравнение PL/EN ниже сделано без баннера.

### Геометрия в cookie-режиме (`check.mjs`, баннер скрыт), 2 страницы × 9 ширин

У PL и EN совпадают на всех 9 ширинах все замеры:
- высота страницы;
- `scrollWidth`, равный ширине окна;
- высоты секций (hero / контакты / подвал);
- прямоугольники `h1`, `h2`, абзаца и обеих карточек.

| Ширина | Высота страницы | Секции | Карточки `[x,y,w,h]` |
| --- | --- | --- | --- |
| 320 | 1829 | 245 / 1042 / 410 | `[12,646,296,350]`, `[12,1020,296,350]` |
| 375 | 1830 | 245 / 1043 / 410 | `[38,647,300,350]`, `[38,1021,300,350]` |
| 390 | 1831 | 245 / 1043 / 410 | `[45,647,300,350]`, `[45,1021,300,350]` |
| 430 | 1831 | 245 / 1044 / 410 | `[65,648,300,350]`, `[65,1022,300,350]` |
| 768 | 1424 | 245 / 652 / 333 | `[60,691,…]`, `[408,691,…]` |
| 1024 | 1404 | 245 / 657 / 309 | `[188,695,…]`, `[536,695,…]` |
| 1280 | 1407 | 245 / 660 / 309 | `[316,699,…]`, `[664,699,…]` |
| 1440 | 1407 | 245 / 660 / 309 | `[396,699,…]`, `[744,699,…]` |
| 1920 | 1407 | 245 / 660 / 309 | `[636,699,…]`, `[984,699,…]` |

Разница высот 0 % на всех ширинах. Абзац на узких экранах занимает 2 строки и в польском, и в английском (48 px), на 768+ — одну (24 px). Сломанных картинок (`naturalWidth = 0`) нет, `failedRequests` пуст во всех 18 замерах.

**Вуаль под «Kontakt» (задание 027).** На 390 у `.welcome-bg-contact` и в PL, и в EN computed `background-image` = `linear-gradient(90deg, rgb(0,51,102) 0%, rgba(0,51,102,0.4) 40%, rgba(0,51,102,0.4) 100%), url(…)`. Текст `h1` по ширине почти тот же: «Kontakt» 180 px, «Contact» 182 px, x = 12. Значит, заголовок лежит на той же части вуали, и контраст тот же, что принят в 027.

### Пиксельное сравнение

- `contact.html` до и после, снимки экрана `shot.mjs` 390×844 и 1440×900: **0 отличающихся пикселей**. Польская страница внешне не изменилась.
- PL и EN, полностраничные снимки без баннера: на 390 отличаются 13 033 px в области `[12,69]–[374,1528]`, на 1440 — 21 365 px в `[72,35]–[1345,1169]`. Это только текст: верхняя полоса, меню, кнопка языка, заголовки, абзац, подписи карточек, заголовок подвала. Размеры снимков совпадают (390×1831, 1440×1407).

### Ссылки (`check.mjs`, 390)

- В `main` и подвале обеих страниц одни и те же 8 ссылок в одном порядке: карта (`_blank`, `noopener noreferrer`), `tel:+48574317777` ×2 и `mailto:info@luklog.pl` — в карточках и в подвале. Совпадение `href/target/rel` PL и EN: `true`.
- Подписи в EN: «Open the map with directions to the office», «Call +48 574 317 777» (и в карточках, и в подвале).
- Меню EN: Home → `index.html`, About us → `about.html`, Documents → `documents.html`, Contact → `contact.html` с `aria-current="page"` (все в `/en/`). У PL — те же ссылки в корне, `aria-current="page"` у «Kontakt».
- hreflang в DOM обеих страниц: `pl https://luklog.pl/contact.html`, `en https://luklog.pl/en/contact.html`, `x-default https://luklog.pl/contact.html`.

### Переключатель языка

- Адреса в `contact.html`: «Polski» `contact.html` (`aria-current="true"`) → `/contact.html`, «English» `en/contact.html` → `/en/contact.html`.
- Адреса в `en/contact.html`: «Polski» `../contact.html` → `/contact.html`, «English» `contact.html` (`aria-current="true"`) → `/en/contact.html`.
- Настоящие клики мышью (кнопка → пункт), 390 и 1440:
  - `contact.html` → `aria-expanded="true"`, переход на `/en/contact.html`, `lang="en"`, title «Contact»;
  - `en/contact.html` → `/contact.html`, `lang="pl"`, title «Kontakt».

  Все 4 перехода прошли.
- Подпись кнопки: «Język: PL» / «Language: EN».

### Польский текст на `en/contact.html`

В видимом тексте EN польские слова остались только в адресе: «ul. Cieleśnica 14/1», «21-504 Cieleśnica, Polska» (в карточке и подвале). Ещё есть «Luklog sp z o.o.» и «NIP» — они не переводятся по глоссарию. `alt` и `aria-label` все на английском. На польской странице для сравнения найдены «Język:», абзац и тот же адрес.

### Граница задания

Я менял только `contact.html` (`<head>`), создал `en/contact.html`, этот отчёт и `tasks/evidence/034-*` (папка в `.gitignore`). Другие изменённые файлы в `git status` (`about.html`, `spedycja.html`, `livestock.html`, `documents.html`, отчёты 031/032 и т. п.) относятся к параллельным заданиям 030–033 и к 029, я их не трогал.

## Снимки

- Требуемые (`shot.mjs --full`, чистый профиль, внизу экрана cookie-баннер):
  - [evidence/034-pl-390.png](evidence/034-pl-390.png), [evidence/034-en-390.png](evidence/034-en-390.png);
  - [evidence/034-pl-1440.png](evidence/034-pl-1440.png), [evidence/034-en-1440.png](evidence/034-en-1440.png).
- Те же страницы без баннера (cookie `essential`, полностраничные), чтобы видеть карточки целиком:
  - [evidence/034-pl-390-nobanner.png](evidence/034-pl-390-nobanner.png), [evidence/034-en-390-nobanner.png](evidence/034-en-390-nobanner.png);
  - [evidence/034-pl-1440-nobanner.png](evidence/034-pl-1440-nobanner.png), [evidence/034-en-1440-nobanner.png](evidence/034-en-1440-nobanner.png).

## Ограничения

- Внутри закомментированной формы остались польские `placeholder` и «Wyślij wiadomość» — так и требует задание. Если форму когда-нибудь раскомментируют, её нужно будет перевести отдельно.
- На снимках `shot.mjs` cookie-баннер закрывает середину карточек: так снимает этот инструмент (чистый профиль). Поэтому рядом лежат снимки без баннера.
- `alt` в карточках совпадают с `aria-label` ссылок в подвале, поэтому экранный диктор на странице дважды прочитает «Open the map…» и «Call…». Так же устроена и польская страница.
