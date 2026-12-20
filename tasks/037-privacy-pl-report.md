# Отчёт по заданию 037 — Политика конфиденциальности: польская версия

Статус: принято оркестратором.

Ветка `language-en`. Политика теперь есть на двух языках, как остальные страницы сайта: польская `privacy-policy.html` лежит в корне, английская `en/privacy-policy.html` — в папке `/en/`. Обе страницы ссылаются друг на друга: в правом верхнем углу синей шапки есть ссылка с флагом. «Learn more» в cookie-баннере ведёт на политику на языке страницы.

> **Внимание: польский текст юридический.** Это перевод английского оригинала, сделанный близко к тексту. Перед публикацией его должен проверить юрист или носитель польского языка. В английском оригинале нет обязательных для RODO сведений: кто администратор данных, правовые основания обработки, сроки хранения, права субъекта данных (доступ, исправление, удаление, sprzeciw, жалоба в PUODO). По заданию в перевод ничего не добавлялось, поэтому этих сведений нет и в польской версии. Это вопрос к юристу, а не к переводу.

## Видимые изменения

- **Английская страница** (`/en/privacy-policy.html`) выглядит как раньше. Единственное отличие — ссылка «🇵🇱 Wersja polska» в правом верхнем углу шапки. Попиксельное сравнение «до» и «после»: 1176 отличающихся пикселей, все в рамке ссылки (`[249,13]–[371,30]` при 390 px, `[1299,13]–[1421,30]` при 1440 px). Высота страницы на всех 9 ширинах совпадает с исходной.
- **Польская страница** (`/privacy-policy.html`) — та же вёрстка с польским текстом и ссылкой «🇬🇧 English version» в том же углу. Польский текст длиннее, поэтому страница выше: при 390 px 1881 вместо 1557 px. При 320 px заголовок «Polityka prywatności» переносится на две строки, и шапка вырастает до 157 px. На остальных ширинах шапка 120 px.

## Изменения

### `en/privacy-policy.html` (новый файл, копия прежнего `privacy-policy.html`, LF, без перевода строки в конце, 73 строки)

- Пути: `media/favicon.webp` → `../media/favicon.webp`, `css/privacy-policy.css` → `../css/privacy-policy.css`.
- После `<title>` вставлены три строки `hreflang`, как в шаблоне глоссария:
  ```html
  <link rel="alternate" hreflang="pl" href="https://luklog.pl/privacy-policy.html">
  <link rel="alternate" hreflang="en" href="https://luklog.pl/en/privacy-policy.html">
  <link rel="alternate" hreflang="x-default" href="https://luklog.pl/privacy-policy.html">
  ```
- В `<header>`, после `<h1>`:
  ```html
  <a class="lang-link" href="../privacy-policy.html" hreflang="pl" lang="pl"><img class="lang-link__flag" src="../media/flag-pl.svg" alt="" width="24" height="16">Wersja polska</a>
  ```
- Английский текст, `lang="en"` и `<title>Privacy Policy</title>` не менялись. `diff` с исходным файлом показывает только эти три правки: пути, `hreflang` и ссылку.

### `privacy-policy.html` (польская версия, LF, без перевода строки в конце, 69 → 73 строки, `80b768ef…` → `bb6d56e9…`)

- `lang="pl"`, `<title>Polityka prywatności</title>`, те же три строки `hreflang`.
- В `<header>` после `<h1>`: `<a class="lang-link" href="en/privacy-policy.html" hreflang="en" lang="en">` с флагом `media/flag-gb.svg` (`alt=""`) и текстом «English version».
- Текст переведён на польский. Разделы те же и в том же порядке: 7 `section`, 7 `h2`, 10 `li`, 9 `p`. Пункты, права и сроки не добавлялись и не убирались. Контакты не менялись: `mailto:info@luklog.pl` и `tel:+48574317777`, видимый номер `+48 574 317 777`. Подвал: «© 2017 — 2027 Luklog. Wszelkie prawa zastrzeżone.» Обращение «you» передано как «Państwo» (по глоссарию, в обратную сторону). «our service» в значении «сайт» переведено как «serwis», «the services we provide» — как «świadczone przez nas usługi».

### `css/privacy-policy.css` (LF, 52 → 90 строк, `be722915…` → `36aa2e4d…`)

После правила `header h1` добавлен блок `/* Link to the other language version */`. Существующие правила не менялись.
- `header { position: relative; }` — шапка становится точкой отсчёта для ссылки. На вид шапки это не влияет.
- `.lang-link`: `position: absolute; top: 8px; right: 12px`, `inline-flex`, отступ 6px между флагом и текстом, `min-height: 24px`, `padding: 2px 6px`. Цвет белый, 14px, вес 500. Подчёркивание есть всегда и пропадает при наведении. При фокусе — белая рамка 2px с отступом 2px.
- `.lang-link__flag`: 24×16, `object-fit: cover`, скругление 2px, светлая обводка `rgba(255,255,255,.4)`. Так же оформлены флаги в переключателе в шапке сайта.

Ссылка позиционирована абсолютно, поэтому не сдвигает заголовок и текст: блок ссылки занимает y 8–36, а `h1` начинается с y 41.

### `en/footer.html` (строка 84)

`"href": "../privacy-policy.html"` → `"href": "privacy-policy.html"`. Это настройка cookie-баннера. Ссылка в нём считается от адреса страницы, поэтому со страниц `/en/` она ведёт на `/en/privacy-policy.html`. `footer.html` не менялся: там уже было `privacy-policy.html`, и с польских страниц ссылка ведёт на `/privacy-policy.html`.

Других файлов не трогал. Резервные копии исходных `privacy-policy.html`, `en/footer.html` и `css/privacy-policy.css` лежат в `scratchpad/037/pre/`.

## Разделы PL / EN

| № | Английский (оригинал) | Польский |
| --- | --- | --- |
| h1 | Privacy Policy | Polityka prywatności |
| 1 | Introduction | Wprowadzenie |
| 2 | Information We Collect | Jakie informacje zbieramy |
| 3 | How We Use Information | Jak wykorzystujemy informacje |
| 4 | Cookies | Pliki cookie |
| 5 | Security of Data | Bezpieczeństwo danych |
| 6 | Changes to This Privacy Policy | Zmiany w niniejszej Polityce prywatności |
| 7 | Contact Us | Kontakt |

Переводы, которые стоит проверить в первую очередь:

| Английский | Польский |
| --- | --- |
| Personal identification information (Name, …) | Dane osobowe umożliwiające identyfikację (imię i nazwisko, …) |
| Log data | Dane zapisywane w logach |
| Cookies and usage data | Pliki cookie i dane dotyczące korzystania z serwisu |
| To detect, prevent and address technical issues | W celu wykrywania problemów technicznych, zapobiegania im i ich usuwania |
| track the activity on our service | monitorować aktywność w naszym serwisie (вместо «śledzić» — чтобы не повторять «technologii śledzących») |
| commercially acceptable means | komercyjnie akceptowalnych środków |
| By email / By phone | Pocztą elektroniczną / Telefonicznie |
| All rights reserved. | Wszelkie prawa zastrzeżone. |

## Проверки

- **Горизонтальная прокрутка** (`shot.mjs`, ширины 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920): на обеих страницах её нет ни на одной ширине, `offscreenCount` везде 0. Неудачных запросов 0 на обеих.
  - EN, высота страницы до → после: 1805/1605/1557/1443/1203/1165/1146/1127/1127 → те же значения.
  - PL, высота: 2175/1919/1881/1719/1260/1203/1184/1165/1146.
- **Ссылка между версиями** (`q013.mjs`, 320 и 1920 px). Ссылка не перекрывает `h1`. Флаг загрузился (`naturalWidth > 0`).
  - PL: `href` = `/en/privacy-policy.html`, `hreflang="en"`, `lang="en"`. Блок `[168,8,140×28]` при 320 px и `[1768,8,140×28]` при 1920 px.
  - EN: `href` = `/privacy-policy.html`, `hreflang="pl"`, `lang="pl"`. Блок `[174,8,134×28]` при 320 px и `[1774,8,134×28]` при 1920 px.
- **hreflang**: на обеих страницах одинаковые три строки — `pl` → `https://luklog.pl/privacy-policy.html`, `en` → `https://luklog.pl/en/privacy-policy.html`, `x-default` → польская. Ссылки взаимные. `html lang`: `pl` и `en`, `<title>`: «Polityka prywatności» и «Privacy Policy».
- **«Learn more» в cookie-баннере** (чистый профиль, 1440 px):
  - about, documents, spedycja → `http://127.0.0.1:8765/privacy-policy.html`;
  - en/about, en/documents, en/spedycja → `http://127.0.0.1:8765/en/privacy-policy.html`.
  
  index и en/index не открывал: их в это же время меняет задание 036. Ссылка у них задаётся тем же фрагментом подвала.
- **HTTP** (curl): `privacy-policy.html`, `en/privacy-policy.html`, `media/flag-gb.svg`, `media/flag-pl.svg`, `en/footer.html` — все 200.
- **Клавиатура и доступность** (PL, 390 px). После одного нажатия Tab фокус на `.lang-link`, рамка `solid rgb(255,255,255)`, на снимке видна. В дереве доступности ссылка называется «English version»: флаг с `alt=""` в имя не попадает. Ссылки на странице: «English version», «info@luklog.pl», «+48 574 317 777».
- **Структура**: в обеих версиях 7/7/10/9/3 (`section`/`h2`/`li`/`p`/`a`).

## Снимки

`tasks/evidence/`:
- `037-before-en-390.png`, `037-before-en-1440.png` — исходная страница (тогда ещё в корне, английская);
- `037-after-en-390.png`, `037-after-en-1440.png` — `en/privacy-policy.html`;
- `037-after-pl-390.png`, `037-after-pl-1440.png` — польская `privacy-policy.html`;
- `037-focus-pl-390.png` — ссылка «English version» в фокусе.

Снимки 390 и 1440 сделаны во всю высоту страницы.

## Ограничения

- **Польский юридический текст нужно проверить юристу или носителю языка** (см. предупреждение в начале). В оригинале нет сведений, которые требует RODO, и в переводе их тоже нет.
- На снимках 1440 px во всю высоту подвал с `position: fixed` закрывает часть раздела «Changes…» / «Zmiany…». Так было и до задания: это особенность съёмки всей страницы целиком, в окне браузера подвал прижат к низу.
- В cookie-баннере на польских страницах тексты («This website uses cookies…», «Learn more») по-прежнему английские. Это `footer.html`, он вне рамок задания.
- Старые внешние ссылки на `luklog.pl/privacy-policy.html` теперь открывают польскую версию. Английская доступна по ссылке «English version» и по адресу `/en/privacy-policy.html`.
- В `sitemap`/`canonical` ничего не добавлялось: их нет и у остальных страниц.
