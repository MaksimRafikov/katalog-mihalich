# Деплой каталога

Целевой формат: **static export** Next.js (`web/out/`), как у Ellis на shared hosting.

## Временное превью (GitHub Pages)

Как у «За комфортом»: Actions → Pages, без Vercel.

- Workflow: `.github/workflows/deploy-pages.yml`
- URL: https://maksimrafikov.github.io/katalog-mihalich/
- Сборка с `BASE_PATH=/katalog-mihalich` (подпуть project Pages)
- После push в `main` сайт обновляется сам

Локальная проверка той же сборки:

```powershell
cd web
npm ci
$env:MIHALYCH_STATIC_EXPORT = '1'
$env:BASE_PATH = '/katalog-mihalich'
$env:NEXT_PUBLIC_BASE_PATH = '/katalog-mihalich'
npm run build
npx --yes serve out -p 8080
```

## Финальный хостинг заказчика

Черновик URL: `https://katalog.remont-mihalich.ru/` (поле `site.catalogSite`).  
Основной сайт: **Тильда** (`remont-mihalich.ru` / `www` → IP Тильды, сейчас `176.57.66.191`).  
Каталог: **static export** Next.js — это **не** страница и не проект Тильды.

### Важно: Тильда не принимает `web/out/`

На Тильду нельзя загрузить папку `out/` как полноценный каталог (`index.html`, `_next/`, видео).  
Поддомен в Тильде можно привязать только к **другому сайту на Тильде**.

**Рабочая схема:** основной сайт остаётся на Тильде; каталог — на **отдельном** static/shared-хостинге; в DNS правим **только** запись `katalog` (A или CNAME).  
Не меняем NS домена и не трогаем A-записи `@` / `www` (иначе упадёт Тильда).

### Готовность каталога (код)

- 18 опубликованных кейсов с своими обложками; 25 stub — `hidden: true`
- Title без № квартир; slug без номеров домов
- Сборка прода: `MIHALYCH_STATIC_EXPORT=1` **без** `BASE_PATH` → `web/out/`
- Превью GitHub Pages ≠ прод (там другой `BASE_PATH`)

### Что нужно перед стартом

1. Подтвердить имя: `katalog.remont-mihalich.ru`.
2. Аккаунт хостинга под статику (Beget / Timeweb / SprintHost / аналог) — с SSL и поддоменом.
3. Доступ к DNS зоны `remont-mihalich.ru` (регистратор **или** понимание, что DNS на NS Тильды).
4. SFTP или файловый менеджер хостинга.

### Шаг 0 — где править DNS (не ломая Тильду)

Сейчас `katalog.remont-mihalich.ru` **не существует** (NXDOMAIN).  
`remont-mihalich.ru` и `www` смотрят на Тильду.

| Где DNS | Что делать для каталога |
|---------|-------------------------|
| DNS у **регистратора** (`@`/`www` = A на IP Тильды) | Добавить **только** `A katalog → IP хостинга каталога` (или CNAME, если так сказал хостер). `@` и `www` **не трогать**. |
| DNS на **NS Тильды** (`ns1/ns2.tildadns.com`) | В панели Тильды обычно **нет** произвольных A/CNAME на внешний хост (TXT/MX и поддомены под проекты Тильды). Тогда: вернуть зону регистратору, **сохранив** A `@`/`www` = актуальный IP из Тильды (Настройки сайта → Домен), и уже там добавить `katalog`. |

Проверка NS: у регистратора или `Resolve-DnsName remont-mihalich.ru -Type NS`.

### Шаг 1 — хостинг под каталог

1. Открыть shared/static хостинг.
2. Добавить сайт/поддомен `katalog.remont-mihalich.ru`.
3. Записать: **IP** (или hostname для CNAME) и **корень** (часто `public_html`).
4. SSL (Let's Encrypt) включать **после** того, как DNS резолвится на этот хост.

### Шаг 2 — DNS только для поддомена

Пример:

| Тип | Хост | Значение | Действие |
|-----|------|----------|----------|
| A | `katalog` | IP хостинга каталога | **добавить** |
| A | `@` | IP Тильды | **не менять** |
| A | `www` | IP Тильды | **не менять** |

Без wildcard `*.remont-mihalich.ru`.  
Проверка: `katalog` → IP хостинга; `remont-mihalich.ru` → по-прежнему Тильда.

### Шаг 3 — сборка без basePath

```powershell
cd web
npm ci
$env:MIHALYCH_STATIC_EXPORT = '1'
# BASE_PATH / NEXT_PUBLIC_BASE_PATH не задавать
npm run build
Remove-Item Env:MIHALYCH_STATIC_EXPORT
```

Результат: `web/out/` (`index.html`, `_next/`, `cases/`, `brand/`, …).

### Шаг 4 — загрузка

1. SFTP (FileZilla / WinSCP) в корень **поддомена**.
2. Залить **содержимое** `out/` (чтобы был `…/index.html`, не `…/out/index.html`).
3. Не заливать: `inbox/`, `Проекты/`, `node_modules/`, `.env`, исходники репо.
4. Если включён Passenger/PHP — отключить для поддомена.

### Шаг 5 — проверка

- https://katalog.remont-mihalich.ru/
- `/catalog/`, кейс с фото/видео, `/contacts/`
- телефон / WhatsApp / Telegram / ссылка на основной сайт
- SSL ок; основной Тильда-сайт открывается как раньше

### Шаг 6 — ссылка с Тильды

На основном сайте: кнопка/пункт меню «Каталог работ» → `https://katalog.remont-mihalich.ru/`.  
Обычная внешняя ссылка, без загрузки файлов в Тильду.

## Пока не делать

- Менять DNS/NS основного `remont-mihalich.ru` без необходимости.
- Класть на сервер `inbox/`, `Проекты/`, исходники агента.
- Путать GitHub Pages preview с боевой выкладкой на поддомен.
- Пытаться залить `out/` «внутрь» проекта Тильды.
