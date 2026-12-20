# Отчёт по заданию 030 — Английская версия: «О компании»

Статус: принято оркестратором.

Ветка `language-en`. Создана английская страница `en/about.html`, у пары `about.html` ↔ `en/about.html` появились hreflang. В `css/about.css` добавлено одно правило только для английской страницы (по решению оркестратора после первой проверки). Картинки, шапка, подвал и глоссарий не менялись.

## Изменения

### `about.html` (только `<head>`, LF, без перевода строки в конце — как было; `e03579bd…` → `a5110be6…`)

Строки 8–10, сразу после `<title>`, — три строки по шаблону из глоссария:

```html
<link rel="alternate" hreflang="pl" href="https://luklog.pl/about.html">
<link rel="alternate" hreflang="en" href="https://luklog.pl/en/about.html">
<link rel="alternate" hreflang="x-default" href="https://luklog.pl/about.html">
```

Больше в файле ничего не менялось (`git diff`: 3 вставки).

### Новый `en/about.html` (LF, 117 строк, как `about.html`; `afb01de4…`)

Копия `about.html` с теми же разметкой, классами, `id` (`#logist`, `#ex1`, `ex1-tab-*`, `ex1-tabs-*`), атрибутами вкладок и обоими скриптами. Отличия (`diff` — 17 мест):

- `<html lang="en">`, `<title>About us</title>`, те же три строки hreflang;
- пути: `../media/favicon.webp`, `../css/about.css`. Фоновые картинки задаются в `css/about.css` как `../media/…` относительно CSS, поэтому работают без изменений (проверено: `logistyka1.webp`, `klient1.webp` грузятся с `/media/`);
- `.load("header.html")` / `.load("footer.html")` не менялись: из `/en/` это `en/header.html` и `en/footer.html`;
- переведён текст: `h1`, два `h2`, два абзаца блока `#logist`, три вкладки, два абзаца и список из трёх пунктов во вкладках.

`meta description`, `alt`, `aria-label`, `title` на польской странице нет (картинки — фоны в CSS), поэтому переводить там нечего.

### `css/about.css` (LF, `8c30fe2b…` → `a64350e9…`, +6 строк в конце файла)

Расширение рамок от оркестратора: вкладки «Cooperation / Development / Ethics» переносились на вторую строку. Существующие правила не менялись, в конец файла добавлен один блок:

```css
/* English page only (en/about.html): "Cooperation / Development / Ethics" fit on one line */
html[lang="en"] .tabs-about {
  padding-left: 6px;
  padding-right: 6px;
}
```

Как выбрано значение. Горизонтальный `padding` у `.nav-link` в Bootstrap — 16px. Самый узкий контейнер вкладок среди ширин ≥ 375 — на 1024 (колонка `col-lg-4`): `ul` 317 px. Ширина трёх вкладок равна 272,5 px текста + 6 px рамок + 6 × padding. При 7px получается 320,5 > 317, при 6px — 314,5 ≤ 317. Значит, 6px — наименьшее уменьшение, при котором одна строка на всех ширинах ≥ 375. При 12px вкладки помещались бы на 375, 390 и 1280, но не на 1024 (замер подстановкой padding 16…8 на всех 9 ширинах). Шрифт, кегль, вертикальный padding (8px) и `letter-spacing` не трогал.

Кого правило касается. `css/about.css` подключают `about.html`, `spedycja.html`, `en/about.html` и `en/spedycja.html`. Селектор требует `lang="en"`, поэтому польские страницы не затронуты. В `en/spedycja.html` и `spedycja.html` нет `.tabs-about` (grep: 0), так что правило действует только на `en/about.html`.

## Перевод (просьба вычитать)

| Польский | Английский |
| --- | --- |
| `<title>` O Nas | About us |
| O firmie (`h1`) | About us |
| Luklog to logistyka | Luklog is logistics |
| Dlaczego powinieneś nam zaufać? Działamy sprawnie, dotrzymując najkrótszych terminów. Współpracując z nami możecie być Państwo pewni, że nie będzie żadnych opóźnień w odprawie celnej towarów. Udzielamy pomocy na każdym etapie transportu — od pakowania przez magazynowanie po procedury celne — aby ułatwić klientom pracę i zredukować ich obciążenie. | Why should you trust us? We work efficiently and meet the shortest deadlines. When you work with us, you can be sure that there will be no delays in the customs clearance of your goods. We provide assistance at every stage of transport — from packing through warehousing to customs procedures — to make our clients’ work easier and reduce their burden. |
| Korzyści ze współpracy z nami to przede wszystkim ergonomiczność, zmniejszenie operacji administracyjnych, pewność dostaw. Aby zajmować w przyszłości na globalnym rynku pozycję konkurencyjną, rozwój jest koniecznością. Doskonalimy swoją pracę poprzez dynamiczne i efektywne reagowanie na potrzeby klientów na stale zmieniającym się rynku. | The benefits of cooperating with us are, above all, convenience, less administrative work and reliable deliveries. Development is a necessity if we are to hold a competitive position on the global market in the future. We improve our work by responding dynamically and effectively to our clients’ needs in a constantly changing market. |
| Nasze podejście | Our approach |
| Wspólpraca (вкладка; в оригинале опечатка «Wspólpraca») | Cooperation |
| Rozwój | Development |
| Etyka | Ethics |
| Zachęcamy do podjęcia współpracy z naszą firmą transportowo- spedycyjną, realizującą przewozy różnych towarów na terenie całej Europy. | We encourage you to start cooperating with our transport and freight forwarding company, which carries a variety of goods throughout Europe. |
| Zawsze staramy się rozwijać i podnosić jakość naszych usług tak, aby klienci byli zawsze zadowoleni. | We always strive to develop and raise the quality of our services so that our clients are always satisfied. |
| zdrowie i bezpieczeństwo | health and safety |
| korzystanie z firmowego mienia | use of company property |
| poufność | confidentiality |

Термины из глоссария: About us, Luklog is logistics, Our approach, Cooperation, Development, Ethics, freight forwarding, transport, goods, client, «Państwo» → *you*, *carry* для «przewozić».

### Новые термины (в глоссарии нет)

| Польский | Английский |
| --- | --- |
| odprawa celna | customs clearance |
| procedury celne | customs procedures |
| magazynowanie | warehousing |
| pakowanie | packing |
| firma transportowo-spedycyjna | transport and freight forwarding company |
| ergonomiczność | convenience |
| operacje administracyjne (zmniejszenie) | less administrative work |
| pewność dostaw | reliable deliveries |
| rynek globalny | the global market |
| mienie firmowe | company property |
| poufność | confidentiality |
| zdrowie i bezpieczeństwo | health and safety |

### Места для вычитки

1. **«ergonomiczność» → *convenience*.** Буквальное *ergonomics* по-английски о работе с компанией звучит странно; выбран смысл «удобство». Если имелась в виду эффективность — *efficiency*.
2. **«zmniejszenie operacji administracyjnych» → *less administrative work*** — по смыслу, а не дословно (*fewer administrative operations*).
3. **«zredukować ich obciążenie» → *reduce their burden*.** Можно *workload*, если речь именно о нагрузке по работе.
4. **«Aby zajmować … rozwój jest koniecznością»** — порядок частей переставлен (*Development is a necessity if we are to hold…*), смысл тот же.
5. **«Zachęcamy do podjęcia współpracy» → *We encourage you to start cooperating*.** Вариант помягче — *We invite you to cooperate*.
6. Апостроф в *clients’* — типографский (’). Если нужен прямой ('), заменить в двух местах.

## Проверки

Метрики — `shot.mjs` (headless Chrome, чистый профиль), вкладки и ссылки — `q013.mjs` (профиль с cookie `essential`, без баннера).

### Польская страница не изменилась внешне

- `about.html` до/после на 9 ширинах: высота страницы одинаковая (320: 2514, 375: 2397, 390: 2386, 430: 2427, 768: 2181, 1024: 1812, 1280: 1791, 1440: 1743, 1920: 1743), горизонтальной прокрутки нет, `failedRequests: []`.
- Полностраничные снимки до/после на 390 и 1440 побайтно совпадают (`cmp` без различий).

### `en/about.html`

- `failedRequests: []` на всех проходах (CSS, шрифты, фоновые картинки, `en/header.html`, `en/footer.html`). `headerLoaded: true` на всех 9 ширинах, подвал загружен («Contact details»).
- Горизонтальной прокрутки нет ни на одной ширине. В `offscreen` только кнопки cookie-баннера на 320 и 430 с пометкой `clippedByAncestor` — так же и на польской странице (особенность баннера, не этого задания).
- Высота страницы EN / PL и разница:

  | Ширина | PL | EN | Разница |
  | --- | --- | --- | --- |
  | 320 | 2514 | 2466 | −1,9 % |
  | 375 | 2397 | 2349 | −2,0 % |
  | 390 | 2386 | 2314 | −3,0 % |
  | 430 | 2427 | 2379 | −2,0 % |
  | 768 | 2181 | 2181 | 0 |
  | 1024 | 1812 | 1788 | −1,3 % |
  | 1280 | 1791 | 1767 | −1,3 % |
  | 1440 | 1743 | 1743 | 0 |
  | 1920 | 1743 | 1743 | 0 |

  Все расхождения меньше 5 % и идут от длины текста: английские абзацы блока `#logist` на 1–2 строки короче (на 320: 240 против 264 px, на 1280: 192 против 216). Цифры сняты после CSS-правила. До него на 375 и 390 было 2393 и 2358: вкладки шли в две строки, и `ul` был на 44 px выше. На 1024 и 1280 высота не изменилась (1788 и 1767), потому что высоту секции там задаёт колонка с фото.
- `document.documentElement.lang = "en"`, `document.title = "About us"`.
- Польского текста в `body.innerText` нет, кроме адреса «Cieleśnica» в подвале (поиск по `ąćęłńóśźż`). На польской странице тот же поиск находит 52 слова (вместе с «Cieleśnica» и «GŁÓWNA»/«Język» из шапки).
- Меню: «Home / About us / Documents / Contact» ведут на `/en/index.html`, `/en/about.html`, `/en/documents.html`, `/en/contact.html`; у «About us» `aria-current="page"`.
- Вкладки после CSS-правила (`q013`, все 9 ширин). Вычисленный padding `6px/6px`, вертикальный — 8px. Ширины вкладок: Cooperation 119,3, Development 129,8, Ethics 65,4, сумма 314,5 px (было 374,5).

  | Ширина | ширина `ul` | строк | `y` трёх вкладок | высота `ul` |
  | --- | --- | --- | --- | --- |
  | 320 | 296 | 2 | 1242 / 1242 / 1286 | 89 |
  | 375 | 351 | 1 | 1148 ×3 | 45 |
  | 390 | 366 | 1 | 1124 ×3 | 45 |
  | 430 | 406 | 1 | 1102 ×3 | 45 |
  | 768 | 744 | 1 | 1031 ×3 | 45 |
  | 1024 | 317 | 1 | 1016 ×3 | 45 |
  | 1280 | 356 | 1 | 999 ×3 | 45 |
  | 1440 | 416 | 1 | 975 ×3 | 45 |
  | 1920 | 416 | 1 | 975 ×3 | 45 |

  На 320 перенос остаётся: «Ethics» на второй строке, как у польских вкладок на этой ширине. Значения `y` в абсолютных координатах страницы — значит, хелпер прокрутил страницу; важно только равенство внутри строки. После правила на всех 9 ширинах `failedRequests: []`, горизонтальной прокрутки нет, `headerLoaded: true`.
- Польские страницы с общим `css/about.css` до и после правила:
  - `about.html` и `spedycja.html` — полностраничные снимки на 390 и 1440 побайтно совпадают (`cmp`), то есть 0 изменённых пикселей;
  - высота на 9 ширинах та же: about — 2514, 2397, 2386, 2427, 2181, 1812, 1791, 1743, 1743; spedycja — 2659, 2572, 2558, 2537, 1957, 1782, 1758, 1761, 1877;
  - горизонтальной прокрутки нет, `failedRequests: []`;
  - во время замеров `spedycja.html` (`d0bf9479…`) и `about.html` (`a5110be6…`) не менялись.
- Вкладки (1440, 390 и 320, обе страницы ведут себя одинаково): клик по «Development» → активна `ex1-tabs-2` («We always strive…»), `aria-selected` и `tabindex` переключаются (0 у выбранной, −1 у остальных); клик по «Ethics» → `ex1-tabs-3` (список из трёх пунктов); `ArrowRight` на последней вкладке переводит фокус на первую, `Space` её выбирает.

### Переключатель языка

- `about.html`: кнопка «Język: PL»; «Polski» → `about.html` (`aria-current="true"`), «English» → `en/about.html` (абсолютный `http://127.0.0.1:8765/en/about.html`).
- `en/about.html`: кнопка «Language: EN»; «Polski» → `../about.html` (`http://127.0.0.1:8765/about.html`), «English» → `about.html` (`/en/about.html`, `aria-current="true"`).
- hreflang на обеих страницах: `pl https://luklog.pl/about.html`, `en https://luklog.pl/en/about.html`, `x-default https://luklog.pl/about.html`.

## Снимки

Полностраничные, чистый профиль (поэтому внизу первого экрана виден cookie-баннер — одинаково на обеих версиях):

- [evidence/030-pl-390.png](evidence/030-pl-390.png), [evidence/030-en-390.png](evidence/030-en-390.png)
- [evidence/030-pl-1440.png](evidence/030-pl-1440.png), [evidence/030-en-1440.png](evidence/030-en-1440.png)

EN-снимки переснят после CSS-правила: вкладки в одну строку. PL-снимки прежние: после правила они побайтно совпадают со снимками до него.

## Ограничения

- **Английские вкладки уже польских.** Горизонтальный padding у них 6px против 16px: текст стоит ближе к рамке активной вкладки. Отступ сверху и снизу прежний (8px), шрифт тот же. Одно значение действует на всех ширинах, хотя тесно только на 1024. На 1024 запас 2,5 px (317 − 314,5). Если шрифт Raleway не загрузится и ширина текста вырастет, «Ethics» снова может уйти на вторую строку. Переполнения при этом не будет.
- **На 320 вкладки по-прежнему в две строки.** Польские на этой ширине тоже переносятся, оркестратор это допускает.
- Ссылки меню ведут на `en/documents.html` и `en/contact.html` из параллельных заданий 033 и 034. Сейчас эти файлы уже лежат в `en/`, но их содержимое — зона тех заданий, здесь не проверялось.
- Опечатка польского оригинала «Wspólpraca» (вместо «Współpraca») не исправлялась — польская страница вне рамок задания, кроме `<head>`.
