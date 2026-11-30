# Каталог «Михалыч» — status

Next.js static catalog (Ellis-shaped) + content discipline from За Комфортом. Brand: Михалыч.

## Handoff

- **Фаза сейчас:** кейсы в каталоге; сверху полные с cover/gallery
- **Сделано:**
  - Полный: `limonariy` (ЖК Лимонарий — 115 м², cover + oblojka + gallery 01–08 + after.mp4)
  - Полный: `imperial` (ЖК Империал — cover + oblojka + gallery 01–16 + after.mp4)
  - Полные: `nesterovsky`, `senator`, `kvartal-entuziastov`, `novoselov`, `gran-familia`, `internatsionalnaya`, `chernikovka-stalinka` (title **ул. Ульяновых**)
  - Video-only (hidden): `petropavlovsky`, `cottage`, `cottage-large`, `senator-alt`, …
  - Черновики «только до» (hidden): `yarkiy`, `pushkina`, `grani` (published now), `marmyleva`, `nagaevsky-park`, `cottage-december`
  - Prod prep: 25 stub cases `hidden: true`; titles без № кв.; slug без номеров домов; фильтр ЖК/площади только по published
  - Каталог: превью = `oblojka.webp` из **Обложка** (без медведя); страница кейса: hero = `cover.webp` из **Главное** (медведь ок)
  - Порядок медиа: `gallery` → `videos` → `galleryBefore`
  - Правила: `.cursor/rules/case-cover-images.mdc`, `.cursor/rules/case-titles-meta.mdc`, `.cursor/rules/case-gallery-before.mdc`
- **Отложено:** смена CSS героя (contain / сплит) — только по явному ТЗ
- **Не делать:** коммитить `Проекты/`; деплой без поддомена; портретный cover «как есть»; м² в title/превью; медведь в сетке каталога; дубль complex в подписи карточки; цены в summary
- **Следующий шаг:** поддомен `katalog.remont-mihalich.ru` + доступы хостинга

### kvartal-entuziastov (готово)

- Title **ЖК Квартал энтузиастов** · apartment · area 45
- `oblojka.webp` 1600×1200 ← `обложка.png`; `cover.webp` 3840×1366 ← Главное `-2.png`
- gallery 01–07; `after.mp4` (+ poster cover); без `galleryBefore`
- Summary: вторичка, «стандарт» под сдачу, ~45 м², ~50 раб. дней (без цены)
