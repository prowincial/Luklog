# 036 — Главная: «Transport międzynarodowy» вместо «Livestock»

Статус: Принято оркестратором

Отчёт с проверками и снимками: [036-home-international-transport-report.md](036-home-international-transport-report.md).

Решение пользователя от 2026-12-20: направление Livestock больше не нужно на главной. Вместо него — «Transport międzynarodowy» (международные перевозки). Страницы `livestock.html` и `en/livestock.html` остаются в коде без изменений (могут пригодиться), на них просто больше не ведут ссылки с главной.

## Объём

- `index.html` и `en/index.html`, обе версии одинаково:
  - 4-я карточка услуг «Livestock» (иконка `cow.svg`) → «Transport międzynarodowy» / «International transport». Иконку взять из уже имеющихся в `media/` (подходящую по смыслу, например дорога или грузовик). Текст карточки — коротко, по смыслу уже написанного на сайте: на странице «Спедиция» сказано про перевозки «po trasach krajowych i międzynarodowych». Новых фактов, стран, сроков и обещаний не добавлять.
  - Фото-карточка `#s2-card-s4` «Livestock» → «Transport międzynarodowy» / «International transport», ссылка → `spedycja.html` (как у «Transport krajowy»).
- `css/index.css`: фон `#s2-card-s4` → `media/welcome-bg.webp` (сейчас нигде не используется: фура с синим тентом на автостраде) с тем же затемнением, что у соседних карточек.
- Перевод — по [EN-GLOSSARY.md](EN-GLOSSARY.md); новый термин перечислить в отчёте.

## Ограничения

- Менять только `index.html`, `en/index.html`, `css/index.css`. `livestock.html`, `en/livestock.html`, `css/livestock.css`, `media/livestock.webp`, `media/cow.svg` не удалять и не менять.
- Раскладку, размеры карточек и затемнения не менять. Контраст заголовка на новом фото — не хуже, чем у соседних карточек (проверить так же, как в задании 022).
- `welcome-bg.webp` (1688×874, 49 КБ) не пережимать; если на какой-то ширине фото заметно мыльное или кадрируется неудачно — описать в отчёте.

## Готово, когда

- На главной (PL и EN) нет слова «Livestock» и ссылок на `livestock.html`; `livestock.html` и `en/livestock.html` по-прежнему открываются.
- Ширины из `tasks/README.md`: без горизонтальной прокрутки, высота главной не изменилась. Снимки до/после на 390 и 1440 (обе версии).
