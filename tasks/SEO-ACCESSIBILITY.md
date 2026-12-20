# Аудит SEO и доступности Luklog

Дата: 2026-12-18. Задание [013](013-seo-accessibility-audit.md), отчёт: [013-seo-accessibility-audit-report.md](013-seo-accessibility-audit-report.md).

Что проверялось: рабочее дерево после принятых заданий 001–012 (снимок `6b67cb84a926311f8c2442edcaf72d05ca620977`, правки не закоммичены). Аудировался отрендеренный DOM: после того как jQuery `.load()` вставил `header.html` и `footer.html`. Сайт во время аудита не менялся.

Инструменты: Google Chrome 159 headless по CDP (Node 26, без зависимостей). Точная эмуляция ширины через `Emulation.setDeviceMetricsOverride`, ниже 768 px с `mobile: true`, viewport 390×844 и 1440×900. Каждая страница снималась в двух состояниях: «чистый профиль» (cookie `cookieConsent` нет, баннер может появиться) и «с cookie» (`cookieConsent=essential`, баннера нет). Доступные имена взяты из `Accessibility.getFullAXTree`. Клавиатура проверялась через `Input.dispatchKeyEvent` (Tab, Enter, Space, Escape, стрелки), состояния hover/focus через `CSS.forcePseudoState`, контраст по формуле WCAG 2.x. Для перекрёстной проверки использован axe-core 4.10.2, каждая его находка подтверждена ручным замером. Контрольный прогон `shot.mjs` сделан на ширинах 320, 375, 390, 430, 768, 1024, 1280, 1440 и 1920 px.

Скрипты лежат в scratchpad и в репозиторий не входят:

- `Q=/private/tmp/claude-501/s/081452035978/scratchpad/013-me/q013.mjs` — разовый запрос к отрендеренной странице: `node $Q <страница> <ширина> <clean|cookie> "<JS-выражение>" [--tab N] [--ax] [--shot файл.png]`. Печатает JSON с полями `value`, `failedRequests`, а с `--ax` ещё список ролей и доступных имён.
- `P=/private/tmp/claude-501/s/081452035978/scratchpad/013-me/probe013b.mjs` — режимы `photo` (контраст текста на фото по пикселям), `hover` (цвета в hover/focus/active), `obscure` (перекрытие фокуса баннером), `banner` (появляется ли баннер), `axe`.
- `/private/tmp/claude-501/s/081452035978/scratchpad/013-w3/dom013.mjs` — общий прогон: заголовки, landmarks, img, AX-имена, полный обход Tab, гамбургер, вкладки, пары контраста.

Сервер нужен на `http://127.0.0.1:8765/` (из корня репозитория: `python3 -m http.server 8765 --bind 127.0.0.1`). Если scratchpad очищен, JS-выражения из разделов «Как воспроизвести» можно выполнить в консоли DevTools открытой страницы: подождать 3 с после загрузки, ширину задать в режиме устройства.

Обозначения: «6 страниц» — index, about, spedycja, livestock, documents, contact. На них подключены `header.html` и `footer.html`, на `privacy-policy.html` нет. «Нужно решение пользователя» — для исправления нужен новый или изменённый текст либо внешние данные: домен, URL, формулировки.

## Сводка

| ID | Страницы | Кратко | Приоритет | Нужно решение пользователя |
| --- | --- | --- | --- | --- |
| SEO-01 | 6 из 7 (кроме spedycja), spedycja | Нет `meta description`; на spedycja описание «Spedycja - Luklog» | средний | да: тексты описаний |
| SEO-02 | все 7 | `title` без бренда (кроме index), «O Nas» не совпадает с «O Firmie» / «O firmie» | средний | да: формат и тексты |
| SEO-03 | privacy-policy | `lang="pl"` при полностью английском тексте | средний | нет |
| SEO-04 | livestock | `lang="pl"`, а основной контент английский | средний | да: основной язык страницы |
| SEO-05 | 6 страниц | Фрагменты вставляют в `body` по 2 `<title>` и 2 `<meta charset>` | низкий | нет |
| SEO-06 | privacy-policy | Нет `link rel="icon"`, запрос `/favicon.ico` получает 404 | низкий | нет |
| SEO-07 | все 7 | Нет `robots.txt`, `sitemap.xml`, `canonical`, Open Graph | низкий | да: домен, тексты превью |
| SEO-08 | index, spedycja, contact | 404 на `js/scripts.js`, `js/about.js`, `js/contact.js`; `smtp.js` заблокирован (ORB) | низкий | нет |
| A11Y-01 | 6 страниц (≥768 px) | 4 соцссылки в header без доступного имени, `href="#"` | высокий | да: URL профилей или удаление |
| A11Y-02 | index, about, spedycja, livestock (где виден баннер) | Cookie-баннер полностью закрывает элемент в фокусе | высокий | нет |
| A11Y-03 | 6 страниц | Cookie-баннер на английском, имя диалога «cookieconsent», ссылка открывается в новой вкладке без предупреждения | средний | да: перевод и формулировки |
| A11Y-04 | 6 страниц | `aria-current="page"` всегда стоит на «Strona główna» | средний | нет |
| A11Y-05 | 6 страниц (<992 px) | `aria-label="Toggle navigation"` на английском | низкий | да: текст подписи |
| A11Y-06 | 6 страниц | Две `nav` без различающих имён; первая — полоса контактов и соцсетей | низкий | нет |
| A11Y-07 | 6 страниц | Нет ссылки «перейти к содержимому», до контента 11 остановок Tab (≥992 px) | низкий | да: текст ссылки |
| A11Y-08 | 6 страниц | Логотип-ссылка на главную называется «logo» | средний | нет (вариант: «Luklog») |
| A11Y-09 | 6 страниц | В footer два `h1`: «Luklog™» и «Dane kontaktowe» | средний | нет |
| A11Y-10 | index | 4 `h1` в контенте | средний | нет |
| A11Y-11 | about | 3 `h1` в контенте | средний | нет |
| A11Y-12 | spedycja | 5 `h1` в контенте | средний | нет |
| A11Y-13 | documents | 2 `h1` разделов страницы | средний | нет |
| A11Y-14 | documents | 3 `h1` внутри ссылок скачивания | средний | нет |
| A11Y-15 | contact | 2 `h1` в контенте, «Dane kontaktowe» повторяет `h1` footer | средний | нет |
| A11Y-16 | spedycja | Вложенные `header>header` и `footer>footer`: 2 banner и 2 contentinfo | средний | нет |
| A11Y-17 | contact | Вложенные `header#header>header` и `footer#footer>footer` | средний | нет |
| A11Y-18 | index, about, livestock, documents | Нет `<main>` | средний | нет |
| A11Y-19 | privacy-policy | Нет навигации и ссылки на главную, на странице 0 фокусируемых элементов | средний | да: способ (общий header или ссылка) |
| A11Y-20 | privacy-policy | Email и телефон обычным текстом, не `mailto:`/`tel:` | низкий | нет |
| A11Y-21 | index | Декоративные иконки с alt «transport» ×4, «mail», «droga», «truck», «przesylka», «pasek» | низкий | нет |
| A11Y-22 | documents | 3 `img` без `alt` внутри ссылок скачивания | средний | нет |
| A11Y-23 | contact | Иконки-ссылки называются «Biuro» и «Kontakt»; карта в новой вкладке без `rel` и без предупреждения | средний | нет (тексты есть в footer) |
| A11Y-24 | index | «Czytaj więcej» на 4 карточках видно только при наведении мышью | низкий | нет |
| A11Y-25 | 6 страниц (≥768 px) | «Masz pytania?» и «lub» #828282 на #f8f9fa = 3.65:1 | средний | нет |
| A11Y-26 | spedycja | 3 абзаца `.s1_text` #828282 на #f8f9fa = 3.65:1 | средний | нет |
| A11Y-27 | about (390 px) | Белый `h1` «O firmie» на фото, p5 = 2.41:1 | средний | нет |
| A11Y-28 | spedycja (390 px) | Белый `h1` «Spedycja» на фото, p5 = 1.33:1 | средний | нет |
| A11Y-29 | documents (390 px) | Белый `h1` «Dokumenty» на фото, p5 = 1.77:1 | средний | нет |
| A11Y-30 | contact (390 px) | Белый `h1` «Kontakt» на фото, p5 = 1.51:1 | средний | нет |
| A11Y-31 | livestock (390 и 1440 px) | Белый текст на фото и на карточках животных ниже нормы | средний | нет |
| A11Y-32 | index (1440 и 390 px) | Заголовки карточек и «Czytaj więcej» на фото ниже нормы | средний | нет |
| A11Y-33 | index | Индикатор фокуса «Czytaj więcej» (`.btn-outline-primary`) 2.02:1 | низкий | нет |
| A11Y-34 | about | Вкладки MDB: стрелки и Space не работают, все 3 вкладки в порядке Tab | средний | нет |
| A11Y-35 | livestock | `id="lv-head-text"` повторяется 6 раз | низкий | нет |
| A11Y-36 | 6 страниц | Ссылка на карту в footer открывается в новой вкладке без предупреждения | низкий | да: текст предупреждения |

Итого 8 находок SEO и 36 находок A11Y: приоритет высокий — 2, средний — 29, низкий — 13. Решение пользователя нужно для 10 из них (SEO-01, SEO-02, SEO-04, SEO-07, A11Y-01, A11Y-03, A11Y-05, A11Y-07, A11Y-19, A11Y-36).

Приоритет. Высокий: элемент управления недоступен или полностью скрыт (пустое имя, фокус под баннером). Средний: нарушение WCAG 2.1 AA или явная SEO-проблема. Низкий: рекомендация или best practice, на контент не влияет.

## Находки SEO

### SEO-01 — Нет meta description

- Страницы: index, about, livestock, documents, contact, privacy-policy — описания нет. spedycja — есть, но короткое.
- Элемент: `<head>` каждой страницы. `spedycja.html:7` `<meta name="description" content="Spedycja - Luklog">`.
- Как воспроизвести: `node $Q <page> 1440 cookie "[...document.querySelectorAll('meta[name=description]')].map(m => m.content)"` для каждой из 7 страниц.
- Факт: на 6 страницах `[]`. На spedycja `["Spedycja - Luklog"]`: 17 символов, по сути повторяет `title`.
- Ожидается: на каждой странице ровно один `meta name="description"` в `head` с уникальным описанием содержимого страницы.
- Критерии приёмки: выражение выше возвращает ровно 1 непустую строку на каждой из 7 страниц, и все 7 строк попарно различны. Тексты согласованы с пользователем.
- Файлы для исправления: `index.html`, `about.html`, `spedycja.html`, `livestock.html`, `documents.html`, `contact.html`, `privacy-policy.html` (только `head`).
- Ограничения/риски: на вид страниц не влияет. **Нужно решение пользователя: тексты описаний** (маркетинговые, их не придумываем). Язык описания livestock зависит от SEO-04.

### SEO-02 — Заголовки страниц без бренда и несогласованные

- Страницы: все 7.
- Элемент: `index.html:7` «Luklog», `about.html:7` «O Nas», `spedycja.html:9` «Spedycja», `livestock.html:7` «Livestock», `documents.html:8` «Dokumenty», `contact.html:6` «Kontakt», `privacy-policy.html:7` «Privacy Policy».
- Как воспроизвести: `node $Q <page> 1440 cookie "document.title"`.
- Факт: 7 уникальных заголовков, но «Luklog» есть только на index. На about заголовок вкладки браузера «O Nas», а пункт меню «O Firmie» и `h1` «O firmie». На index `title` — просто бренд, без описания.
- Ожидается: каждый `title` уникален, описывает страницу и содержит бренд по единому шаблону (например «<страница> — Luklog»; шаблон выбирает пользователь).
- Критерии приёмки: `document.title` на 7 страницах попарно различны и каждый содержит «Luklog». На about название страницы согласовано с меню и `h1` (решение пользователя).
- Файлы для исправления: 7 страниц, только `<title>`.
- Ограничения/риски: **нужно решение пользователя: формат и тексты заголовков.** В `header.html:6` и `footer.html:6` тоже есть `<title>Luklog</title>`, но на `document.title` они не влияют (см. SEO-05).

### SEO-03 — privacy-policy.html: lang="pl" при английском тексте

- Страницы: privacy-policy.
- Элемент: `privacy-policy.html:2` `<html lang="pl">`. Весь видимый текст английский: «Privacy Policy», «Introduction», «Welcome to Luklog's Privacy Policy. Your privacy is critically important to us.» и т. д.
- Как воспроизвести: `node $Q privacy-policy 1440 cookie "({lang: document.documentElement.lang, h: [...document.querySelectorAll('h1,h2')].map(h => h.textContent)})"`.
- Факт: `lang: "pl"`, заголовки «Privacy Policy», «Introduction», «Information We Collect», «How We Use Information», «Cookies», «Security of Data», «Changes to This Privacy Policy», «Contact Us».
- Ожидается: язык документа совпадает с языком текста, то есть `lang="en"` (WCAG 3.1.1). Синтезатор речи читает текст по правилам указанного языка, поисковик определяет язык страницы.
- Критерии приёмки: `document.documentElement.lang === "en"`, при этом текст страницы не изменился (сравнение 28 видимых элементов, как в отчёте 012).
- Файлы для исправления: `privacy-policy.html` (строка 2).
- Ограничения/риски: если пользователь решит перевести политику на польский, правильным станет `pl`. Перевод юридического текста — отдельное решение, в эту правку он не входит.

### SEO-04 — livestock.html: lang="pl", а основной контент английский

- Страницы: livestock.
- Элемент: `livestock.html:2` `<html lang="pl">`. Английский текст в `livestock.html:30–62`: «Livestock», «The best and safest solution for the transport of live animals.», «We offer:», «2 drivers per 1 truck» … «Possibility of following whole route», «We transport:», «Cattle», «Goats», «Sheep», «Pigs», alt «Cattle icon» и т. д. Header и footer на этой странице польские: «Strona główna», «Dane kontaktowe».
- Как воспроизвести: `node $Q livestock 1440 cookie "({lang: document.documentElement.lang, text: document.querySelector('.lv-bg').innerText.slice(0, 120)})"`.
- Факт: `lang: "pl"`, текст `.lv-bg` начинается с «Livestock\n\nThe best and safest solution for the transport of live animals.»
- Ожидается: английские фрагменты размечены `lang="en"`: либо `<html lang="en">` плюс `lang="pl"` на контейнерах header/footer, либо `lang="en"` на `.lv-bg`. Либо страница переведена на польский.
- Критерии приёмки: для каждого текстового узла `.lv-bg` ближайший предок с атрибутом `lang` имеет значение `en` (или текст польский и `lang="pl"`). Для header и footer ближайший `lang` равен `pl`.
- Файлы для исправления: `livestock.html`.
- Ограничения/риски: **нужно решение пользователя: какой язык страницы основной** (оставить английский или перевести). Перевод — маркетинговый текст. Пример техничного варианта без нового текста: `lang="en"` на `div.lv-bg` (`livestock.html:28`).

### SEO-05 — Фрагменты вставляют в body лишние title и meta charset

- Страницы: 6 страниц (фрагменты `header.html` и `footer.html`).
- Элемент: `header.html:1–10` и `footer.html:1–13`. Оба фрагмента — полные документы (`<!DOCTYPE html>`, `<html>`, `<head>` с `<meta charset>`, `<title>Luklog</title>`, `<link>`). jQuery `.load()` вставляет их содержимое в `#header`/`#footer`.
- Как воспроизвести: `node $Q index 1440 cookie "({title: document.title, titles: [...document.querySelectorAll('title')].map(t => (t.closest('head') ? 'head:' : 'body:') + t.textContent), metaCharsetInBody: document.querySelectorAll('body meta[charset]').length, linkInBody: [...document.querySelectorAll('body link')].map(l => l.getAttribute('href'))})"` (так же для about, spedycja, livestock, documents, contact).
- Факт (одинаково на 6 страницах): `titles: ["head:Luklog", "body:Luklog", "body:Luklog"]` (на других страницах первый — свой заголовок), `metaCharsetInBody: 2`. В `body` 4 `link rel="stylesheet"`: `css/header.css`, `css/footer.css`, cookieconsent CSS и `https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css` без версии, хотя страницы уже подключают `bootstrap-icons@1.3.0`. `document.title` при этом верный: на всех 6 страницах он берётся из `head`.
- Ожидается: в отрендеренном `body` нет `<title>` и `<meta charset>`. `<link rel="stylesheet">` в body по HTML допустим, это не дефект.
- Критерии приёмки: на 6 страницах `document.querySelectorAll('body title, body meta').length === 0`, `document.title` не изменился, header и footer выглядят так же (сравнение снимков 390/1440).
- Файлы для исправления: `header.html`, `footer.html`. Одна правка затрагивает 6 страниц.
- Ограничения/риски: если убрать из фрагментов `<head>`, `link`/`script` нужно сохранить: footer подключает CookieConsent, header — `css/header.css`. Порядок подключения CSS влияет на каскад: `header.css` сейчас грузится после страничных CSS.

### SEO-06 — privacy-policy.html без favicon

- Страницы: privacy-policy.
- Элемент: `privacy-policy.html:4–11` — в `head` нет `<link rel="icon">`. Остальные 6 страниц используют `media/favicon.webp`, livestock — абсолютный путь `/media/favicon.webp`.
- Как воспроизвести: `node $Q privacy-policy 1440 cookie "[...document.querySelectorAll('link[rel~=icon]')].length"` → смотреть `failedRequests`. `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:8765/favicon.ico`.
- Факт: `value: 0`, `failedRequests: ["404 http://127.0.0.1:8765/favicon.ico"]`, curl отвечает `404`.
- Ожидается: favicon объявлен, как на остальных страницах. Неудачных запросов у страницы нет.
- Критерии приёмки: на privacy-policy.html 1 `link rel~=icon` с `href` на существующий файл (HTTP 200), `failedRequests` пуст.
- Файлы для исправления: `privacy-policy.html`.
- Ограничения/риски: нет.

### SEO-07 — Нет robots.txt, sitemap.xml, canonical и Open Graph

- Страницы: все 7 и корень сайта.
- Элемент: файлов `robots.txt`, `sitemap.xml` в корне нет. На страницах нет `link rel="canonical"` и `meta property="og:*"`.
- Как воспроизвести: `for f in robots.txt sitemap.xml; do curl -s -o /dev/null -w "$f %{http_code}\n" http://127.0.0.1:8765/$f; done`; `node $Q <page> 1440 cookie "({canonical: document.querySelectorAll('link[rel=canonical]').length, og: document.querySelectorAll('meta[property^=\"og:\"]').length})"`.
- Факт: `robots.txt 404`, `sitemap.xml 404`; на всех 7 страницах `canonical: 0`, `og: 0`. В репозитории нет `CNAME`, публичный домен неизвестен.
- Ожидается: `sitemap.xml` со списком 7 страниц по абсолютным URL, `robots.txt` со ссылкой на sitemap, `canonical` на каждой странице. Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) — по решению.
- Критерии приёмки: `robots.txt` и `sitemap.xml` отвечают 200. Sitemap — валидный XML с 7 `<loc>` на продакшен-домене. На каждой странице 1 `canonical` с абсолютным URL этой страницы.
- Файлы для исправления: новые `robots.txt`, `sitemap.xml`, `head` 7 страниц.
- Ограничения/риски: **нужно решение пользователя: продакшен-домен и, для Open Graph, тексты и изображение превью.** Без домена абсолютные URL не составить.

### SEO-08 — Битые подключения скриптов

- Страницы: index, spedycja, contact.
- Элемент: `index.html:151` `<script src="js/scripts.js">`, `spedycja.html:64` `<script src="js/about.js">`, `contact.html:84` `<script src="js/contact.js">`, `contact.html:85` `<script src="https://smtpjs.com/v3/smtp.js">`. Каталога `js/` в репозитории нет. Форма, для которой нужен SMTP.js, закомментирована (`contact.html:58–81`).
- Как воспроизвести: `SCRATCH=/private/tmp/claude-501/s/081452035978/scratchpad node /private/tmp/claude-501/s/081452035978/scratchpad/shot.mjs http://127.0.0.1:8765/<page>.html --widths 1440` → поле `failedRequests`.
- Факт: index `404 /js/scripts.js`; spedycja `404 /js/about.js`; contact `404 /js/contact.js` плюс `net::ERR_BLOCKED_BY_ORB` для smtp.js (curl получает от smtpjs.com 403).
- Ожидается: страница не запрашивает несуществующие ресурсы.
- Критерии приёмки: у index, spedycja и contact `failedRequests` пуст на 390 и 1440 px. Видимый контент и поведение не изменились.
- Файлы для исправления: `index.html`, `spedycja.html`, `contact.html`.
- Ограничения/риски: на контент не влияет, только на консоль и лишние запросы. Убирать smtp.js можно, только пока форма закомментирована. Если форму вернут, понадобится рабочий способ отправки (решение пользователя).

## Находки доступности

### A11Y-01 — Соцссылки в header без доступного имени и с href="#"

- Страницы: 6 страниц, на ширине от 768 px. Ниже 768 px верхняя полоса скрыта (`navbar-expand-md` без кнопки), ссылки не видны и не фокусируются.
- Элемент: `header.html:26–29` `.social-icons a.nav-link[href="#"]`, внутри только `<i class="bi bi-…" aria-hidden="true">` (Facebook, Twitter, Instagram, LinkedIn). Дефект во фрагменте, виден на всех 6 страницах.
- Как воспроизвести: `node $Q index 1440 cookie "document.querySelectorAll('.social-icons a').length" --ax` → в `ax` 4 строки `link "" #`. Клавиатура: на 1440 px с cookie нажать Tab 3–6 раз, фокус на ссылках с пустым именем.
- Факт: 4 ссылки с доступным именем `""` (axe `link-name`, serious, ×4 на 6 страницах при 1440 px). Все 4 ведут на `#`: Enter переходит в начало текущей страницы.
- Ожидается: каждая ссылка имеет имя (например «Facebook») и ведёт на реальный профиль. Если профилей нет, ссылок нет.
- Критерии приёмки: на 6 страницах при 1440 px в AX-дереве нет `link` с пустым именем, и ни у одной ссылки в `.social-icons` нет `href="#"`. Либо блок `.social-icons` удалён.
- Файлы для исправления: `header.html`.
- Ограничения/риски: **нужно решение пользователя: URL профилей или удаление иконок.** Названия сетей — нейтральные технические имена. Удаление блока меняет вид верхней полосы на 6 страницах.

### A11Y-02 — Cookie-баннер закрывает элемент в фокусе

- Страницы: index, about, spedycja, livestock — там баннер появился во всех прогонах. На documents и contact баннер в прогонах не появился (см. отчёт, «Замечены, но не вошли в аудит»). Если его там починят, дефект будет и на этих страницах.
- Элемент: окно CookieConsent `div.cc-window.cc-banner.cc-bottom` (`position: fixed`, низ экрана), создаётся из `footer.html:75–145`. На 390 px оно занимает 390×200 px (23.7% экрана), на 1440 px 1440×82 px (9.1%). Баннер не модальный: Tab уходит в контент страницы, контент под баннер не подкладывается.
- Как воспроизвести: `node $P obscure <outdir>`: чистый профиль, Tab с паузой 900 мс, доля площади элемента в фокусе под `.cc-window`. Вручную: `node $Q index 1440 clean "(() => { const a = document.activeElement, r = a.getBoundingClientRect(), b = document.querySelector('.cc-window').getBoundingClientRect(); return { a: a.textContent.trim(), top: r.top, bottom: r.bottom, bannerTop: b.top }; })()" --tab 16`.
- Факт: элементы, закрытые баннером на 100% (номер нажатия Tab: элемент):
  - index 390: 9 «Livestock» и 11 «Logistyka» (карточки), 14 «Zadzwoń pod numer +48 574 317 777», 15 «+48 574 317 777», 16 «info@luklog.pl». 13 «Otwórz mapę dojazdu do biura» закрыта на 91%.
  - index 1440: 16 «Skontaktuj się» (y=822–870, баннер y=819–901) — [013-index-banner-focus-1440.png](evidence/013-index-banner-focus-1440.png).
  - about 390: 11–13 (три ссылки footer), 10 «Otwórz mapę…» на 43% — [013-about-footer-focus-390.png](evidence/013-about-footer-focus-390.png).
  - spedycja 390: 9–11 (100%), 8 на 49%. livestock 390: 8–10 (100%), 7 на 42%.
  - about, spedycja и livestock на 1440: перекрытий нет.
- Ожидается: элемент в фокусе не закрыт баннером полностью (WCAG 2.2 SC 2.4.11 «Focus Not Obscured»). Лучше, чтобы не был закрыт вообще.
- Критерии приёмки: при `node $P obscure` на index, about, spedycja, livestock (390 и 1440 px, чистый профиль) у каждого шага вне баннера `coveredPct = 0`.
- Файлы для исправления: `footer.html` (инициализация баннера) и/или `css/footer.css` (например, отступ снизу у `body` или `scroll-padding-bottom`, пока баннер виден).
- Ограничения/риски: правка во фрагменте затрагивает 6 страниц. Нельзя менять юридический смысл баннера и набор кнопок.

### A11Y-03 — Cookie-баннер: английский текст, техническое имя диалога, новая вкладка без предупреждения

- Страницы: 6 страниц, где подключён footer (конфигурация баннера одна). Баннер появился в чистом профиле на index, about, spedycja, livestock; на documents и contact в прогонах он не появился (см. A11Y-02).
- Элемент: `footer.html:87–102` — `content` («This website uses cookies to improve your experience.», «Deny», «Allow only essentials», «Allow all», «Learn more») и `messagelink` с `aria-label="learn more about cookies"`, `tabindex="0"`, `target="_blank"`. Окно библиотеки: `role="dialog" aria-label="cookieconsent" aria-describedby="cookieconsent:desc"`, атрибута `lang` нет.
- Как воспроизвести: `node $Q index 390 clean "document.querySelector('.cc-window').outerHTML.slice(0, 600)" --ax`.
- Факт: в AX-дереве `dialog "cookieconsent"`, `link "learn more about cookies"` (имя из `aria-label`, а не из видимого «Learn more»), кнопки `"Deny"`, `"Allow only essentials"`, `"Allow all"`. Язык окна наследуется от `<html lang="pl">`, поэтому английский текст озвучивается польскими правилами. Ссылка открывает privacy-policy.html в новой вкладке, об этом не сообщается.
- Ожидается: язык текста баннера совпадает с разметкой (текст на польском или у окна `lang="en"`). Имя диалога понятно пользователю. Имя ссылки содержит видимый текст (WCAG 2.5.3). Открытие в новой вкладке либо убрано, либо обозначено.
- Критерии приёмки: (1) у `.cc-window` ближайший `lang` совпадает с языком его текста; (2) имя `dialog` в AX-дереве не равно «cookieconsent»; (3) имя ссылки содержит её видимый текст; (4) у ссылки нет `target="_blank"`, либо в имени есть предупреждение о новой вкладке.
- Файлы для исправления: `footer.html`.
- Ограничения/риски: **нужно решение пользователя: перевод и формулировки баннера** (юридический текст согласия), имя диалога, текст предупреждения. Правка затрагивает 6 страниц.

### A11Y-04 — aria-current="page" захардкожен на «Strona główna»

- Страницы: 6 страниц. Верно только на index.
- Элемент: `header.html:44` `<a class="nav-link" aria-current="page" href="index.html">Strona główna</a>`.
- Как воспроизвести: `node $Q about 1440 cookie "[...document.querySelectorAll('[aria-current]')].map(a => a.textContent.trim() + ' -> ' + a.getAttribute('href'))"` (то же для остальных 5 страниц).
- Факт: на всех 6 страницах `["Strona główna -> index.html"]`. На about, documents и contact текущая страница («O Firmie», «Dokumenty», «Kontakt») не отмечена, а скринридер называет «Strona główna» текущей страницей.
- Ожидается: `aria-current="page"` стоит только на ссылке, чей `href` совпадает с текущей страницей. На spedycja и livestock своего пункта в меню нет, там его нет ни у одной ссылки.
- Критерии приёмки: index → только «Strona główna»; about → только «O Firmie»; documents → только «Dokumenty»; contact → только «Kontakt»; spedycja и livestock → 0 элементов с `aria-current`.
- Файлы для исправления: `header.html`. Например, маленький скрипт рядом с уже имеющимся (строки 53–81) по `location.pathname`.
- Ограничения/риски: правка затрагивает 6 страниц. Bootstrap не стилизует `aria-current`, вид не меняется (проверить снимками 390/1440).

### A11Y-05 — Подпись гамбургера на английском

- Страницы: 6 страниц, ширина меньше 992 px (кнопка видна).
- Элемент: `header.html:38–41` `button.navbar-toggler[aria-label="Toggle navigation"]`.
- Как воспроизвести: `node $Q index 390 cookie "document.querySelector('.navbar-toggler').getAttribute('aria-label')" --ax` → `button "Toggle navigation"`.
- Факт: у кнопки английское имя «Toggle navigation», страница польская. Работа кнопки проверена и в порядке (см. «Проверено, дефектов нет», п. 8).
- Ожидается: имя кнопки на языке страницы.
- Критерии приёмки: на 6 страницах имя `button.navbar-toggler` в AX-дереве польское (согласовано с пользователем), `aria-expanded`, `aria-controls` и поведение Enter/Space/Escape не изменились.
- Файлы для исправления: `header.html`.
- Ограничения/риски: **нужно решение пользователя: текст подписи** (вариант: «Menu»). На livestock (английская страница) нужен тот же текст, что и в остальном header (см. SEO-04).

### A11Y-06 — Две nav без различающих имён

- Страницы: 6 страниц.
- Элемент: `header.html:12` `nav.navbar-expand-md` (верхняя полоса: «Masz pytania?», телефон, email, соцсети) и `header.html:35` `nav.navbar-expand-lg` (логотип и меню). У обеих нет `aria-label`/`aria-labelledby`.
- Как воспроизвести: `node $Q index 1440 cookie "[...document.querySelectorAll('nav')].map(n => n.className + ' label=' + n.getAttribute('aria-label'))" --ax` → два `navigation ""`.
- Факт: 2 landmark `navigation` с пустыми именами (axe `landmark-unique` на 6 страницах). Первая содержит не навигацию по сайту, а контакты и соцсети.
- Ожидается: на странице один landmark `navigation` для меню сайта, либо у каждого landmark уникальное имя.
- Критерии приёмки: на 6 страницах в AX-дереве ровно 1 `navigation`, либо все `navigation` имеют попарно различные непустые имена. axe `landmark-unique` не срабатывает.
- Файлы для исправления: `header.html`.
- Ограничения/риски: вариант без нового текста — заменить первый `<nav>` на `<div>`. Стили `.navbar` от тега не зависят, но это нужно проверить снимками 768/1440. Для варианта с именами **нужен текст подписей (решение пользователя).**

### A11Y-07 — Нет ссылки «перейти к содержимому»

- Страницы: 6 страниц.
- Элемент: начало `header.html:11`. Первый фокусируемый элемент — ссылка телефона в верхней полосе (≥768 px) или логотип (<768 px).
- Как воспроизвести: `node $Q index 1440 cookie "document.activeElement.textContent.trim()" --tab 1` → «+48 574 317 777». До кнопки «Skontaktuj się» в hero нужно 12 нажатий Tab, то есть 11 остановок в шапке (2 контакта, 4 соцссылки, логотип, 4 пункта меню). При 390 px — 2 остановки (логотип, гамбургер).
- Факт: механизма пропуска повторяющихся блоков нет (WCAG 2.4.1). Landmarks его не заменяют: на 4 страницах нет `main` (A11Y-18).
- Ожидается: первый Tab фокусирует видимую в фокусе ссылку, ведущую к основному содержимому (`main`).
- Критерии приёмки: на 6 страницах первый Tab фокусирует ссылку с `href="#…"` на `main` или первый заголовок контента. После Enter следующий Tab фокусирует первый интерактивный элемент контента («Skontaktuj się» на index). При фокусе ссылка видна.
- Файлы для исправления: `header.html`, `css/header.css`; плюс `id` у `main` на 6 страницах (зависит от A11Y-16, A11Y-17, A11Y-18).
- Ограничения/риски: **нужно решение пользователя: текст ссылки** (вариант: «Przejdź do treści»).

### A11Y-08 — Логотип-ссылка называется «logo»

- Страницы: 6 страниц.
- Элемент: `header.html:37` `<a class="navbar-brand" href="index.html"><img src="media/logo.webp" alt="logo" …></a>`.
- Как воспроизвести: `node $Q about 1440 cookie "document.querySelector('.navbar-brand img').alt" --ax` → `link "logo" index.html`.
- Факт: имя ссылки на главную — «logo». Оно не говорит ни о бренде, ни о назначении ссылки.
- Ожидается: имя ссылки содержит название компании с логотипа, по желанию и назначение.
- Критерии приёмки: на 6 страницах доступное имя `a.navbar-brand` содержит «Luklog» и не равно «logo».
- Файлы для исправления: `header.html`.
- Ограничения/риски: нейтральный вариант без нового маркетингового текста — `alt="Luklog"` (название на самом логотипе). Формулировка с назначением («Luklog — strona główna») — решение пользователя.

### A11Y-09 — В footer два h1

- Страницы: 6 страниц.
- Элемент: `footer.html:19` `h1.footer-heading.text-uppercase` «Luklog™», `footer.html:23` `h1.footer-heading` «Dane kontaktowe».
- Как воспроизвести: `node $Q <page> 1440 cookie "[...document.querySelectorAll('footer h1')].map(h => h.textContent)"`.
- Факт: на каждой из 6 страниц footer добавляет 2 `h1` к `h1` страницы.
- Ожидается: в footer нет `h1`. Подписи footer — заголовки уровня ниже основного (`h2`) или не заголовки.
- Критерии приёмки: на 6 страницах `document.querySelectorAll('footer h1').length === 0`. Вид footer не изменился: `.footer-heading` задаёт 24px/700, белый цвет; проверить снимками 390/1440.
- Файлы для исправления: `footer.html`.
- Ограничения/риски: стиль задан классом `.footer-heading`, поэтому при `h1`→`h2` размер не меняется. Bootstrap даёт h1–h6 одинаковые `margin-bottom` и `line-height`. Правка затрагивает 6 страниц.

### A11Y-10 — index.html: 4 h1 в контенте

- Страницы: index.
- Элемент: `index.html:29` `h1#welcome-title` «Eksperci w branży logistyki», `:37` `h1.s1-title` «Czym się zajmujemy», `:98` `h1.s3-title` «Jak pracujemy?», `:143` `h1.s1-title` «Luklog to logistyka».
- Как воспроизвести: `node $Q index 1440 cookie "[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => h.tagName + ':' + h.textContent.trim().replace(/\s+/g, ' '))"`.
- Факт: `H1:Eksperci w branży logistyki`, `H1:Czym się zajmujemy`, `H1:Jak pracujemy?`, `H1:Luklog to logistyka`, плюс `H1:Luklog™` и `H1:Dane kontaktowe` из footer. Всего 6 `h1`, других уровней нет.
- Ожидается: один `h1` (заголовок hero), разделы — `h2`.
- Критерии приёмки: в отрендеренном DOM index.html ровно 1 `h1` («Eksperci w branży logistyki»), с учётом A11Y-09. Остальные 3 — `h2`, порядок и тексты те же. Снимки 390/1440 не изменились.
- Файлы для исправления: `index.html`; `css/index.css`, если стили завязаны на тег.
- Ограничения/риски: Bootstrap задаёт `h1` и `h2` разный `font-size` по умолчанию. `.s1-title` и `.s3-title` задают размер сами, но это нужно проверить computed style до/после.

### A11Y-11 — about.html: 3 h1 в контенте

- Страницы: about.
- Элемент: `about.html:30` «O firmie», `:37` «Luklog to logistyka», `:51` «Nasze podejście».
- Как воспроизвести: как в A11Y-10, страница `about`.
- Факт: `H1:O firmie`, `H1:Luklog to logistyka`, `H1:Nasze podejście` + 2 `h1` footer = 5 `h1`.
- Ожидается: один `h1` («O firmie»), остальные `h2`.
- Критерии приёмки: в отрендеренном DOM about.html ровно 1 `h1` (с учётом A11Y-09). Снимки 390/1440 без визуальных изменений.
- Файлы для исправления: `about.html`, при необходимости `css/about.css`.
- Ограничения/риски: как в A11Y-10. `.s1-title` в about.css задаёт размер 40 px (computed), проверить после замены.

### A11Y-12 — spedycja.html: 5 h1 в контенте

- Страницы: spedycja.
- Элемент: `spedycja.html:27` «Spedycja», `:33` «Zapewniamy spedycję», `:42` «Transport towaru», `:47` «Ładunki ADR», `:51` «Masz pytania?».
- Как воспроизвести: как в A11Y-10, страница `spedycja`.
- Факт: 5 `h1` контента + 2 `h1` footer = 7.
- Ожидается: `h1` «Spedycja», «Zapewniamy spedycję» — `h2`, «Transport towaru», «Ładunki ADR», «Masz pytania?» — `h3` (или `h2`), без пропуска уровней.
- Критерии приёмки: ровно 1 `h1`. Уровни идут без пропусков: после `h1` нет `h3` без `h2`. Снимки без изменений.
- Файлы для исправления: `spedycja.html`, при необходимости `css/spedycja.css` (`.s2_text`).
- Ограничения/риски: как в A11Y-10.

### A11Y-13 — documents.html: 2 h1 разделов

- Страницы: documents.
- Элемент: `documents.html:30` «Dokumenty», `:36` «Dokumenty do pobrania».
- Как воспроизвести: как в A11Y-10, страница `documents`.
- Факт: `H1:Dokumenty`, `H1:Dokumenty do pobrania`, `H1:Regon [в ссылке]`, `H1:KRS [в ссылке]`, `H1:Licencje [в ссылке]` + 2 footer = 7 `h1`.
- Ожидается: `h1` «Dokumenty», «Dokumenty do pobrania» — `h2`.
- Критерии приёмки: «Dokumenty do pobrania» — `h2`; вместе с A11Y-09 и A11Y-14 на странице ровно 1 `h1`. Снимки без изменений.
- Файлы для исправления: `documents.html`, при необходимости `css/documents.css`.
- Ограничения/риски: как в A11Y-10.

### A11Y-14 — documents.html: h1 внутри ссылок скачивания

- Страницы: documents.
- Элемент: `documents.html:45`, `:59`, `:73` — `h1.tabs-title` «Regon», «KRS», «Licencje» внутри `a[download]` (строки 42, 56, 70).
- Как воспроизвести: `node $Q documents 1440 cookie "[...document.querySelectorAll('a h1')].map(h => h.textContent + ' in ' + h.closest('a').getAttribute('href'))" --ax`.
- Факт: 3 `h1` внутри ссылок. В AX-дереве ссылки называются «Regon», «KRS», «Licencje», и эти же тексты попадают в список заголовков первого уровня.
- Ожидается: внутри ссылки нет заголовка, текст карточки — обычный текст. Либо заголовок нужного уровня стоит вне ссылки.
- Критерии приёмки: `document.querySelectorAll('a h1, a h2, a h3, a h4, a h5, a h6').length === 0`. Имена 3 ссылок остались «Regon», «KRS», «Licencje» (или начинаются с них). Карточки выглядят так же (`.tabs-title` 24px/600).
- Файлы для исправления: `documents.html`, `css/documents.css`, если `.tabs-title` зависит от тега.
- Ограничения/риски: связано с A11Y-13 и A11Y-22, удобно делать вместе, но проверять отдельно.

### A11Y-15 — contact.html: 2 h1, «Dane kontaktowe» повторяется

- Страницы: contact.
- Элемент: `contact.html:26` «Kontakt», `contact.html:31` `h1.s1-title` «Dane kontaktowe». Footer тоже добавляет `h1` «Dane kontaktowe» (`footer.html:23`). Закомментированная форма (`contact.html:58–81`) не аудировалась, полей ввода на странице нет.
- Как воспроизвести: как в A11Y-10, страница `contact`.
- Факт: `H1:Kontakt`, `H1:Dane kontaktowe`, `H1:Luklog™ [footer]`, `H1:Dane kontaktowe [footer]` — 4 `h1`, два одинаковых.
- Ожидается: один `h1` «Kontakt», раздел — `h2`.
- Критерии приёмки: в отрендеренном DOM contact.html 1 `h1` (с учётом A11Y-09), «Dane kontaktowe» в `main` — `h2`. Снимки без изменений.
- Файлы для исправления: `contact.html`, при необходимости `css/contact.css`.
- Ограничения/риски: как в A11Y-10. Отмечено также в отчёте 011.

### A11Y-16 — spedycja.html: вложенные header и footer

- Страницы: spedycja.
- Элемент: `spedycja.html:20–22` `<header><div id="header"></div></header>` и `spedycja.html:58–60` `<footer><div id="footer"></div></footer>`. В них загружаются фрагменты со своими `<header>` и `<footer>`.
- Как воспроизвести: `node $Q spedycja 1440 cookie "[...document.querySelectorAll('header,nav,main,footer')].map(e => { let d = 0; for (let p = e.parentElement; p; p = p.parentElement) if (p.matches('header,nav,main,footer')) d++; return e.tagName.toLowerCase() + ' depth=' + d; })" --ax`.
- Факт: `header depth=0`, `header depth=1`, `nav depth=2` ×2, `main depth=0`, `footer depth=0`, `footer depth=1`. В AX-дереве 2 `banner` и 2 `contentinfo`. axe: `landmark-banner-is-top-level`, `landmark-contentinfo-is-top-level`, `landmark-no-duplicate-banner`, `landmark-no-duplicate-contentinfo`.
- Ожидается: по одному `header` (banner) и `footer` (contentinfo) верхнего уровня, без вложенности.
- Критерии приёмки: в отрендеренном DOM spedycja.html `header` ×1 и `footer` ×1, оба depth=0. В AX-дереве ровно 1 `banner` и 1 `contentinfo`.
- Файлы для исправления: `spedycja.html` (обёртки строк 20–22 и 58–60 заменить на `div`, как на остальных страницах).
- Ограничения/риски: проверить, что CSS страницы не опирается на `body > header`/`body > footer` (снимки 390/1440).

### A11Y-17 — contact.html: вложенные header и footer

- Страницы: contact.
- Элемент: `contact.html:22` `<header id="header"></header>`, `contact.html:83` `<footer id="footer"></footer>`.
- Как воспроизвести: как в A11Y-16, страница `contact`.
- Факт: `header#header depth=0`, `header depth=1`, `nav depth=2` ×2, `main depth=0`, `footer#footer depth=0`, `footer depth=1`. В AX-дереве 2 `banner` и 2 `contentinfo`. Те же 4 правила axe.
- Ожидается и критерии приёмки: как в A11Y-16, для contact.html.
- Файлы для исправления: `contact.html` (контейнеры `#header`/`#footer` сделать `div`).
- Ограничения/риски: как в A11Y-16.

### A11Y-18 — Нет main на четырёх страницах

- Страницы: index, about, livestock, documents (у spedycja, contact и privacy-policy `main` есть).
- Элемент: контент между `#header` и `#footer`: `index.html:27–149`, `about.html:27–85`, `livestock.html:27–71`, `documents.html:28–84`.
- Как воспроизвести: `node $Q <page> 1440 cookie "document.querySelectorAll('main, [role=main]').length"`.
- Факт: `0` на всех четырёх. axe: `region` (index ×8, about ×5, livestock ×1, documents ×2 — контент вне landmarks), `landmark-one-main` на documents. На index, about и livestock axe `landmark-one-main` не выдал: прогон шёл в чистом профиле, где виден баннер с `role="dialog"`. Ручной подсчёт однозначен.
- Ожидается: ровно один `main` с основным содержимым страницы.
- Критерии приёмки: на каждой из 4 страниц `document.querySelectorAll('main').length === 1`, `main` содержит все `h1`/секции контента и не содержит header и footer. Снимки 390/1440 без изменений.
- Файлы для исправления: `index.html`, `about.html`, `livestock.html`, `documents.html`. Правки однотипные, но в разных файлах, поэтому можно делать по одной странице и проверять каждую отдельно.
- Ограничения/риски: дополнительная обёртка может задеть селекторы вида `body > div` (проверить CSS и снимки).

### A11Y-19 — privacy-policy.html: нет навигации и ссылки на главную

- Страницы: privacy-policy.
- Элемент: `privacy-policy.html:14–16` (header только с `h1`), всё `body`. Общие header и footer не подключены.
- Как воспроизвести: `node $Q privacy-policy 1440 cookie "document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]').length" --tab 1` → `value: 0`; полный обход Tab в `dom013.mjs` даёт сразу `BODY`.
- Факт: на странице 0 фокусируемых элементов и ни одной ссылки. Попасть на неё можно по ссылке «Learn more» баннера (она открывается в новой вкладке), вернуться — только кнопкой браузера.
- Ожидается: на странице есть хотя бы ссылка на главную (или общая навигация), как на остальных страницах (WCAG 3.2.3 и 2.4.5 — согласованность и несколько способов найти страницу).
- Критерии приёмки: на privacy-policy.html есть ссылка с `href` на `index.html`, она достижима первым или вторым нажатием Tab и имеет непустое имя.
- Файлы для исправления: `privacy-policy.html`, `css/privacy-policy.css`.
- Ограничения/риски: **нужно решение пользователя: подключать общий header/footer** (меняет вид страницы, принятой в задании 012) **или добавить одну ссылку.** Текст «Strona główna» уже есть в меню, но страница английская (SEO-03).

### A11Y-20 — privacy-policy.html: email и телефон не ссылки

- Страницы: privacy-policy.
- Элемент: `privacy-policy.html:59–60` `<li>By email: info@luklog.pl</li>`, `<li>By phone: +48 574 317 777</li>`.
- Как воспроизвести: `node $Q privacy-policy 1440 cookie "[...document.querySelectorAll('a[href^=mailto], a[href^=tel]')].length"` → `0`.
- Факт: адрес и номер — обычный текст. На остальных 6 страницах те же контакты — ссылки `mailto:`/`tel:` (`header.html:17,21`, `footer.html:38,42,43`).
- Ожидается: `info@luklog.pl` — ссылка `mailto:info@luklog.pl`, номер — `tel:+48574317777`.
- Критерии приёмки: на странице 1 ссылка `mailto:info@luklog.pl` и 1 ссылка `tel:+48574317777`, видимый текст пунктов не изменился (поэлементное сравнение как в отчёте 012).
- Файлы для исправления: `privacy-policy.html`.
- Ограничения/риски: текст не меняется, только разметка. Отмечено также в отчёте 012.

### A11Y-21 — index.html: бессмысленный alt у декоративных иконок

- Страницы: index.
- Элемент: `index.html:42`, `:48`, `:54`, `:60` — `img.s1-card-image` (`transport.svg`, `spedycja.svg`, `logistyka.svg`, `cow.svg`), у всех `alt="transport"`. Рядом видимые подписи «Transport», «Spedycja», «Logistyka», «Livestock». `index.html:104`, `:110`, `:116`, `:122` — `mail.svg` `alt="mail"`, `droga.svg` `alt="droga"`, `truck.svg` `alt="truck"`, `przesylka.svg` `alt="przesylka"` рядом с текстом шага. `index.html:129` — `pasek.svg` `alt="pasek"` (декоративная полоса этапов).
- Как воспроизвести: `node $Q index 1440 cookie "[...document.querySelectorAll('img')].map(i => i.getAttribute('src') + ' alt=' + i.alt)" --ax` → `image "transport"` ×4, `image "mail"`, `image "droga"`, `image "truck"`, `image "przesylka"`, `image "pasek"`.
- Факт: 9 декоративных изображений озвучиваются как картинки с бессмысленными или неверными подписями: «transport» у иконки коровы, английское «truck» на польской странице.
- Ожидается: у декоративных иконок, смысл которых повторяет соседний текст, `alt=""`, и в AX-дереве их нет.
- Критерии приёмки: у 9 перечисленных `img` атрибут `alt` пустой. В AX-дереве index.html (1440, cookie) нет узлов `image` с именами «transport», «mail», «droga», «truck», «przesylka», «pasek». Снимки без изменений.
- Файлы для исправления: `index.html`.
- Ограничения/риски: если пользователь считает иконки информативными, нужны новые alt-тексты (решение пользователя). Предложенный `alt=""` нового текста не требует.

### A11Y-22 — documents.html: img без alt внутри ссылок скачивания

- Страницы: documents.
- Элемент: `documents.html:48`, `:62`, `:76` — `img.ms-4[src="media/carbon_document-download.svg"]` без атрибута `alt` внутри `a[download]`.
- Как воспроизвести: `node $Q documents 1440 cookie "[...document.querySelectorAll('img:not([alt])')].map(i => i.getAttribute('src') + ' in ' + i.closest('a').getAttribute('href'))" --ax`.
- Факт: 3 изображения без `alt` (axe `image-alt`, critical, ×3 на 390 и 1440). В AX-дереве 3 узла `image ""`. Имена ссылок сейчас берутся из `h1` («Regon», «KRS», «Licencje»), но без `alt` скринридеры могут зачитать имя файла.
- Ожидается: `alt=""`, иконка декоративна, ссылка подписана текстом.
- Критерии приёмки: на documents.html `document.querySelectorAll('img:not([alt])').length === 0`, axe `image-alt` не срабатывает, имена 3 ссылок не изменились.
- Файлы для исправления: `documents.html`.
- Ограничения/риски: нет.

### A11Y-23 — contact.html: иконки-ссылки с неточными именами, карта без rel и предупреждения

- Страницы: contact.
- Элемент: `contact.html:37–39` `<a href="https://maps.app.goo.gl/hHfGeAt7Pdbi1keAA" target="_blank">` с `img alt="Biuro"`; `contact.html:45–47` `<a href="tel:+48574317777" class="black-text">` с `img alt="Kontakt"`.
- Как воспроизвести: `node $Q contact 1440 cookie "[...document.querySelectorAll('.s1-card-contact > a')].map(a => a.getAttribute('href') + ' target=' + a.target + ' rel=' + a.rel)" --ax` → `link "Biuro" https://maps…`, `link "Kontakt" tel:+48574317777`.
- Факт: ссылка «Biuro» открывает Google Maps в новой вкладке, без `rel` и без предупреждения. Ссылка «Kontakt» звонит по телефону. Имена не говорят о действии. Под иконками стоят видимые подписи «Biuro» и «Kontakt», поэтому при чтении подряд они дублируются.
- Ожидается: имена ссылок описывают действие. В footer для тех же действий уже есть тексты «Otwórz mapę dojazdu do biura» и «Zadzwoń pod numer +48 574 317 777» (`footer.html:27,38`). У внешней ссылки `rel="noopener noreferrer"`, как в footer.
- Критерии приёмки: доступное имя ссылки на карту — «Otwórz mapę dojazdu do biura», ссылки `tel:` — «Zadzwoń pod numer +48 574 317 777» (или иное, согласованное с пользователем). У ссылки на карту `rel` содержит `noopener`. Вид карточек не изменился.
- Файлы для исправления: `contact.html`.
- Ограничения/риски: тексты взяты из уже принятого footer, нового текста не нужно. Предупреждение о новой вкладке — как в A11Y-36.

### A11Y-24 — index.html: «Czytaj więcej» на карточках видно только при наведении

- Страницы: index.
- Элемент: `index.html:74`, `:78`, `:84`, `:88` `a.s2-card-more` «Czytaj więcej». `css/index.css:129–135` (`visibility: hidden`) и `:168–172` (`visible` только при `.s2-card-s:hover`).
- Как воспроизвести: `node $Q index 1440 cookie "[...document.querySelectorAll('.s2-card-more')].map(e => getComputedStyle(e).visibility)" --tab 13` → фокус на «Spedycja», все 4 `hidden`. Снимки: [013-index-cards-focus-1440.png](evidence/013-index-cards-focus-1440.png) (фокус с клавиатуры — «Czytaj więcej» нет) и [013-index-cards-hover-1440.png](evidence/013-index-cards-hover-1440.png) (принудительный `:hover` на «Spedycja» — подпись «Czytaj więcej →» видна, а заголовок сдвигается вверх).
- Факт: 4 ссылки не фокусируются и отсутствуют в AX-дереве. При фокусе с клавиатуры и на сенсорных экранах подпись не появляется. Переход доступен через соседнюю ссылку-заголовок с тем же `href`, так что функция не потеряна. Различается только то, что видят мышь и клавиатура.
- Ожидается: то, что показывается при наведении, показывается и при фокусе с клавиатуры (`:focus-within`), либо скрытые дубликаты ссылок убраны.
- Критерии приёмки: при фокусе с клавиатуры на заголовке карточки `.s2-card-more` этой карточки имеет `visibility: visible` (или элементов `.s2-card-more` нет). В AX-дереве нет двух ссылок с одним `href` в одной карточке, если обе видимы.
- Файлы для исправления: `css/index.css`, возможно `index.html`.
- Ограничения/риски: меняется поведение карточек, принятых в задании 006. Нужна сверка снимков с hover/focus на 390 и 1440.

### A11Y-25 — Серый текст в верхней полосе header: 3.65:1

- Страницы: 6 страниц, ширина от 768 px (ниже полоса скрыта).
- Элемент: `header.html:16` `<p>Masz pytania?</p>`, `header.html:20` `<p>lub</p>`. Цвет `.contact-mini { color: #828282 }` в `css/header.css:19–25`, такие же правила продублированы в `css/index.css:19–25` и `css/livestock.css:19–25`. Фон `#f8f9fa` (`bg-light`).
- Как воспроизвести: `node $Q index 1440 cookie "(() => { const p = document.querySelector('.contact-mini p'); return [getComputedStyle(p).color, getComputedStyle(p).fontSize, getComputedStyle(p).fontWeight]; })()"` → `rgb(130, 130, 130)`, `14px`, `500`; фон `rgb(248, 249, 250)`. Снимок [013-header-top-1440.png](evidence/013-header-top-1440.png).
- Факт: контраст 3.65:1 (axe: 3.64) при обычном тексте 14px/500, норма 4.5:1.
- Ожидается: ≥ 4.5:1.
- Критерии приёмки: на 6 страницах при 1440 px computed-контраст «Masz pytania?» и «lub» к фону ≥ 4.5:1. axe `color-contrast` для `.contact-mini p` не срабатывает.
- Файлы для исправления: `css/header.css` и дубли в `css/index.css`, `css/livestock.css` (`header.css` подключается после страничных CSS и перекрывает их при той же специфичности).
- Ограничения/риски: меняется цвет фирменной серой подписи. Оттенок согласовать с пользователем; цвет — не текст, но это визуальное решение. Пример: `#707070` (цвет пунктов меню) даёт 4.70:1 к `#f8f9fa`; `#6c757d` даёт только 4.45:1 и не подходит.

### A11Y-26 — spedycja.html: серый основной текст 3.65:1

- Страницы: spedycja.
- Элемент: `spedycja.html:35`, `:43`, `:48` `p.s1_text` («Nasza firma przygotowała ofertę…», «W ramach usług organizacji…», «Specjalizujemy się w transporcie…»). Цвет `css/spedycja.css:1–5` `.s1_text { color: #828282 }`, фон `#f8f9fa`.
- Как воспроизвести: `node $Q spedycja 1440 cookie "[...document.querySelectorAll('.s1_text')].map(p => getComputedStyle(p).color + ' ' + getComputedStyle(p).fontSize)"` → 3 × `rgb(130, 130, 130) 18px`. Снимок [013-spedycja-text-1440.png](evidence/013-spedycja-text-1440.png).
- Факт: контраст 3.65:1 (axe 3.64) при 18px/400 (обычный текст), норма 4.5:1. Так на 390 и на 1440 px.
- Ожидается: ≥ 4.5:1.
- Критерии приёмки: computed-контраст всех 3 `p.s1_text` к фону ≥ 4.5:1 на 390 и 1440 px. axe `color-contrast` на spedycja.html не срабатывает для `.s1_text`.
- Файлы для исправления: `css/spedycja.css`.
- Ограничения/риски: визуальное решение по оттенку (см. A11Y-25).

### Метод для A11Y-27 — A11Y-32: контраст текста на фото

Сделан снимок экрана с текстом элемента, перекрашенным в `transparent`. Для каждого пикселя под строками текста (по `Range.getClientRects()`) посчитан WCAG-контраст цвета текста к цвету пикселя. В таблицах указаны 5-й перцентиль (p5), медиана и доля пикселей ниже нормы. Норма: 3:1 для крупного текста (≥24 px или ≥18.66 px при жирности ≥700), 4.5:1 для обычного. Команда: `node $P photo <outdir>` (страницы с cookie, viewport 390×844 и 1440×900). Критерий приёмки ниже — p5 ≥ нормы по этому же методу. Это приближённый замер (см. «Не проверено имеющимися средствами»), точного значения для фото не существует.

### A11Y-27 — about.html: h1 «O firmie» на фото при 390 px

- Страницы: about, ширина 390 px (на 1440 px норма выполняется: p5 = 10.15).
- Элемент: `about.html:30` `h1#welcome-title-about` (белый, 48px/700), фон `.welcome-bg-about` из `css/about.css:11–16`: градиент `#003366 → transparent` на 40% ширины поверх `logistyka1.webp`.
- Как воспроизвести: `node $P photo <outdir>` → строка `about 390 #welcome-title-about`.
- Факт: p5 = 2.41:1, медиана 4.18:1, 32% пикселей ниже 3:1, самый светлый фон `#b9bfc2`.
- Ожидается: p5 ≥ 3:1 на 320–430 px. На index для этого уже есть отдельный, более плотный градиент до 575.98 px (`css/index.css:57–60`), там p5 = 7.68.
- Критерии приёмки: по методу выше p5 ≥ 3.0 для «O firmie» на 390 px. Повторный замер на 320 и 430 px тоже ≥ 3.0. На 1440 px вид не изменился.
- Файлы для исправления: `css/about.css`.
- Ограничения/риски: меняется вид hero на телефонах (затемнение фото). Сравнить снимки до/после.

### A11Y-28 — spedycja.html: h1 «Spedycja» на фото при 390 px

- Страницы: spedycja, 390 px (1440 px: p5 = 9.32, норма выполнена).
- Элемент: `spedycja.html:27` `h1#welcome-title-spedycja`, фон `css/spedycja.css:13–18` (градиент на 40% ширины поверх `spedycja1.webp`).
- Как воспроизвести: `node $P photo <outdir>` → `spedycja 390`. Снимок [013-spedycja-hero-390.png](evidence/013-spedycja-hero-390.png): верхняя половина «ycja» лежит на светлой стене склада, нижняя — на оранжевой кабине, начало слова — на градиенте и тёмном контейнере.
- Факт: p5 = 1.33:1, медиана 5.36:1, 47% пикселей ниже 3:1, самый светлый фон `#ebe7e1`.
- Ожидается и критерии приёмки: как в A11Y-27, для «Spedycja» (p5 ≥ 3.0 на 320/390/430 px).
- Файлы для исправления: `css/spedycja.css`.
- Ограничения/риски: как в A11Y-27.

### A11Y-29 — documents.html: h1 «Dokumenty» на фото при 390 px

- Страницы: documents, 390 px (1440 px: p5 = 3.90, норма выполнена с небольшим запасом).
- Элемент: `documents.html:30` `h1#welcome-title`, фон `css/documents.css:24–29` (градиент на 40% поверх `doc.webp`).
- Как воспроизвести: `node $P photo <outdir>` → `documents 390`.
- Факт: p5 = 1.77:1, медиана 6.08:1, 35% пикселей ниже 3:1, самый светлый фон `#d4e7e1`.
- Ожидается и критерии приёмки: как в A11Y-27, для «Dokumenty».
- Файлы для исправления: `css/documents.css`.
- Ограничения/риски: как в A11Y-27.

### A11Y-30 — contact.html: h1 «Kontakt» на фото при 390 px

- Страницы: contact, 390 px (1440 px: p5 = 4.16, норма выполнена).
- Элемент: `contact.html:26` `h1#welcome-title-contact`, фон `css/contact.css:13–18` (градиент на 40% поверх `contact.webp`).
- Как воспроизвести: `node $P photo <outdir>` → `contact 390`. Снимок [013-contact-hero-390.png](evidence/013-contact-hero-390.png): «ntakt» лежит на глянцевом светло-сером корпусе трубки, «Ko» — на градиенте и тёмной части трубки; клавиши телефона правее текста.
- Факт: p5 = 1.51:1, медиана 7.96:1, 36% пикселей ниже 3:1, самый светлый фон `#dfdadc`. В отчёте 011 то же отмечено для 320 px.
- Ожидается и критерии приёмки: как в A11Y-27, для «Kontakt».
- Файлы для исправления: `css/contact.css`.
- Ограничения/риски: как в A11Y-27.

### A11Y-31 — livestock.html: белый текст на фото и на карточках животных

- Страницы: livestock, 390 и 1440 px.
- Элемент: фон `.lv-bg` (`css/livestock.css:27–34`, градиент на 60% поверх `cows.webp`). Карточки `.animal-card` (`css/livestock.css:88–96`, фон `rgba(97, 97, 97, 0.36)` с `backdrop-filter: blur(5px)` поверх фото). Текст `livestock.html:30–62`.
- Как воспроизвести: `node $P photo <outdir>` → строки `livestock`. Снимки [013-livestock-hero-390.png](evidence/013-livestock-hero-390.png) и [013-livestock-hero-1440.png](evidence/013-livestock-hero-1440.png).
- Факт (p5 ниже нормы):

  | Ширина | Элемент | Размер | Норма | p5 | Медиана | Ниже нормы |
  | ---: | --- | --- | ---: | ---: | ---: | ---: |
  | 390 | `h1#lv-title` «Livestock» | 48px/700 | 3 | 2.74 | 5.13 | 12% |
  | 390 | `p#lv-under` «The best and safest solution…» | 18px/400 | 4.5 | 2.05 | 4.07 | 55% |
  | 390 | `li` «Conditioning system» | 20px/250 | 4.5 | 2.10 | 8.10 | 17% |
  | 390 | `li` «Possibility of following whole route» | 20px/250 | 4.5 | 4.42 | 8.83 | 5% |
  | 1440 | `p` «We transport:» | 24px/500 | 3 | 1.51 | 13.70 | 11% |
  | 1440 | `p` «Cattle» (карточка) | 24px/500 | 3 | 2.88 | 4.78 | 7% |
  | 1440 | `p` «Sheep» (карточка) | 24px/500 | 3 | 2.83 | 4.88 | 8% |

  Остальные 23 из 30 замеров (по 15 на ширину) в норме: например, 1440 «Livestock» 6.32, «The best and safest…» 7.41, все 7 пунктов списка ≥ 4.86. Статический подсчёт по `background-color` карточки (без фото) дал бы 1.71:1, но он неверен: фон полупрозрачный.
- Ожидается: p5 ≥ нормы для всех текстов `.lv-bg` на 390 и 1440 px.
- Критерии приёмки: `node $P photo` на livestock не даёт ни одной строки с p5 ниже нормы на 390 и 1440 px.
- Файлы для исправления: `css/livestock.css`.
- Ограничения/риски: страница принята в задании 009. Затемнение фото или карточек меняет её вид, нужно сравнить снимки на 9 ширинах.

### A11Y-32 — index.html: заголовки карточек и «Czytaj więcej» на фото

- Страницы: index.
- Элемент: `index.html:73–88`, `a.s2-card-header` (белый, 48px/700 на 1440, 31.2px/700 на 390) и `a.s2-card-more` (16px/400, видно при hover). Фон `css/index.css:174–188`: градиент снизу `#003366 → transparent` на 40% высоты поверх фото.
- Как воспроизвести: `node $P photo <outdir>` → строки `index … .s2-card-header` и `.s2-card-more (hover)`. Снимок [013-index-cards-focus-1440.png](evidence/013-index-cards-focus-1440.png).
- Факт (p5 ниже нормы):

  | Ширина | Элемент | Норма | p5 | Медиана | Ниже нормы |
  | ---: | --- | ---: | ---: | ---: | ---: |
  | 1440 | «Spedycja» | 3 | 1.83 | 9.27 | 14% |
  | 1440 | «Livestock» | 3 | 2.91 | 10.27 | 6% |
  | 1440 | «Logistyka» | 3 | 2.27 | 3.81 | 29% |
  | 1440 | «Czytaj więcej» (Logistyka, hover) | 4.5 | 3.88 | 4.76 | 35% |
  | 390 | «Czytaj więcej» (Spedycja, hover) | 4.5 | 2.93 | 7.14 | 27% |
  | 390 | «Czytaj więcej» (Logistyka, hover) | 4.5 | 3.75 | 4.59 | 45% |

  В норме: «Transport krajowy» на обеих ширинах (p5 10.57 / 11.14), все 4 заголовка на 390 px (p5 3.11–11.14), «Czytaj więcej» Livestock и Transport krajowy.
- Ожидается и критерии приёмки: `node $P photo` на index не даёт строк `.s2-card-header`/`.s2-card-more` с p5 ниже нормы на 390 и 1440 px.
- Файлы для исправления: `css/index.css`.
- Ограничения/риски: карточки приняты в задании 006. Меняется вид фото.

### A11Y-33 — index.html: слабый индикатор фокуса у «Czytaj więcej»

- Страницы: index.
- Элемент: `index.html:145` `a.btn.btn-outline-primary` «Czytaj więcej». `css/index.css:242–250` меняет только цвета. Фокус рисует Bootstrap 5.0.0-beta2: `outline: 0; box-shadow: 0 0 0 .25rem rgba(13, 110, 253, .5)`.
- Как воспроизвести: `node $P hover <outdir>` → строка `index .btn-outline-primary` (состояния rest/focus). Или Tab до кнопки (`--tab 17` на 1440 cookie) и `getComputedStyle(document.activeElement).boxShadow`.
- Факт: в фокусе меняется только тень: полупрозрачное голубое кольцо 4 px. Смешанный цвет кольца `#82b4fc` на фоне `#f8f9fa` — 2.02:1. Цвет текста и рамки в фокусе не меняются (`#003366`).
- Ожидается: индикатор фокуса контрастирует с соседним фоном не меньше 3:1 (WCAG 1.4.11 для визуальных индикаторов состояния).
- Критерии приёмки: в состоянии `:focus-visible` контраст индикатора (outline или непрозрачного кольца) к `#f8f9fa` ≥ 3:1.
- Файлы для исправления: `css/index.css`.
- Ограничения/риски: другие кнопки проверены и в норме: «Skontaktuj się» в hero index (кольцо `rgba(211,212,213,.5)` на `#003366` — 3.22:1), «Skontaktuj się» на spedycja (фон в фокусе меняется на `#0b5ed7`, белый текст 5.84:1).

### A11Y-34 — about.html: вкладки MDB не работают со стрелками и Space

- Страницы: about.
- Элемент: `about.html:52–62` `ul#ex1[role=tablist]` с тремя `a[role=tab]` («Wspólpraca», «Rozwój», «Etyka»). Скрипт `mdb.min.js` 3.3.0 с CDN (`about.html:15`). В прогонах он загрузился: `typeof mdb === "object"`, failedRequests пуст.
- Как воспроизвести: `node /private/tmp/claude-501/s/081452035978/scratchpad/013-w3/dom013.mjs <outdir> about` → поле `aboutTabs` в `about-cookie-390.json` и `about-cookie-1440.json`. Вручную на 1440 px: Tab до «Wspólpraca», затем → (ArrowRight), Tab, Enter, Tab, Space.
- Факт (одинаково на 390 и 1440):
  - ArrowRight: фокус остаётся на «Wspólpraca», `aria-selected` не меняется.
  - Tab: фокус переходит на «Rozwój». Все 3 вкладки — отдельные остановки Tab, `tabindex` нет ни у одной.
  - Enter на «Rozwój»: `aria-selected="true"` переходит на «Rozwój», панель меняется. Работает.
  - Space на «Etyka»: вкладка не активируется (`aria-selected` остаётся у «Rozwój»).
- Ожидается (шаблон ARIA Tabs): в порядке Tab только активная вкладка (`tabindex="0"`, остальные `-1`). Стрелки ←/→ переключают фокус между вкладками. Enter и Space активируют вкладку.
- Критерии приёмки: (1) из `tablist` в порядке Tab ровно 1 элемент; (2) ArrowRight с «Wspólpraca» переводит фокус на «Rozwój», с «Etyka» — на «Wspólpraca»; (3) Space на вкладке ставит ей `aria-selected="true"` и показывает её `tabpanel`. Проверка тем же `aboutTabs`.
- Файлы для исправления: `about.html` (небольшой скрипт или атрибуты), возможно `css/about.css`.
- Ограничения/риски: MDB с CDN. Если CDN не загрузился, вкладки не переключаются совсем (проверить `failedRequests`). `mdb.min.js` подключён до jQuery. Сейчас это не мешает, но любой новый скрипт должен выполняться после загрузки MDB.

### A11Y-35 — livestock.html: id="lv-head-text" повторяется 6 раз

- Страницы: livestock.
- Элемент: `livestock.html:34`, `:46`, `:50`, `:54`, `:58`, `:62` `p#lv-head-text`.
- Как воспроизвести: `node $Q livestock 1440 cookie "document.querySelectorAll('[id=lv-head-text]').length"` → `6`.
- Факт: `id` неуникален (HTML-валидность; ARIA-ссылки по `id` неоднозначны). Сейчас ни `aria-labelledby`, ни `for` на этот `id` не ссылаются.
- Ожидается: каждый `id` уникален.
- Критерии приёмки: на отрендеренной livestock.html нет повторяющихся `id` (выражение `dupIds` из `combo.js` возвращает `[]`). Снимки 9 ширин без изменений.
- Файлы для исправления: `livestock.html`, `css/livestock.css` (стили на `#lv-head-text` придётся перевести на класс).
- Ограничения/риски: селектор `#lv-head-text` в CSS даёт стили всем 6 абзацам. При замене на класс специфичность падает с 1,0,0 до 0,1,0, поэтому сравнить computed style и снимки.

### A11Y-36 — Ссылка на карту в footer открывается в новой вкладке без предупреждения

- Страницы: 6 страниц.
- Элемент: `footer.html:27` `<a href="https://maps.app.goo.gl/hHfGeAt7Pdbi1keAA" target="_blank" rel="noopener noreferrer" aria-label="Otwórz mapę dojazdu do biura">`.
- Как воспроизвести: `node $Q index 1440 cookie "[...document.querySelectorAll('footer a[target=_blank]')].map(a => a.getAttribute('aria-label'))"`.
- Факт: имя «Otwórz mapę dojazdu do biura» не сообщает, что откроется новая вкладка.
- Ожидается: пользователь заранее знает о новой вкладке (рекомендация WCAG G201, SC 3.2.5 уровня AAA), или ссылка открывается в той же вкладке.
- Критерии приёмки: у ссылки нет `target="_blank"`, либо её доступное имя или видимый текст сообщает о новой вкладке.
- Файлы для исправления: `footer.html`.
- Ограничения/риски: **нужно решение пользователя: текст предупреждения или отказ от новой вкладки.** Низкий приоритет (уровень AAA). Затрагивает 6 страниц.

## Проверено, дефектов нет

По каждому пункту и странице: «ок» — дефектов нет (метод и число в скобках), иначе — ID находок. Ширины 390 и 1440 px, оба состояния cookie, если не указано иное.

| Пункт | index | about | spedycja | livestock | documents | contact | privacy-policy |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1. title | SEO-02, SEO-05 | SEO-02, SEO-05 | SEO-02, SEO-05 | SEO-02, SEO-05 | SEO-02, SEO-05 | SEO-02, SEO-05 | SEO-02 |
| 2. meta description | SEO-01 | SEO-01 | SEO-01 | SEO-01 | SEO-01 | SEO-01 | SEO-01 |
| 3. lang | ок (pl, текст польский) | ок | ок | SEO-04 | ок | ок | SEO-03 |
| 4. Заголовки | A11Y-09, A11Y-10 | A11Y-09, A11Y-11 | A11Y-09, A11Y-12 | A11Y-09 (контент: 1 `h1`, ок) | A11Y-09, A11Y-13, A11Y-14 | A11Y-09, A11Y-15 | ок (1 `h1` + 7 `h2`) |
| 5. Landmarks | A11Y-06, A11Y-07, A11Y-18 | A11Y-06, A11Y-07, A11Y-18 | A11Y-06, A11Y-07, A11Y-16 | A11Y-06, A11Y-07, A11Y-18 | A11Y-06, A11Y-07, A11Y-18 | A11Y-06, A11Y-07, A11Y-17 | A11Y-19 (landmarks ок: header/main/footer по 1) |
| 6. alt | A11Y-08, A11Y-21 | A11Y-08 | A11Y-08 | A11Y-08 (4 иконки ок) | A11Y-08, A11Y-22 | A11Y-08, A11Y-23 | ок (0 `img`) |
| 7. Имена ссылок/кнопок | A11Y-01, A11Y-03, A11Y-04, A11Y-05, A11Y-24, A11Y-36 | A11Y-01, A11Y-03, A11Y-04, A11Y-05, A11Y-36 | A11Y-01, A11Y-03, A11Y-04, A11Y-05, A11Y-36 | A11Y-01, A11Y-03, A11Y-04, A11Y-05, A11Y-36 | A11Y-01, A11Y-03 (когда баннер появится), A11Y-04, A11Y-05, A11Y-36 | A11Y-01, A11Y-03 (когда баннер появится), A11Y-04, A11Y-05, A11Y-23, A11Y-36 | ок (0 ссылок, см. A11Y-19/20) |
| 8. Клавиатура и фокус | A11Y-02, A11Y-33 | A11Y-02, A11Y-34 | A11Y-02 | A11Y-02 | ок (баннер не появился) | ок (баннер не появился) | ок (0 фокусируемых) |
| 9. Контраст | A11Y-25, A11Y-32 | A11Y-25, A11Y-27 | A11Y-25, A11Y-26, A11Y-28 | A11Y-25, A11Y-31 | A11Y-25, A11Y-29 | A11Y-25, A11Y-30 | ок (мин. 11.96:1) |
| 10. Техн. SEO | SEO-07, SEO-08 | SEO-07 | SEO-07, SEO-08 | SEO-07 | SEO-07 | SEO-07, SEO-08 | SEO-06, SEO-07 |

Подробно о том, что проверено и в порядке:

1. **title.** `document.title` на всех 7 страницах берётся из `<title>` в `head`, `<title>` из фрагментов его не перебивают. 7 заголовков попарно различны. Метод: `q013.mjs`, `document.title` и список всех `title` с местом в DOM.
2. **meta viewport** есть на всех 7 страницах (`width=device-width, initial-scale=1…`). Метод: статический разбор и DOM.
3. **lang.** Атрибут есть на всех 7 страницах. На index, about, spedycja, documents и contact основной текст польский, `pl` верный.
4. **Заголовки.** Пропусков уровней нет ни на одной странице: на 6 страницах только `h1`, на privacy-policy `h1` → `h2` ×7. У всех страниц есть `h1` (axe `page-has-heading-one` нарушений не выдал). На livestock в контенте ровно 1 `h1` («Livestock»), лишние только из footer (A11Y-09). Пустых заголовков нет.
5. **Landmarks.** Header-фрагмент даёт 1 `header` и 2 `nav` (вложены в header, A11Y-06). На index, about, livestock и documents `header` и `footer` верхнего уровня по 1. privacy-policy: `header`, `main`, `footer` по 1, вложенности нет.
6. **alt.** Пропущенный `alt` только на documents (A11Y-22): 3 из 24 `img` в отрендеренных страницах (логотип посчитан на каждой из 6 страниц). На livestock 4 иконки животных с `alt` «Cattle icon», «Goats icon», «Sheep icon», «Pigs icon»: язык совпадает с контентом, подпись рядом повторяется. Это избыточно, но не дефект. Растровых изображений-контента в `<img>` нет: фото заданы фоном CSS и смысловой нагрузки не несут.
7. **Имена.** Пустые имена только у 4 соцссылок (A11Y-01, при ≥768 px). У остальных ссылок и кнопок на 6 страницах имена непустые: index 17 из 21 видимого фокусируемого элемента при 1440 px, без соцссылок все. Ссылки-иконки footer имеют `aria-label` («Otwórz mapę dojazdu do biura», «Zadzwoń pod numer +48 574 317 777»). `button.navbar-toggler` назван (A11Y-05 — только язык). «Czytaj więcej» на index в AX-дереве один раз (`about.html#logist`), его цель понятна из раздела «Luklog to logistyka». Остальные 4 скрыты (A11Y-24).
8. **Клавиатура.** Полный обход Tab в 28 прогонах (7 страниц × 2 ширины × 2 состояния cookie) дошёл до `BODY` без ловушек и зацикливания. Положительных `tabindex` нет: единственный `tabindex` — `0` у ссылки баннера. На каждом шаге фокус заметен: ни одного шага без изменения стиля (`noFocusIndicator = 0`). Chrome рисует кольцо `outline: auto` с белой окантовкой, оно видно и на тёмном footer — [013-footer-focus-1440.png](evidence/013-footer-focus-1440.png). У гамбургера свой `outline: 2px solid #003366` (11.96:1). Гамбургер (задание 003) при 390 px на всех 6 страницах: Enter открывает меню (`aria-expanded="true"`, высота меню 148 px), Tab ведёт на «Strona główna», Escape закрывает и возвращает фокус на кнопку, Space открывает и закрывает. Порядок Tab совпадает с визуальным порядком: верхняя полоса → логотип → меню → контент → footer; баннер, если виден, стоит первым.
9. **Контраст (сплошной фон, computed style).** Пары в норме: пункты меню `#707070`/`#f8f9fa` 4.70:1 (через `.navbar-light`, hover `#4e4e4e` 7.88:1, focus 8.32:1); соцыконки 4.70:1 (норма для значков 3:1); телефон и email в шапке `#003366`/`#f8f9fa` 11.96:1; footer `#f8f9fa`/`#003366` 11.96:1, заголовки footer `#fff`/`#003366` 12.61:1; кнопки баннера: «Deny» `#fff`/`#000` 21:1, «Allow …» `#000`/`#f1d600` 14.36:1 (hover `#fffc26` 19.2:1); «Czytaj więcej» `#003366`/`#f8f9fa` 11.96:1 (hover `#fff`/`#003366` 12.61:1, active `#fff`/`#0d6efd` 4.50:1); «Skontaktuj się» hero `#000`/`#f8f9fa` 19.92:1; «Skontaktuj się» spedycja `#fff`/`#003366` 12.61:1 (hover 5.84:1); вкладки about `#003366`/`#f8f9fa` 11.96:1 (hover `#0a58ca` 6.11:1), активная `#495057`/`#fff` 8.18:1; contact `.black-text` 21:1 (hover `#0a58ca` 6.44:1); privacy-policy текст `#333`/`#f8f9fa` 11.99:1, `h2` 11.96:1, `h1` в шапке 12.61:1. Hero index на фото: «Eksperci w branży logistyki» p5 7.68 (390) / 5.11 (1440), подзаголовок p5 10.23 / 11.41. Hero about, spedycja и contact на 1440 px: p5 10.15, 9.32 и 4.16; documents 1440: 3.90. Метод: `dom013.mjs` (пары), `probe013b.mjs hover` (состояния), `probe013b.mjs photo` (фото).
10. **Технический SEO.** HTTP 200 у всех 7 страниц, `header.html`, `footer.html` и трёх PDF; в прогонах ни одного неудачного запроса CSS, шрифтов или изображений. `media/favicon.webp` отвечает 200. Нет `meta name="robots"` с `noindex`, индексации ничего не запрещает.

## Не проверено имеющимися средствами

- **Скринридеры** VoiceOver, NVDA, JAWS и TalkBack не запускались: в headless-среде их нет. Имена и роли взяты из AX-дерева Chrome, а оно может отличаться от того, что озвучит конкретный скринридер (особенно `lang` и `aria-live` баннера).
- **HTML-валидатор.** `vnu`/`html5validator` не установлены. `tidy` 2006 года (`/usr/bin/tidy`) HTML5 (`header`, `main`, `nav`, `section`) не знает и даёт ложные ошибки, поэтому не использовался. Грубые проблемы найдены через python `html.parser` и DOM: дубли `id` (A11Y-35), `title`/`meta` в `body` (SEO-05), вложенные landmarks. Полной валидации нет.
- **Контраст на фото** (A11Y-27…A11Y-32 и «в норме» для hero) — приближённый: пиксели снимка при deviceScaleFactor 1, только на 390 и 1440 px, p5 вместо точной величины. На других ширинах кадрирование фона (`background-size: cover`) другое, и числа будут другими. Для `backdrop-filter` на карточках livestock снимок учитывает размытие так, как его рисует headless Chrome.
- **Индексация и выдача.** Как страницы видят Google и Bing (рендеринг `.load()` поисковым роботом, сниппеты, Search Console), проверить нельзя без публичного домена и доступа к консолям.
- **robots.txt, sitemap.xml, canonical** — без известного домена содержимое предложить нельзя (SEO-07).
- **Lighthouse** не запускался: в окружении нет пакета, и в задании он не требовался.
- **Масштаб 200%, text-spacing (WCAG 1.4.12), forced colors / Windows High Contrast, `prefers-reduced-motion`** не проверялись. Перекомпоновка частично покрыта ширинами 320 и 375 px (горизонтальной прокрутки нет).
- **Другие браузеры.** Safari по умолчанию не переводит фокус Tab на ссылки, Firefox рисует фокус иначе. Проверялся только Chrome.
- **Сенсорный ввод.** Поведение `:hover` карточек на реальном телефоне (A11Y-24) эмуляцией не проверено.
- **Офлайн CDN.** Вкладки about (MDB) и баннер (CookieConsent) зависят от CDN. Поведение при недоступном CDN не проверялось, в прогонах оба загрузились.
- **Формы.** На contact.html форма закомментирована (`contact.html:58–81`): полей ввода нет, подписи полей проверять не на чем. Закомментированный код не аудировался.
- **axe-core 4.10.2** (источник `https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js`, SHA-256 `b511cd9dec01c76f4b2ad1723b66b6db37d4c2eb4ed199076e1829d9ee7b75e3`, файл только в scratchpad) использовался для сверки. Все его нарушения подтверждены ручным замером: `link-name` → A11Y-01; `color-contrast` → A11Y-25/26 (axe 3.64, вручную 3.65); `landmark-unique` → A11Y-06; `region`, `landmark-one-main` → A11Y-18; `image-alt` → A11Y-22; `landmark-*-is-top-level`, `landmark-no-duplicate-*` → A11Y-16/17. На privacy-policy axe нарушений не нашёл; находки SEO-03, SEO-06, A11Y-19 и A11Y-20 получены вручную.
