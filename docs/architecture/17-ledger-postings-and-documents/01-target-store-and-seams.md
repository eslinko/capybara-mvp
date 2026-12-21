# 01 — Склад, действия и детское чтение

**Пакет:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-10T14:43:35Z`  
**Замки интервью:** Q1 · Q2 · Q10

## Что остаётся для родителя

Диалоги действий 1, 2, 3, 4, 6 и 7 из [`USER-MANUAL.md`](../../manuals/USER-MANUAL.md) не меняются. Меняется место, куда действие кладёт результат. Направление денег и то, какой документ при этом пишется, уже заданы в REQ-17 §3.

| Действие | Куда в цели |
|----------|-------------|
| 1 Sweep | проводка `sweep`, ребёнок → родитель |
| 2 Дневные | `allowance` + `allowance_line`, и проводка `daily_payout`, если доплата больше нуля |
| 3 Списание | проводка `pool_charge` на каждого ребёнка |
| 4 Контрольная | `assessment`, и проводка `activity_payout`, если сумма больше нуля |
| 4 и открытый аванс | та же контрольная указывает аванс; следом отдельная `advance_settle` |
| 6 Долг | `debt` + `debt_event`. Проводка только у подтверждённого погашения |
| 7 Аванс | `advance`. Выдача и полный возврат — проводки. Прощение — без проводки |

Скрипт переноса эти действия не переписывает. Шов записи описан здесь, чтобы после удаления старых таблиц родителю было куда писать. Выполняет шов отдельный заход, не `--apply`.

## Склад в цели

Сборщик склада тот же: [`composeJournalStore.js`](../../../packages/core/src/journals/composeJournalStore.js). В боевом режиме без клиента запись закрыта с ошибкой. Этот отказ остаётся.

Имена таблиц: `posting`, `allowance`, `allowance_line`, `assessment`, `debt`, `debt_event`, `debt_sanction_day`, `advance`. Поля — в [`02-logical-schema.md`](./02-logical-schema.md). Отдельной таблицы участников нет: сторона проводки — `memberships.id`, REQ-17 §1.

Пустые таблицы появляются новой SQL-миграцией в `capybara/supabase/migrations/`. Файл `20261127175331_pgdur01_proof_and_journals.sql` эта миграция не переписывает.

Новый анонимный доступ к этим таблицам не добавляется. Хост и скрипт ходят служебной ролью.

## Детский список

REQ-17 §2: список операций ребёнка — чтение `posting` по membership ребёнка и режиму `gfl_reality`. Дневная строка и контрольная без выплаты в список не входят. Подпись подтягивается из документа, на который проводка ссылается.

Представление `v_child_ledger_columns` сохраняет имя. Тело читает `posting` и документы по REQ §2. Второе имя не заводится. `--drop-old` это представление не снимает.

## Граница скрипта и писателей

| Кто | Делает | Не делает |
|-----|--------|-----------|
| SQL-миграция | Пустые таблицы раздела 4 | Не копирует JSON и не удаляет старые журналы |
| Скрипт переноса | Читает JSON, вставляет строки, сверяет счётчики, по отдельной команде удаляет старые таблицы | Не меняет действия и не строит детский список |
| Действия через склад | Пишут проводку и документы | Не копируют JSON и не вызывают `--drop-old` |

Команда `--drop-old` отказывается по блоку «Удаляется» в REQ-17, пока код записи называет одно из трёх имён или `v_child_ledger_columns` на них ссылается. Сама команда — в [`03-migration-cli.md`](./03-migration-cli.md).

## Запись без файла

Это шов LPOST-07. Поле уже есть в REQ-17 §4: срок долга — `debt.due_on`. Новое поле не заводится. Событие — `debt_event` вида `set_due`. Проводки у срока нет. Остаток долга от срока не меняется.

[`debtOverdue.js`](../../../packages/core/src/debt/debtOverdue.js) `appendDueChange` больше не дописывает ndjson. Его вызывают создание долга, если срок задан сразу, и установка срока в [`DebtLedgerAction.js`](../../../packages/core/src/actions/DebtLedgerAction.js). Оба вызова пишут `due_on` и `set_due`.

Без склада журнал на диске не создаётся. Ветки `fs.appendFile` в [`ndjsonLogWriter.js`](../../../packages/core/src/daily-payments/ndjsonLogWriter.js) (`appendDailyPaymentsLog`, `appendTypedLedgerEntries`), [`debtWriter.js`](../../../packages/core/src/debt/debtWriter.js) `appendDebtEvent` и [`advanceWriter.js`](../../../packages/core/src/advance/advanceWriter.js) `appendAdvanceEvent` запись в файл не делают. `prepareJournal` без склада файл долга не переписывает.

Нет клиента базы — отказ с тем же смыслом, что [`FailClosedJournalStore.js`](../../../packages/core/src/journals/FailClosedJournalStore.js), код `EJOURNAL_STORE_REQUIRED`. При подключённом складе запись остаётся в таблицах §4. Диалоги мануала не меняются.

## Чтение из таблиц §4

Это шов LPOST-08. Боевое чтение идёт в таблицы §4, не в три старых журнала и не в ndjson.

Курсор периода — максимальная `allowance_line.day` ребёнка. Сверка дня берёт `actual_raw` той же строки. [`readLastLogDate`](../../../packages/core/src/daily-payments/ndjsonLogReader.js) и [`actualByDayFromJournal`](../../../packages/core/src/daily-payments/ndjsonLogReader.js) больше не вызывают `listActivityPayloads` и не открывают файл дневного журнала.

История долга, проверка нового долга и остаток перед записью читают `debt` и `debt_event`. Остаток считается правилом `projectDebtRemainder` и в колонку не пишется. История аванса читает `advance`: открытый аванс держит выданную сумму, закрытый — ноль.

Запись и чтение `debt_event` для подтверждённого погашения — шов LPOST-15 Soft≠Live. Journal `repay-settled` пишется как kind `repay` (REQ-17 §7.2). Сумма события в `debt_event.amount_raw` та же, что у проводки `debt_repay`. Обратное чтение отдаёт type `repay-settled`. Выписка и remainder читают `amount_raw`. Подробности: [`05-repay-settled-amount-kind-roundtrip.md`](./05-repay-settled-amount-kind-roundtrip.md). Local backfill лежащих строк не заменяет этот шов.

С [`PostgresJournalStore.js`](../../../packages/core/src/journals/PostgresJournalStore.js) снимаются `upsertNormalized`, обёртки `upsertNormalizedActivity` / `upsertNormalizedDebt` / `upsertNormalizedAdvance`, `updateNormalizedColumns` и `_append`. Пока они стоят рядом с `const TABLES = LEGACY_JOURNAL_TABLES`, `--drop-old` отвечает `ELPOST_DROP_OLD_STORE_WRITE_REF`. После снятия `collectLegacyJournalStoreWriteHits` в [`ledgerMigrateDropOld.js`](../../../packages/core/src/journals/ledgerMigrateDropOld.js) возвращает пустой список. Чтения действий не называют `activity_journal_entries`, `debt_journal_entries`, `advance_journal_entries`.

[`remigrateNormalizedRunner.js`](../../../packages/core/src/journals/remigrateNormalizedRunner.js) этот раздел не переписывает: его вызывает только архивная команда. Нет склада — чтение закрывается отказом, файл журнала не открывается. Живой `DROP` этим швом не выполняется.
