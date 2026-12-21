# Глоссарий английской версии (PL → EN)

Создан в задании 029. Задания 030–034 переводят по нему, чтобы термины на страницах совпадали. Если на странице встречается термин, которого здесь нет, исполнитель выбирает перевод сам, пишет его в отчёте и не меняет этот файл: глоссарий дополняет оркестратор после приёмки.

## Общие правила

- Британский вариант английского: *specialise*, *organise*, *speciality*, *programme*. Даты и числа — как в польском тексте.
- Перевод деловой и близкий к оригиналу. Новых фактов, обещаний, цифр и преимуществ не добавлять. Неуклюжие места оригинала переводятся по смыслу, но без «улучшений» содержания.
- Не переводятся: название компании и форма «Luklog sp z o.o.» (как в оригинале), имена людей, адрес (улица, индекс, город), телефон, e-mail, номер NIP, названия файлов документов. Слово «Livestock» на польском сайте уже английское, его оставляем.
- Обращение «Państwo / Państwa» → *you / your*.
- Заголовки в предложном регистре (*What we do*, *Contact details*), а не *Title Case*. Пункты меню на сайте выводятся заглавными через CSS (`text-uppercase`), в разметке они тоже в предложном регистре.
- Разметка, классы, `id` и якоря (`#logist` и т. п.) — те же, что в польской странице. Имена файлов в `/en/` — те же, что в корне (`en/spedycja.html`, а не `en/forwarding.html`): от этого зависит переключатель языка.

## Навигация, шапка и подвал

| Польский | Английский | Где |
| --- | --- | --- |
| Strona główna | Home | меню |
| O Firmie / O firmie / O Nas | About us | меню, заголовки, `<title>` страницы about |
| Usługi | Services | меню, выпадающий пункт со страницами услуг (задание 045); пункты списка — по таблице «Услуги и разделы» |
| Dokumenty | Documents | меню, `<title>` |
| Kontakt | Contact | меню, `<title>` |
| Masz pytania? | Questions? | верхняя полоса шапки |
| lub | or | верхняя полоса шапки |
| Język: polski (скрытая подпись кнопки, рядом флаг) | Language: English | переключатель языка (флаги `media/flag-pl.svg`, `media/flag-gb.svg`) |
| Polski / English | Polski / English | пункты переключателя (каждый на своём языке) |
| Dane kontaktowe | Contact details | подвал, страница контактов |
| Otwórz mapę dojazdu do biura (`aria-label`) | Open the map with directions to the office | подвал |
| Zadzwoń pod numer +48 574 317 777 (`aria-label`) | Call +48 574 317 777 | подвал |
| Tel/Fax, Email | Tel/Fax, Email | подвал (без изменений) |
| Polska (в адресе) | Poland | подвал, контакты (решение пользователя 2026-12-20) |
| NIP: | NIP (Tax ID): | подвал, контакты (решение пользователя 2026-12-20) |
| Regon | REGON | документы, обе версии (решение пользователя 2026-12-20) |
| Toggle navigation (`aria-label` гамбургера) | Toggle navigation | уже английский в обеих шапках |

## Услуги и разделы

| Польский | Английский |
| --- | --- |
| Spedycja | Freight forwarding |
| Zapewniamy spedycję | We provide freight forwarding |
| Transport | Transport |
| Transport krajowy | Domestic transport |
| Transport międzynarodowy | International transport |
| transport drogowy po trasach międzynarodowych | road transport on international routes |
| Transport towaru | Transport of goods |
| Logistyka | Logistics |
| Livestock | Livestock |
| Livestock logistyka | Livestock logistics |
| Ładunki ADR | ADR cargo |
| Luklog to logistyka | Luklog is logistics |
| Czym się zajmujemy | What we do |
| Jak pracujemy? | How do we work? |
| Nasze podejście | Our approach |
| Etyka | Ethics |
| Rozwój | Development |
| Współpraca | Cooperation |
| Dokumenty do pobrania | Documents to download |
| Biuro | Office |

## Кнопки и повторяющиеся фразы

| Польский | Английский |
| --- | --- |
| Skontaktuj się | Contact us |
| Czytaj więcej | Read more |
| Napisz do nas wiadomość | Send us a message |
| Wyślij wiadomość | Send message |
| Jesteśmy na rynku od 2017 roku | We have been on the market since 2017 |
| Eksperci w branży logistyki | Experts in the logistics industry |
| profesjonalne rozwiązania | professional solutions |
| branża logistyczna / branża logistyki | the logistics industry |

## Отдельные термины

| Польский | Английский | Примечание |
| --- | --- | --- |
| ładunek | cargo; *load* — если речь об одной загрузке машины | |
| przesyłka | shipment | |
| towar, towary | goods | |
| zamówienie | order | |
| umowa | contract | |
| łańcuch dostaw | supply chain | |
| przewóz, przewozić | transport, carry | *carriage* не используем |
| przewoźnik | carrier | |
| spedytor | freight forwarder | |
| kontener | container | |
| wielkogabarytowe towary | oversized goods | |
| terminowe doręczenie | on-time delivery | |
| z gwarancją dostarczenia | with guaranteed delivery | |
| atrakcyjne ceny | attractive prices | |
| Unia Europejska | the European Union | |
| przedsiębiorstwo, firma | company | |
| klient | client | |
| automatyczna waga | automatic scale | |

## Контактная форма (задание 040)

Заголовок и кнопка взяты из таблицы выше: «Napisz do nas wiadomość» → *Send us a message*, «Wyślij wiadomość» → *Send message*. Тексты ошибок и статусов лежат в `js/contact-form.js` (словарь `TEXTS`, выбор по `<html lang>`).

| Польский | Английский | Где |
| --- | --- | --- |
| formularz kontaktowy | contact form | форма, политика |
| Odpowiemy na adres e-mail podany w formularzu. | We will reply to the email address you provide. | вступление над формой |
| Imię i nazwisko | Full name | подпись поля |
| Adres e-mail | Email address | подпись поля |
| Telefon (opcjonalnie) | Phone (optional) | подпись поля |
| Wiadomość | Message | подпись поля |
| Nie wypełniaj tego pola | Do not fill in this field | скрытое поле-ловушка (не видно и не озвучивается) |
| Wysyłanie wiadomości… | Sending your message… | статус |
| Dziękujemy! Wiadomość została wysłana. Odpowiemy na podany adres e-mail. | Thank you! Your message has been sent. We will reply to the email address you provided. | статус успеха |
| Nie udało się wysłać wiadomości. Prosimy spróbować ponownie później lub napisać bezpośrednio na adres … | Your message could not be sent. Please try again later or email us directly at … | статус ошибки |
| Formularz jest chwilowo niedostępny. Prosimy napisać bezpośrednio na adres … | The form is temporarily unavailable. Please email us directly at … | адрес Apps Script не задан |
| Prosimy poprawić zaznaczone pola. | Please correct the highlighted fields. | статус при ошибке проверки на сервере |
| Proszę podać … / Proszę wpisać … | Please enter … | ошибки у полей |
| Administratorem danych podanych w formularzu jest … | The controller of the data you provide in this form is … | оговорка RODO под формой |
| Polityka prywatności (w Polityce prywatności) | Privacy Policy (see our Privacy Policy) | ссылка в оговорке |

## Технические соглашения для `/en/*.html`

- `<html lang="en">`; `<title>` и `meta description` (если есть) — перевод польских.
- Пути к общим файлам — через `../`: `../css/…`, `../media/…`, `../docs/…`, `../privacy-policy.html`. Фрагменты грузятся относительными путями `header.html` и `footer.html`: из `/en/` это `en/header.html` и `en/footer.html`.
- Внутренние ссылки — на страницы в той же папке (`contact.html`, `about.html#logist`).
- В `<head>` польской и английской страницы — одинаковые три строки (для главной адреса `https://luklog.pl/` и `https://luklog.pl/en/`):

  ```html
  <link rel="alternate" hreflang="pl" href="https://luklog.pl/about.html">
  <link rel="alternate" hreflang="en" href="https://luklog.pl/en/about.html">
  <link rel="alternate" hreflang="x-default" href="https://luklog.pl/about.html">
  ```

## Страницы услуг (задания 042–044)

Добавлено в задании 042 (`transport-krajowy.html`). Заголовки и подписи, общие для трёх страниц услуг, — в первой таблице; термины перевозок — во второй. Задания 043–044 берут общие строки отсюда без изменений.

| Польский | Английский | Где |
| --- | --- | --- |
| Transport krajowy – Luklog | Domestic transport – Luklog | `<title>` (у страниц услуг формат «Услуга – Luklog») |
| Co obejmuje usługa | What the service includes | заголовок блока с карточками |
| Jak pracujemy? | How do we work? | заголовок блока с фото и шагами (как на главной) |
| Inne usługi | Other services | заголовок блока ссылок внизу |
| Czytaj więcej | Read more | подпись в карточках «Inne usługi» |
| Skontaktuj się | Contact us | кнопки первого экрана и синей полосы |
| Zapytanie | Enquiry | шаг 1 |
| Oferta i dobór pojazdu | Quote and vehicle | шаг 2 |
| Realizacja | Transport | шаг 3 |
| Dostawa | Delivery | шаг 4 |
| Potrzebują Państwo transportu w kraju? | Need transport within Poland? | синяя полоса (krajowy) |
| Prosimy opisać ładunek i trasę – przygotujemy ofertę dopasowaną do Państwa potrzeb. | Tell us about the load and the route, and we will prepare an offer tailored to your needs. | синяя полоса |
| Organizacja i nadzór nad transportem, także ładunków ADR. | Organisation and supervision of transport, including ADR cargo. | карточка «Spedycja» в «Inne usługi» |
| Transport drogowy po trasach międzynarodowych. | Road transport on international routes. | карточка «Transport międzynarodowy» |
| Kontrola logistyki i całego łańcucha dostaw. | Control of logistics and the entire supply chain. | карточка «Logistyka» |
| Przewozy drogowe na terenie Polski. | Road transport within Poland. | карточка «Transport krajowy» (для 043–044) |

| Польский | Английский | Примечание |
| --- | --- | --- |
| ładunki całopojazdowe (FTL) | full truckloads (FTL) | |
| ładunki drobnicowe (LTL) | part loads (LTL) | |
| mniejsze partie towaru | smaller consignments | |
| od drzwi do drzwi | door to door | в заголовке; в тексте — *door-to-door* перед существительным |
| elastyczne terminy | flexible scheduling | |
| pojazd dopasowany do ładunku | the right vehicle for the cargo | |
| rodzaj pojazdu i zabudowy | type of vehicle and body | |
| naczepa | trailer | |
| ciągnik siodłowy z naczepą | tractor unit with a semi-trailer | alt фото |
| przeładunek | reloading | |
| załadunek / rozładunek | loading / unloading | |
| miejsce załadunku i rozładunku | loading and unloading points | |
| dyspozytor | dispatcher | |
| wycena | quote | |
| zlecenie | order | как *zamówienie*; *job* — только в «zakres przewozu» |
| materiały niebezpieczne | dangerous goods | |
| umowa ADR (przepisy umowy europejskiej ADR) | the ADR agreement | |
| na trasach krajowych | on domestic routes | |
| na terenie Polski | within Poland | |
| magazyny i zakłady produkcyjne | warehouses and production plants | |
| regularne dostawy / pojedyncze zlecenia | regular deliveries / one-off orders | |

### 044 — Logistyka

Страница `logistyka.html`. Общие подписи, шаги «Zapytanie» и «Dostawa», текст синей полосы и описания карточек «Inne usługi» взяты из таблиц выше без изменений.

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Logistyka – Luklog | Logistics – Luklog | `<title>` |
| Logistyka | Logistics | `h1` |
| Kontrola nad całym łańcuchem dostaw | Control of the entire supply chain | заголовок вступления |
| kontrola logistyki oraz całego łańcucha dostaw do Państwa przedsiębiorstwa | controlling logistics and the entire supply chain to your company | как в карточке главной (там «łańcuchu» — опечатка оригинала, на новой странице «łańcucha») |
| Szukają Państwo partnera w logistyce? | Looking for a logistics partner? | синяя полоса (logistyka) |
| Plan i oferta | Plan and quote | шаг 2 (logistyka) |
| Koordynacja | Coordination | шаг 3 (logistyka) |
| planowanie przewozów | transport planning | карточка |
| dobór pojazdu i trasy | choosing the vehicle and route | карточка |
| koordynacja terminów | coordinating dates | карточка |
| jeden proces zamiast wielu zleceń | one process instead of many orders | карточка |
| jedna osoba kontaktowa | one contact person / a single contact person | карточка / в тексте |
| informacja w trakcie przewozu | information during transit | карточка |
| środek transportu / środki przewozu | means of transport | |
| nadawca / przewoźnik / odbiorca | sender / carrier / recipient | |
| usługodawca | service provider | |
| stała obsługa przewozów | ongoing transport support | |
| praca administracyjna | administrative work | как на `about.html` («less administrative work») |
| regały z towarem na paletach w hali magazynowej | racks with goods on pallets in a warehouse hall | alt фото; не «nasz magazyn» |

### 043 — Transport międzynarodowy

Страница `transport-miedzynarodowy.html`. Общие подписи — из первой таблицы раздела, без изменений.

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Transport międzynarodowy – Luklog | International transport – Luklog | `<title>` |
| Przewozy drogowe przez granice | Road transport across borders | заголовок вступления |
| Potrzebują Państwo transportu międzynarodowego? | Need international transport? | синяя полоса |
| Ładunki całopojazdowe i drobnicowe | Full truckloads and part loads | карточка (FTL и LTL вместе) |
| Eksport i import | Export and import | карточка |
| Dokumenty przewozowe | Transport documents | карточка |
| międzynarodowy list przewozowy CMR | the CMR consignment note | |
| Odprawa celna | Customs clearance | карточка; «pomagamy zorganizować odprawę celną» → *we help arrange customs clearance* (не «агентство») |
| Planowanie trasy | Route planning | карточка |
| przejścia graniczne | border crossings | |
| czas pracy kierowców | drivers' working hours | |
| poza Unię Europejską | outside the European Union | |
| za granicę / z zagranicy | abroad / from abroad | |
| stałe kierunki eksportowe i importowe | regular export and import routes | |
| jednorazowe zlecenia za granicę | one-off orders abroad | |
| potwierdzenie dostawy | confirmation of delivery | |
| ciężarówka | lorry | alt фото (британский вариант) |

### 047 — Spedycja

Страница `spedycja.html` переделана по шаблону 042. Общие подписи, шаги «Zapytanie» и «Dostawa», текст синей полосы и описания карточек «Inne usługi» — из первой таблицы раздела, без изменений. `h1` «Spedycja / Freight forwarding» и заголовок вступления «Zapewniamy spedycję / We provide freight forwarding» — как раньше (раздел «Услуги и разделы»).

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Spedycja – Luklog | Freight forwarding – Luklog | `<title>` |
| spedycja drogowa | road freight forwarding | `meta description`, keywords |
| organizacja przewozu w imieniu klienta | organising transport on the client's behalf | вступление (что такое спедиция) |
| transport lądowy towarów i kontenerów | land transport of goods and containers | как на прежней странице |
| przewoźnik | carrier | как в 044 |
| opiekun zlecenia | order coordinator | вступление; не «dyspozytor» (dispatcher) |
| Mają Państwo pytania o spedycję? | Questions about freight forwarding? | синяя полоса (прежнее «Masz pytania?» / «Questions?») |
| Oferta i wybór przewoźnika | Quote and carrier | шаг 2 (spedycja) |
| Realizacja i nadzór | Transport and supervision | шаг 3 (spedycja) |
| Wybór przewoźnika i pojazdu | Choosing the carrier and vehicle | карточка |
| Trasy krajowe i międzynarodowe | Domestic and international routes | карточка |
| Towary i kontenery | Goods and containers | карточка |
| Formalności i dokumenty | Paperwork and documents | карточка |
| Nadzór nad przewozem | Supervision of the transport | карточка |
| zlecenia dla przewoźników | orders for carriers | карточка «Formalności i dokumenty» |
| umowa europejska ADR | the European ADR Agreement | карточка «Ładunki ADR» (как на прежней странице) |
| klasa i numer UN | class and UN number | шаг 1, для ładunków ADR |
| bok naczepy z trzema osiami | side of a semi-trailer with three axles | alt фото блока |

### 048 — Заголовки и описания

Заголовки вкладок всех страниц — в формате «Страница – Luklog» (короткое тире). Описания (`meta description`) PL и EN передают одно и то же содержание; длина 120–160 символов. Слово «Livestock» в корне оставлено по общему правилу, поэтому у `livestock.html` заголовок «Livestock – Luklog» и описание на английском (текст страницы английский, SEO-04), а у `en/livestock.html` — «Livestock transport – Luklog».

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Transport, spedycja i logistyka – Luklog | Transport, freight forwarding and logistics – Luklog | `<title>` главной |
| O firmie – Luklog | About us – Luklog | `<title>`; «O Nas» заменено на «O firmie», как в `h1` |
| Livestock – Luklog | Livestock transport – Luklog | `<title>` (корень / `en/`) |
| Dokumenty – Luklog | Documents – Luklog | `<title>` |
| Kontakt – Luklog | Contact – Luklog | `<title>` |
| Polityka prywatności – Luklog | Privacy Policy – Luklog | `<title>` |
| firma transportowo-spedycyjna | transport and freight forwarding company | описание about |
| odprawa celna | customs clearance | описание about (как в 043) |
| informacja z Krajowego Rejestru Sądowego (KRS) | information from the National Court Register (KRS) | описание documents; в PDF — «Informacja odpowiadająca odpisowi aktualnemu» |
| dane z rejestru REGON | REGON data | описание documents |
| licencje transportowe | transport licences | описание documents |
| w formacie PDF | as PDF files (in Polish) | описание documents |
| formularz kontaktowy | contact form | описание contact (как в 040) |
| RODO | the GDPR | описание privacy-policy |
| użytkownicy serwisu luklog.pl | visitors to luklog.pl | политика; в описании EN — «Privacy Policy of luklog.pl» |
| pliki cookie | cookies | описание privacy-policy |
| poza Unię Europejską / do innych państw | beyond the European Union / to other countries | описание главной («within the European Union and beyond») |

### Дополнение 2026-12-20 — карточка «Pakowanie i magazynowanie» на `logistyka.html` (решение пользователя)

| Polski | English | Где |
|---|---|---|
| Pakowanie i magazynowanie | Packing and warehousing | `logistyka.html`, карточка |
| Jeden proces, jedna osoba kontaktowa | One process, one contact person | `logistyka.html`, карточка (объединены две прежние) |

### 049 — O firmie

Страница `about.html` переделана по шаблону страниц услуг. Без изменений взяты: «O firmie / About us», «Luklog to logistyka / Luklog is logistics», «Nasze podejście / Our approach», «Współpraca / Cooperation», «Rozwój / Development», «Etyka / Ethics», «Skontaktuj się / Contact us», «Czytaj więcej / Read more», «Dokumenty do pobrania / Documents to download», текст синей полосы, описания и иконки четырёх карточек услуг, «NIP (Tax ID)», «REGON», «Polska → Poland». Пункты «Etyki» — как на прежней странице (*health and safety*, *use of company property*, *confidentiality*).

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| firma transportowo-spedycyjna | transport and freight forwarding company | первый экран, вступление (как в 048) |
| na rynku od 2017 roku | on the market since 2017 | первый экран |
| przewozy różnych towarów na terenie całej Europy | carries a variety of goods throughout Europe | первый экран, «Współpraca» (как на прежней странице) |
| od pakowania przez magazynowanie po procedury celne | from packing through warehousing to customs procedures | вступление (как на прежней странице) |
| zmniejszyć obciążenie po Państwa stronie | reduce the burden on your side | вступление |
| uzgodnione terminy | the agreed dates | вступление; вместо прежних «najkrótsze terminy / shortest deadlines» |
| Dlaczego warto z nami współpracować | Why work with us | заголовок блока карточек |
| wygoda (прежнее «ergonomiczność») | convenience | вводная фраза блока, как на прежней EN-странице |
| pewność dostaw | reliable deliveries | вводная фраза и карточка |
| Pomoc na każdym etapie | Help at every stage | карточка |
| Wsparcie w odprawie celnej | Support with customs clearance | карточка; «ograniczamy ryzyko opóźnień» → *reduces the risk of delays* |
| Mniej pracy administracyjnej | Less administrative work | карточка (как в 044) |
| Wygodna współpraca | Convenient cooperation | карточка |
| Reagujemy na potrzeby klientów | Responding to clients’ needs | карточка |
| W codziennej pracy kierujemy się trzema zasadami. | Three principles guide our everyday work. | «Nasze podejście» |
| Nasze zasady etyczne dotyczą: | Our ethical principles cover: | карточка «Etyka» |
| Nasze usługi | Our services | заголовок блока четырёх карточек-ссылок (на страницах услуг — «Inne usługi / Other services») |
| Chcą Państwo z nami współpracować? | Would you like to work with us? | синяя полоса (about) |
| Dane firmy | Company details | заголовок блока |
| Nazwa | Company name | `<dt>` |
| Adres | Address | `<dt>` |
| KRS | KRS | `<dt>`; номер в Krajowym Rejestrze Sądowym, в тексте — *National Court Register (KRS)* |
| dokumenty rejestrowe firmy | the company’s registration documents | текст блока «Dane firmy» |
| w formacie PDF | as PDF files (in Polish) | как в 048 |
| mężczyzna w garniturze poprawia krawat | a man in a suit adjusting his tie | alt фото; не «nasz pracownik» |

### 052 — Dokumenty

Страница `documents.html` переделана по шаблону страниц услуг. Без изменений взяты: «Dokumenty / Documents», «Dokumenty do pobrania / Documents to download», «Przedstawiamy dokumentację dotyczącą naszej firmy. / We present the documentation concerning our company.» (как в 033), «Skontaktuj się / Contact us», блок «Dane firmy / Company details» с подписями `<dt>` (как в 049), «REGON» заглавными. Номера и сроки лицензии на странице не указываются.

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Dokumenty rejestrowe LUKLOG Sp. z o.o. oraz licencja transportowa do pobrania w formacie PDF. | Registration documents of LUKLOG Sp. z o.o. and our transport licence, available to download as PDF files. | первый экран |
| Wszystkie pliki są w formacie PDF. | All files are PDF documents in Polish. | вводная фраза; в EN — видимая пометка о языке |
| Informacja z KRS | Information from the KRS | заголовок карточки |
| Informacja odpowiadająca odpisowi aktualnemu z Rejestru Przedsiębiorców Krajowego Rejestru Sądowego. | Information corresponding to the current extract from the Register of Entrepreneurs of the National Court Register (KRS). | карточка KRS (по заголовку PDF) |
| Dane z rejestru REGON | REGON data | заголовок карточки (как в 048) |
| Główny Urząd Statystyczny (GUS) | Statistics Poland (GUS) | карточка REGON |
| Licencja transportowa | Transport licence | заголовок карточки; единственное число, без номера и дат |
| Dokument uprawniający do wykonywania zarobkowego przewozu drogowego rzeczy. | A document authorising the commercial carriage of goods by road. | карточка лицензии |
| Pobierz PDF | Download PDF | кнопка в карточке; размер файла в скобках: «(41 KB)», «(6,8 MB)» / «(6.8 MB)» — десятичные единицы, в PL запятая |
| (скрытая часть имени ссылки) «: <название документа>» | «: <document title>, in Polish» | `visually-hidden`; у ссылок в EN `hreflang="pl"` |
| Mają Państwo pytania? | Do you have any questions? | синяя полоса (documents) |
| Prosimy o kontakt – chętnie odpowiemy na pytania dotyczące naszej firmy i współpracy. | Get in touch – we will be happy to answer questions about our company and working with us. | синяя полоса (documents) |
| Podstawowe dane rejestrowe naszej spółki. Pełne informacje znajdą Państwo w dokumentach powyżej. | The main registration details of our company. You will find full information in the documents above. | текст блока «Dane firmy» на documents |
| Więcej o firmie | More about the company | ссылка на `about.html` в блоке «Dane firmy» |

### 050 — Главная

Главная (`index.html`) переделана в фирменном стиле. Без изменений взяты: «Eksperci w branży logistyki / Experts in the logistics industry», «Jesteśmy na rynku od 2017 roku / We have been on the market since 2017», «Czym się zajmujemy / What we do», «Proponujemy profesjonalne rozwiązania w branży logistyki / We offer professional solutions in the logistics industry», «Jak pracujemy? / How do we work?» с вводной фразой и четырьмя шагами (как в 029), «Luklog to logistyka / Luklog is logistics», «Skontaktuj się / Contact us», «Czytaj więcej / Read more», «Nasze usługi / Our services», «O firmie / About us», описания и иконки четырёх карточек услуг, синяя полоса из 049.

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Zajmujemy się spedycją, transportem krajowym i międzynarodowym oraz logistyką. | We provide freight forwarding, domestic and international transport, and logistics. | подзаголовок первого экрана (после «Jesteśmy na rynku od 2017 roku.») |
| Przewozimy ładunki na terenie Unii Europejskiej i innych państw na całym świecie. | We carry cargo within the European Union and to other countries around the world. | вводная фраза «Czym się zajmujemy» (прежний текст карточки «Transport», как в 029) |
| dbając o terminowe doręczenie oraz atrakcyjne ceny | with attention to on-time delivery and attractive prices | «Luklog to logistyka»; вместо прежнего «gwarantując… / guaranteeing…» |
| samochód ciężarowy z logo Luklog na placu przed budynkiem, zdjęcie czarno-białe | a lorry with the Luklog logo in a yard in front of a building, black-and-white photo | alt фото `home-luklog.webp` |

### 051 — Kontakt

Страница `contact.html` переделана в фирменном стиле. Без изменений взяты: «Kontakt / Contact», «Dane kontaktowe / Contact details», «Serdecznie zapraszamy do kontaktu. Jesteśmy do Państwa dyspozycji. / You are warmly welcome to contact us. We are at your disposal.» (теперь подзаголовок первого экрана, как в 034), «Biuro / Office», «Tel/Fax», «Polska → Poland», «Otwórz mapę dojazdu do biura / Open the map with directions to the office» (теперь видимый текст ссылки, раньше `alt`), «Napisz do nas wiadomość / Send us a message» (заголовок формы и кнопка первого экрана), тексты формы из 040, блок «Dane firmy / Company details» с текстом и ссылкой из 049 (без строки «Adres»: адрес стоит в карточке «Biuro» рядом).

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| E-mail | Email | заголовок карточки (в EN — как в подвале и в 040) |
| (otwiera się w nowej karcie) | (opens in a new tab) | `visually-hidden`, конец имени ссылки на карту (`target="_blank"`) |

### 057 — Новогодний режим

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Tryb świąteczny | Holiday mode | переключатель в шапке: `visually-hidden` имя кнопки и `title` |
| Tryb świąteczny – bez padającego śniegu, bo w systemie ograniczono animacje | Holiday mode – no falling snow, because your system is set to reduce motion | `title` переключателя (`data-reduced-title`), когда режим включён, а в системе включено «уменьшение движения» |

### 058 — Политика конфиденциальности: выбор новогоднего режима

Новый текст в конце раздела 6 «Pliki cookie / Cookies» обеих политик. Название переключателя — как в 057.

| Польский | Английский | Где / примечание |
| --- | --- | --- |
| Data ostatniej aktualizacji: 21 grudnia 2026 r. | Last updated: 21 December 2026. | дата политики |
| pamięć przeglądarki (`localStorage`) | your browser’s local storage (`localStorage`) | раздел 6 |
| tryb świąteczny (świąteczne logo i padający śnieg) | the holiday mode (the holiday logo and falling snow) | раздел 6; «Tryb świąteczny / Holiday mode» в кавычках — имя переключателя |
| przełącznik „Tryb świąteczny” w nagłówku strony | the “Holiday mode” switch in the page header | раздел 6 |
| sezon świąteczny od 1 grudnia do 31 stycznia albo pozostała część roku | the holiday season from 1 December to 31 January, or the rest of the year | раздел 6, «okres / period», к которому относится выбор |
| jest pomijany i nadpisywany przy kolejnym użyciu przełącznika | is ignored and overwritten the next time you use the switch | раздел 6 |
| nie jest przesyłana na serwer i nie służy do identyfikacji Państwa | is not sent to the server and is not used to identify you | раздел 6 |
| niezbędne do działania funkcji, o którą Państwo proszą | strictly necessary for the function you ask for | раздел 6; «niezbędne / strictly necessary» — как у cookie выше |
| zgodnie z przepisami Prawa komunikacji elektronicznej nie wymaga zgody | under the Polish Electronic Communications Law it does not require your consent | раздел 6; без номера статьи, как в разделе 2 |
| usuwając dane tej strony w ustawieniach przeglądarki | by clearing this website’s data in your browser settings | раздел 6 |
| tryb świąteczny będzie włączany i wyłączany automatycznie według daty | the holiday mode will switch on and off automatically by date | раздел 6 |
