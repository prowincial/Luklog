# Отчёт по заданию 035 — Английская версия: итоговая проверка

Статус: принято оркестратором.

Ветка `language-en`. Проверены 12 страниц: index, about, spedycja, livestock, documents, contact и их пары в `en/`. Проверка шла по отрисованному DOM, то есть уже после загрузки шапки и подвала через `.load()`: `q013.mjs`, 1440 px, чистый профиль, поэтому cookie-баннер со ссылкой «Learn more» тоже в DOM. Каждый уникальный адрес ресурса и ссылки запрошен отдельно (66 адресов). Ширины проверены через `shot.mjs`. Кроме того, исходники сверены с польскими страницами и с глоссарием.

**Правок нет.** В `en/*.html` не нашлось ни одного несоответствия, которое пришлось бы исправить в рамках задания: ссылки, термины и атрибуты верные. Ниже — что именно проверено и что вынесено на решение пользователя.

## Сводная таблица (12 страниц)

«Ресурсы» — CSS, JS, шрифты, картинки (включая фоны из CSS) и фрагменты. Все HTTP-ответы — 200, `failedRequests: []` на всех 12 страницах.

| Страница | `lang` | `<title>` | `meta description` | Ресурсы (все 200) | Фрагменты | Переключатель: кнопка → «Polski» / «English» (`aria-current`) | `hreflang` pl / en / x-default |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `index.html` | pl | Luklog | — | 29 | `/header.html`, `/footer.html` | «Język: PL» → `/index.html` (true) / `/en/index.html` | `/` / `/en/` / `/` |
| `en/index.html` | en | Luklog | — | 29 | `/en/header.html`, `/en/footer.html` | «Language: EN» → `/index.html` / `/en/index.html` (true) | то же |
| `about.html` | pl | O Nas | — | 17 | PL | «Język: PL» → `/about.html` (true) / `/en/about.html` | `/about.html` / `/en/about.html` / `/about.html` |
| `en/about.html` | en | About us | — | 17 | EN | «Language: EN» → `/about.html` / `/en/about.html` (true) | то же |
| `spedycja.html` | pl | Spedycja | Spedycja - Luklog | 18 | PL | «Język: PL» → `/spedycja.html` (true) / `/en/spedycja.html` | `/spedycja.html` / `/en/spedycja.html` / `/spedycja.html` |
| `en/spedycja.html` | en | Freight forwarding | Freight forwarding - Luklog | 18 | EN | «Language: EN» → `/spedycja.html` / `/en/spedycja.html` (true) | то же |
| `livestock.html` | pl | Livestock | — | 19 | PL | «Język: PL» → `/livestock.html` (true) / `/en/livestock.html` | `/livestock.html` / `/en/livestock.html` / `/livestock.html` |
| `en/livestock.html` | en | Livestock | — | 19 | EN | «Language: EN» → `/livestock.html` / `/en/livestock.html` (true) | то же |
| `documents.html` | pl | Dokumenty | — | 16 | PL | «Język: PL» → `/documents.html` (true) / `/en/documents.html` | `/documents.html` / `/en/documents.html` / `/documents.html` |
| `en/documents.html` | en | Documents | — | 16 | EN | «Language: EN» → `/documents.html` / `/en/documents.html` (true) | то же |
| `contact.html` | pl | Kontakt | — | 17 | PL | «Język: PL» → `/contact.html` (true) / `/en/contact.html` | `/contact.html` / `/en/contact.html` / `/contact.html` |
| `en/contact.html` | en | Contact | — | 17 | EN | «Language: EN» → `/contact.html` / `/en/contact.html` (true) | то же |

hreflang-адреса в таблице сокращены; полностью они начинаются с `https://luklog.pl`. Ссылки, на которые ведёт переключатель, отвечают 200.

## 1. Ресурсы и внутренние ссылки

- **Ресурсы.** Все локальные файлы и CDN (Bootstrap, bootstrap-icons, Google Fonts, jQuery, mdb, cookieconsent) отвечают 200. Регистр имён у всех `../media/…`, `../css/…` и `../docs/…` из `en/*.html` и EN-фрагментов совпадает с файлами в git. Это важно для GitHub Pages: локальная ФС macOS к регистру нечувствительна. Фоны из CSS (`welcome-bg.webp`, `spedycja1.webp`, `klient1.webp`, `cows.webp`, `doc.webp`, `contact.webp` и др.) на EN-страницах грузятся из `/media/`, как на польских.
- **Ссылки на EN-страницах ведут только на EN-страницы.** Меню, логотип, «Contact us», «Read more», плитки главной, `about.html#logist` (якорь `id="logist"` в `en/about.html` есть) → `/en/…`, всё 200. Исключения сделаны намеренно: общие `/privacy-policy.html` (ссылка «Learn more» в cookie-баннере, `../privacy-policy.html` → 200) и `/docs/regon.pdf`, `/docs/krs.pdf`, `/docs/licencje.pdf` (200, с `hreflang="pl"`). Ссылок на польские страницы по ошибке нет: проверка флагов по всем 6 EN-страницам дала 0.
- На польских страницах нет ссылок в `/en/`, кроме пункта «English» в переключателе.
- Внешние ссылки: Google Maps `maps.app.goo.gl/…` → 302 на карточку «Cieleśnica 14, 21-504 Cieleśnica»; `tel:` и `mailto:` одинаковые на обеих версиях. Четыре соцссылки в шапке — `href="#"` (как и раньше, на обеих версиях).
- Сверка разметки PL ↔ EN по атрибутам (`href`, `src`, `id`, `class`, `download`, `data-*`, `aria-controls`, `role`): с поправкой на `../` разметка одинаковая. Исключения:
  - `en/documents.html`: три `span.visually-hidden` из задания 033;
  - `livestock.html`: польская страница ссылается на `/media/…` от корня, EN — на `../media/…`; оба варианта рабочие.

Данные: [evidence/035-links-resources.json](evidence/035-links-resources.json).

## 2. Переключатель языка

На всех 12 страницах (таблица выше):
- подпись кнопки: «Język: PL» / «Language: EN» (видимый текст — «PL» / «EN»);
- пункты ведут на пару текущей страницы (ответ 200);
- `aria-current="true"` стоит у текущего языка;
- `aria-expanded="false"` в закрытом состоянии.

`aria-current="page"` в меню на EN-страницах: Home / About us / Documents / Contact на своих страницах. На spedycja и livestock (обе версии) отметки нет: этих страниц нет в меню. Так же и на польских.

## 3. hreflang

У всех 6 пар набор из трёх строк одинаковый в обоих файлах, то есть ссылки взаимные. `x-default` → польская страница, адреса абсолютные. Каждый адрес соответствует существующему файлу: `/` → `index.html`, `/en/` → `en/index.html`, остальные `/<page>.html` и `/en/<page>.html`. Локально все 12 путей отвечают 200.

## 4. `lang`, `title`, `meta description`

На всех EN-страницах `lang="en"`. `<title>` переведены по глоссарию. `meta description` есть только у spedycja (переведена; там же переведены `meta keywords`). У остальных пяти страниц её нет ни в PL, ни в EN — это известная находка SEO-01, не регресс. Заголовки без бренда (SEO-02) тоже унаследованы от польских.

## 5. Термины

Сверил текст всех 6 EN-страниц, `en/header.html` и `en/footer.html` со всеми строками `EN-GLOSSARY.md`. Расхождений нет:
- навигация, «Questions?» / «or», «Contact details», `aria-label` подвала;
- Freight forwarding, Domestic transport, Transport of goods, ADR cargo, Luklog is logistics, What we do, How do we work?, Our approach, Cooperation / Development / Ethics, Documents to download, Office;
- Contact us, Read more;
- cargo, shipment, goods, order, contract, supply chain, carry / transport (*carriage* не встречается), container, oversized goods, on-time delivery, with guaranteed delivery, attractive prices, the European Union, company, client, automatic scale.

Британское написание выдержано: specialise, organise / organising, speciality, Licences. Поиск `-ize`/`color`/`center`/`license` по `en/*.html` нашёл 0 случаев в тексте.

Типографика повторяет оригиналы. В about длинное тире «—» (как в `about.html`), в spedycja и documents — короткое «–» (как в `spedycja.html`). Апостроф только типографский «’», в `clients’` (about).

### Предлагаемые дополнения глоссария (термины, которые 030–034 ввели сами)

| Польский | Английский | Задание / страница |
| --- | --- | --- |
| odprawa celna | customs clearance | 030 about |
| procedury celne | customs procedures | 030 about |
| magazynowanie | warehousing | 030 about |
| pakowanie | packing | 030 about |
| firma transportowo-spedycyjna | transport and freight forwarding company | 030 about |
| ergonomiczność | convenience (вычитать) | 030 about |
| zmniejszenie operacji administracyjnych | less administrative work | 030 about |
| pewność dostaw | reliable deliveries | 030 about |
| rynek globalny | the global market | 030 about |
| mienie firmowe | company property | 030 about |
| poufność | confidentiality | 030 about |
| zdrowie i bezpieczeństwo | health and safety | 030 about |
| transport lądowy | land transport | 031 spedycja |
| transport drogowy | road transport | 031 spedycja |
| transport drobnicowy | groupage transport | 031 spedycja |
| transport całopojazdowy | full truckload transport | 031 spedycja |
| trasy krajowe i międzynarodowe | domestic and international routes | 031 spedycja |
| konkurencyjne ceny | competitive prices (≠ atrakcyjne ceny → attractive prices) | 031 spedycja |
| materiały / ładunki niebezpieczne | dangerous goods / dangerous cargo | 031 spedycja |
| umowa europejska ADR | the European ADR Agreement (исключение из «umowa → contract») | 031 spedycja |
| Masz pytania? (заголовок раздела) | Questions? (как в шапке) | 031 spedycja |
| — (текст уже английский) | Cattle, Goats, Sheep, Pigs, We offer:, We transport: | 032 livestock |
| Licencje | Licences | 033 documents |
| KRS | KRS – National Court Register (только для экранных дикторов) | 033 documents |
| REGON | Regon – statistical identification number (только для экранных дикторов) | 033 documents |
| Kliknij plik, aby pobrać | Click a file to download it | 033 documents |
| пометка языка PDF | (PDF, in Polish) / The documents are PDF files in Polish. | 033 documents |
| Serdecznie zapraszamy do kontaktu. Jesteśmy do Państwa dyspozycji. | You are warmly welcome to contact us. We are at your disposal. | 034 contact (фраза, не термин) |

Между заданиями противоречий нет. «cooperate / cooperating / Cooperation» и «client(s)» в about и spedycja употреблены одинаково.

## 6. Польский текст на EN-страницах

Проверены `body.innerText` всех 6 EN-страниц (слова с польскими буквами и полный словарь — 289 уникальных слов, просмотрен вручную) и атрибуты `alt`, `aria-label`, `title`, `placeholder` отрисованного DOM.
- Слова с диакритикой: только «Cieleśnica» (адрес).
- Без диакритики польских слов тоже нет, кроме разрешённых: «Polska», «ul», «sp z o.o.», «NIP», «Regon», «KRS», «luklog.pl».
- Атрибуты все английские:
  - на всех страницах: `Luklog`, `Toggle navigation`, `Open the map with directions to the office`, `Call +48 574 317 777`, `cookieconsent`, `learn more about cookies`;
  - на livestock: `Cattle icon`, `Goats icon`, `Sheep icon`, `Pigs icon`;
  - у декоративных картинок пустой `alt`.
- «Polski» в переключателе на EN-странице — пункт выбора языка с `lang="pl"`, как и задумано.
- Польский остался только внутри закомментированной формы в `en/contact.html` («Napisz do nas wiadomość», `placeholder`, «Wyślij wiadomość»). Пользователь её не видит, задание 034 сохранило её как есть.

## 7. Ширины и снимки

`shot.mjs`, чистый профиль, 6 EN-страниц × 9 ширин (320–1920): горизонтальной прокрутки нет нигде, `headerLoaded: true` везде, `failedRequests: []`.

| Страница | 320 | 375 | 390 | 430 | 768 | 1024 | 1280 | 1440 | 1920 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| en/index | 5919 | 5821 | 5833 | 5919 | 4213 | 4141 | 4114 | 3587 | 3587 |
| en/about | 2466 | 2349 | 2314 | 2379 | 2181 | 1788 | 1767 | 1743 | 1743 |
| en/spedycja | 2722 | 2609 | 2594 | 2595 | 1930 | 1755 | 1754 | 1761 | 1877 |
| en/livestock | 1748 | 1724 | 1724 | 1749 | 1558 | 1486 | 1486 | 1486 | 1486 |
| en/documents | 1871 | 1816 | 1817 | 1872 | 1510 | 1230 | 1233 | 1327 | 1327 |
| en/contact | 2053 | 2030 | 2031 | 2086 | 1554 | 1486 | 1489 | 1489 | 1489 |

(высота страницы, px)

Высоты about, spedycja, documents и contact совпадают с отчётами 030, 031, 033 и 034: после приёмки ничего не сдвинулось.

В `offscreen` есть только элементы с `clippedByAncestor`:
- кнопки cookie-баннера на 320 и 430;
- на `en/index` — `.s1-card` на 320 и `div.col-md-6.row.my-auto` на 320–1024.

Я прогнал польскую `index.html` на тех же ширинах: там те же элементы с теми же координатами. Значит, это особенность исходной вёрстки, а не перевода.

Снимки (полная страница, чистый профиль, поэтому внизу первого экрана виден cookie-баннер):
- [evidence/035-index-390.png](evidence/035-index-390.png), [evidence/035-index-1440.png](evidence/035-index-1440.png)
- [evidence/035-about-390.png](evidence/035-about-390.png), [evidence/035-about-1440.png](evidence/035-about-1440.png)
- [evidence/035-spedycja-390.png](evidence/035-spedycja-390.png), [evidence/035-spedycja-1440.png](evidence/035-spedycja-1440.png)
- [evidence/035-livestock-390.png](evidence/035-livestock-390.png), [evidence/035-livestock-1440.png](evidence/035-livestock-1440.png)
- [evidence/035-documents-390.png](evidence/035-documents-390.png), [evidence/035-documents-1440.png](evidence/035-documents-1440.png)
- [evidence/035-contact-390.png](evidence/035-contact-390.png), [evidence/035-contact-1440.png](evidence/035-contact-1440.png)

Метрики: [evidence/035-widths.json](evidence/035-widths.json).

## Исправления

Нет. Файлы `en/*.html`, фрагменты, CSS и польские страницы не менялись. Новые файлы: этот отчёт и `tasks/evidence/035-*`.

## Вычитать пользователю (перевод делал агент)

1. **Главная.** «Control of logistics and of the entire supply chain to your company.» и «Livestock logistics: an automatic scale is used for this purpose.» — дословно, потому что польский оригинал оборван или неуклюж (029).
2. **About.**
   - «convenience» для «ergonomiczność» (или *efficiency*);
   - «less administrative work»;
   - «reduce their burden» (или *workload*);
   - «We encourage you to start cooperating…» (мягче — *We invite you to cooperate*) (030).
3. **Spedycja.**
   - «you can trust us without reservation!»;
   - «We warmly invite you to cooperate with us!»;
   - «…we always and everywhere comply with the law!»;
   - отраслевые «groupage / full truckload» (031).
4. **Livestock.** Английский текст унаследован с польской страницы: «2 drivers per 1 truck», «Conditioning system», «All-way GPS-tracking», «Possibility of following whole route». Варианты правки — в отчёте 032.
5. **Documents.**
   - «We present the documentation concerning our company.»;
   - добавленное предложение «The documents are PDF files in Polish.»;
   - написание «Regon» против официального «REGON» (033).
6. **Contact.** «You are warmly welcome to contact us. We are at your disposal.» (034).
7. **Подвал / контакты.** «Polska» → «Poland»? «NIP» → «NIP (Tax ID)»? Если менять, то в `en/footer.html` и в карточке «Office» в `en/contact.html` одновременно (029, 034).
8. **Заголовок баннера «Freight forwarding».** До 430 px он занимает две строки (031); вариант — «Forwarding», но это отход от глоссария.

## Отдельные задачи и решения пользователя (вне рамок 035)

1. **SEO-04 livestock.** На `livestock.html` стоит `lang="pl"`, а контент английский. Теперь, когда есть `en/livestock.html`, польской странице нужен польский текст, иначе пара PL/EN отличается только шапкой и подвалом. Нужны перевод на польский и правка `livestock.html`.
2. **`meta description` (SEO-01) и `<title>` без бренда (SEO-02)** у 5 из 6 пар. Если их добавлять, то сразу на обеих версиях.
3. **`privacy-policy.html` без переключателя языка.** Она уже на английском и общая для обеих версий (029). Если нужна польская политика, это отдельная пара страниц.
4. **Переключатель не переносит якорь и строку запроса** (`en/about.html#logist` → `about.html`), см. 029. На практике не мешает.
5. **Соцссылки в шапке** (`href="#"`, пустые доступные имена) — на обеих версиях, унаследовано.
6. **На spedycja и livestock ни один пункт меню не выделен** (страниц нет в меню). Если пользователь хочет «где я» и там, нужно отдельное решение для шапки, например отметить «Home».
7. **Закомментированная форма в `en/contact.html`** на польском. Если форму включат, её нужно перевести.

## Ограничения проверки

- Только headless Chrome; Safari и Firefox не проверялись.
- Переключатель проверен по итоговым `href` в отрисованном DOM и ответам 200. Клики мышью и клавиатурой проверялись в 029 и здесь не повторялись.
- Ресурсы и ссылки сняты на одной ширине (1440); на других ширинах набор ресурсов тот же. `failedRequests` на всех 9 ширинах пуст по `shot.mjs`.
- Содержимое PDF не проверялось.
