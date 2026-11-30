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
Основной сайт заказчика на **Тильде** — каталог = static HTML, не страница Тильды.

### Что нужно от заказчика / вас (без смены NS основного домена)

1. **Поддомен** — подтвердить `katalog.remont-mihalich.ru` или другое имя.
2. **Куда грузить файлы** — один из вариантов:
   - SFTP/панель **отдельного хостинга** (Beget, SprintHost, Timeweb…) с привязкой поддомена;
   - либо **файловый хостинг Тильды / внешний диск**, если у аккаунта есть выкладка статики на поддомен (редко; чаще нужен отдельный хостинг).
3. **DNS-запись только для поддомена** (A или CNAME на IP/хост провайдера) — **не** трогать NS/`@` основного `remont-mihalich.ru`.
4. **SSL** на поддомене (Let's Encrypt в панели хостинга).
5. Доступы: SFTP (хост, логин, пароль/ключ, путь корня сайта) **или** панель с файловым менеджером.

### Сборка (корень сайта, без basePath)

```powershell
cd web
npm ci
$env:MIHALYCH_STATIC_EXPORT = '1'
# BASE_PATH / NEXT_PUBLIC_BASE_PATH не задавать
npm run build
Remove-Item Env:MIHALYCH_STATIC_EXPORT
```

Результат: `web/out/` (`index.html`, `_next/`, `cases/`, `brand/`, …).

### Чеклист выкладки

1. Собрать `out/` **без** `BASE_PATH` (см. выше).
2. Создать/подтвердить поддомен + DNS A/CNAME **только** для него + SSL.
3. Загрузить **содержимое** `out/` в корень поддомена (не папку `out` целиком как вложенную).
4. Если на хосте включён Passenger/PHP — отключить для поддомена; для SPA-подобных 404 на прямых URL статики обычно хватает `trailingSlash` + реальных папок `catalog/<slug>/index.html`.
5. По желанию: security headers (X-Frame-Options, CSP) в панели/nginx — в static export Next headers из `next.config.ts` **не** отдаются.
6. Smoke: `/`, `/catalog/`, один кейс с фото/видео, `/contacts/`, 404, телефон/WhatsApp/Telegram, ссылка на `remont-mihalich.ru`.
7. Не выкладывать: `inbox/`, `Проекты/`, `.env`, исходники агента, `node_modules`.

## Пока не делать

- Менять DNS/NS основного `remont-mihalich.ru` без ТЗ заказчика.
- Класть на сервер `inbox/`, `Проекты/`, исходники агента.
- Путать GitHub Pages preview (`BASE_PATH=/katalog-mihalich`) с боевой выкладкой на поддомен.
