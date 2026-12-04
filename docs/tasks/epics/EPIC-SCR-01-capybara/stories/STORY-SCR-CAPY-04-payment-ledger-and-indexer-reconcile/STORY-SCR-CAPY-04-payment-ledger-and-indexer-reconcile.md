# STORY-SCR-CAPY-04 — Журнал-отчёт выплат + сверка через индексатор (Polygonscan)

## Meta
- **Key:** `STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile`
- **Epic:** `EPIC-SCR-01-capybara`
- **Status:** Done (P3 2026-07-01T20:04:01Z)
- **source:** `backlog-stories/capybara/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`
- **Источник:** продакт-интервью 2026-07-01 — [`interview-payment-ledger-reconcile-2026-07-01.md`](../../../../../analysis/interview-payment-ledger-reconcile-2026-07-01.md)
- **Зависит от:** `STORY-SCR-CAPY-02` (action 2: reconcile + payment — переиспользует `reconcileEngine`, NDJSON-лог, `DailyPaymentsAction`); `STORY-SCR-CAPY-03` (`CAPY_MODE` — разделение mock/бой)
- **Execution skill:** `javascript-pro`
- **Decision Ref:** [`backlog-stories/capybara/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../../../../../backlog-stories/capybara/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md) · [`interview-payment-ledger-reconcile-2026-07-01.md`](../../../../../analysis/interview-payment-ledger-reconcile-2026-07-01.md)

## Зачем простыми словами
Родитель платит детям дневную ставку $CAPY. Чтобы не переплатить и уметь отчитаться, нужно (1) **быстро** узнавать, сколько уже реально выплачено ребёнку (включая ручные переводы мимо скрипта), и (2) вести **полный журнал-отчёт** каждой выплаты. Сейчас проверка «сколько выплачено» перечитывает всю сеть за период (~25 000 запросов, 1–2 часа), а локальный журнал беден и почти не используется. Эта story переводит чтение сети на **индексатор Polygonscan** (один запрос, секунды) и превращает журнал в настоящую книгу выплат, разделяя тестовые (mock) и боевые записи.

## Решения интервью (PA 2026-07-01)
- **Источник правды = гибрид:** локальный журнал — основной и подробный; блокчейн (через индексатор) — обязательная сверка для контроля. Причина: **ручные переводы бывают**, журналу одному доверять нельзя.
- **Чтение сети = индексатор Polygonscan API** (метод token transfers по адресу+токену). Не block-scan.
- **Block-scan не удаляем — понижаем до аварийного fallback** при недоступности индексатора.
- **Мок и бой — полностью раздельно:** тестовые прогоны не попадают в боевой журнал.
- **Журнал-отчёт по каждой выплате содержит:** сумма, дата, `txHash`, период `{from,to}` и покрытые дни, адреса `from`/`to`, номер блока, timestamp, кто/как запустил, режим (mock/бой).
- **Бизнес-логика оплаты не меняется:** `owed = Σ max(0, expected_day − actual_day)`, один перевод parent→child на `owed` (из CAPY-02).

## Scope
- **Indexer-клиент** — новый модуль (напр. `lib/capybara/indexer/PolygonscanClient.js`): метод «все `Transfer` токена `$CAPY` с `from=parent`, `to=child`», нормализация в тот же формат событий, что ждёт [`aggregateTransfersByDay`](../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L16) (blockNumber + value + timestamp/день).
- **Wire в reconcile:** [`reconcileEngine.js`](../../../../../../lib/capybara/daily-payments/reconcileEngine.js) читает `actual` через indexer-клиент; при ошибке индексатора → fallback на существующий `capyToken.queryTransfers` (block-scan) с понятным предупреждением в логе.
- **Config:** `POLYGONSCAN_API_KEY` в `capybara.env` (+ `.example`); валидация формы в [`config/build.js`](../../../../../../lib/capybara/config/build.js). Ключ **опционален**: нет ключа → работаем на fallback block-scan с предупреждением.
- **Богатый журнал:** расширить строку `payment` в [`ndjsonLogWriter.js:44-52`](../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js#L44) полями: `period{from,to}`, `days[]`, `from`, `to`, `block`, `timestamp`, `launched_by`, `mode`. Строки `day` сохраняются.
- **Разделение mock/бой:** боевой журнал — `logs/capybara/<wallet>.ndjson`; mock — отдельный файл (напр. `logs/capybara/mock/<wallet>.ndjson`) или не пишется вовсе. `readLastLogDate` для расчёта периода читает **только боевой** журнал.
- **Презентация:** сверка печатается так же (русский + эмодзи), но добавить строку об источнике: `🔎 Источник сверки: Polygonscan` / `⚠️ Индексатор недоступен — сверка через полный скан сети (медленно)`.

## Change propagation (затрагивает Done-стори CAPY-02/03)
| Файл | Что меняется |
|------|--------------|
| [`daily-payments/reconcileEngine.js`](../../../../../../lib/capybara/daily-payments/reconcileEngine.js) | источник `actual` → indexer-клиент + fallback на `queryTransfers` |
| [`daily-payments/ndjsonLogWriter.js`](../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js) | расширенная схема `payment`; путь mock vs бой |
| [`daily-payments/ndjsonLogReader.js`](../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js) | `readLastLogDate` читает только боевой журнал |
| [`actions/DailyPaymentsAction.js`](../../../../../../lib/capybara/actions/DailyPaymentsAction.js) | прокидка `launched_by`/`timestamp`/`period`/`days`/`from`/`to`/`block`; выбор mock/бой канала лога |
| [`config/build.js`](../../../../../../lib/capybara/config/build.js) | `POLYGONSCAN_API_KEY` (опционально) + валидация |
| [`capybara.env.example`](../../../../../../capybara.env.example) | добавить `POLYGONSCAN_API_KEY=` + комментарий |

> 🔑 **Операционная заметка оператору:** после внедрения в **твой** `scripts/capybara.env` добавить `POLYGONSCAN_API_KEY=…` (бесплатный ключ на polygonscan.com). Без ключа сверка работает, но медленно (fallback block-scan). Файл сама не открываю.

## Вне scope
- Смена бизнес-правила оплаты (`owed = недоплата`, один перевод) — остаётся из CAPY-02.
- Собственный индексатор / subgraph (The Graph) — отдельная story, если Polygonscan станет узким местом.
- Инкрементальный скан по «последнему проверенному блоку» — возможная оптимизация поверх fallback, не в этой story.
- Точный binary-search «дата → блок» — остаётся открытым подвопросом CAPY-02 (нужен только для fallback-пути).
- Мультивалютность / несколько токенов — только `$CAPY`.

## Точки в коде (текущее состояние, verified 2026-07-01)
- **Локальный журнал используется только для даты:** [`ndjsonLogReader.js:23`](../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L23) (`readLastLogDate`); как книга выплат не читается.
- **Строка платежа бедна:** [`ndjsonLogWriter.js:44-52`](../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js#L44) — только `paid_total, txHash, confirmed, mock`.
- **Мок и бой в одном файле:** `appendDailyPaymentsLog` пишет оба в `<wallet>.ndjson`.
- **Чтение сети = block-scan:** [`CapyToken.queryTransfers`](../../../../../../lib/capybara/CapyToken.js#L148) → [`logQueryChunks.js:4`](../../../../../../lib/capybara/logQueryChunks.js#L4) (чанк 50 блоков); фильтр `Transfer(from,to)` уже точный ([`CapyToken.js:151`](../../../../../../lib/capybara/CapyToken.js#L151)).
- **Оценка диапазона:** [`dateUtils.js:76-117`](../../../../../../lib/capybara/daily-payments/dateUtils.js#L76) (`estimateFromBlockForUtcDate`/`estimateToBlockForUtcDate`).
- **Indexer-клиента нет.** `POLYGONSCAN_API_KEY` в конфиге нет.

## Acceptance Criteria
- [ ] Сверка `actual_by_day` читается через Polygonscan indexer одним запросом на пару (токен, адрес ребёнка); результат совпадает с block-scan на том же периоде (тест на фикстуре).
- [ ] Индексатор недоступен / нет `POLYGONSCAN_API_KEY` → **fallback** на `queryTransfers` (block-scan) с явным предупреждением в логе; результат корректен.
- [ ] `actual` включает переводы parent→child, сделанные **мимо скрипта** (проверяется на реальном/фикстурном ручном переводе).
- [ ] Боевой журнал `payment` содержит: `paid_total, date, txHash, period{from,to}, days[], from, to, block, timestamp, launched_by, mode`.
- [ ] Mock-прогон **не пишет** в боевой `logs/capybara/<wallet>.ndjson`; `readLastLogDate` не учитывает mock-записи.
- [ ] `POLYGONSCAN_API_KEY` опционален: отсутствие не роняет action 2 (переход на fallback), некорректная форма → понятная ошибка/предупреждение.
- [ ] Бизнес-логика без регрессий: `owed = Σ max(0, expected_day − actual_day)`, один перевод на `owed`, mock уважается (CAPY-02/03 AC зелёные).
- [ ] Покрыто offline-тестами: mock indexer-клиента (успех + ошибка→fallback), расширенная схема журнала, разделение mock/бой; без реальной сети и без `capybara.env`.

## Открытые подвопросы для P1 (не блокеры PA)
- Пагинация Polygonscan (лимит записей на ответ) — как собирать полную историю за период.
- Лаг индексации Polygonscan (несколько блоков) на границе «сегодня» — допустимо ли, или добить block-scan хвоста.
- Ротация/размер боевого журнала при длинной истории (по годам/месяцам).
- Формат `launched_by` (OS-user / env-метка / имя оператора) — что реально полезно для отчёта.

## Парадигма-якорь
[runtime-infrastructure 02](../../../../runtime-infrastructure/02-web3-connection.md) — чтение цепочки; [04](../../../../runtime-infrastructure/04-resilience-rate-limiting.md) — устойчивость/fallback; [05](../../../../runtime-infrastructure/05-config-env-logging.md) — config/env/Logger.
