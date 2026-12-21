# 04 — Запуск, упаковка, проверка, соседство

Этот файл — как скрипт запускается и рядом с чем живёт, не схема базы. Схема — REQ-17 §4 и [`02-logical-schema.md`](./02-logical-schema.md).

**Пакет:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-10T14:43:35Z`  
**Замки интервью:** Q4 · Q5 · Q6 · Q10 · Q11

## Упаковка

Владение файлом в git не равно попаданию в образ.

| Что | Решение |
|-----|---------|
| Скрипт переноса | В git, когда его создадут. Запускается на ноутбуке, где лежат логи |
| NDJSON | Диск оператора `capybara/logs/capybara/`. В образ Railway не входит. Так уже зафиксировано для переноса журнала в пакете 16 |
| Хост, CLI, MCP | Образ как сегодня. Этот фокус образ не пересобирает |
| Строки | Postgres. Не статика и не CDN |

## Окружение

Боевой режим без клиента базы закрывает запись склада: [`composeJournalStore.js`](../../../packages/core/src/journals/composeJournalStore.js). Скрипт переноса обязан остановиться так же, до вставки и до удаления.

Ключ скрипта: `SUPABASE_URL` и непустой `SUPABASE_SECRET_KEY`, иначе `SUPABASE_SERVICE_ROLE_KEY`. Новый скрипт архив REQ §8 не импортирует. Своего имени переменной этот пакет не вводит.

Нет ключа, незнакомое имя ребёнка, адрес вне карты REQ §6 или неизвестный тип — выход с ошибкой, старые таблицы на месте.

## Проверка

| Поверхность | Что доказывает |
|-------------|----------------|
| `--dry-run` на живых файлах и `payload` | Счётчики и список пропусков. Это прогон оператора, не автоматическая выкладка |
| Сверка внутри `--apply` | Число проводок равно числу JSON-событий с переводом по правилам REQ §7 |
| Модульный разбор JSON без базы | Что правило шкалы, ключа и пробного адреса срабатывает на фикстуре. Живую базу не заменяет |
| MCP `payout.daily` persist | Host journal write consumes LPOST-02. Unit `buildLedgerMigratePlan` fixture ≠ MCP persist. Orphan day + owed > 0 is an intentional gate. Batch migrate vs runtime action-2 batch persist (`appendActivityBatch`): [`../15-mcp-live-hardening/05-daily-payout-persist-lpost-plan.md`](../15-mcp-live-hardening/05-daily-payout-persist-lpost-plan.md) · LPOST-14 unit seam. Prior MHARD-13 disposition row: [`../15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) Soft≠Live |
| repay-settled roundtrip | Persist пишет `debt_event.amount_raw` той же суммой, что `posting.debt_repay`. Чтение kind `repay` отдаёт journal type `repay-settled`. Remainder и statement читают `amount_raw`. Unit LPOST-04 posting `debt_repay` ≠ этот roundtrip. Local mock backfill ≠ code fix. Sibling: [`05-repay-settled-amount-kind-roundtrip.md`](./05-repay-settled-amount-kind-roundtrip.md) · LPOST-15 · MHARD-15 Soft≠Live |
| Повторный `--apply` | Вторая строка с тем же ключом не появляется |

Успех модульных тестов сам по себе не означает, что живые таблицы перенесены.

## Соседство

| Пакет | Отношение |
|-------|-----------|
| 01 долг | Формула остатка и виды событий остаются. Хранение переезжает в `debt` и `debt_event` |
| 02 зачёт и аванс | Поведение выплаты и полного возврата остаётся. Хранение переезжает в `assessment`, `advance` и `posting` |
| 12 личность | `memberships` остаётся стороной проводки. Перенос его не переписывает |
| 14 подключение склада | Сборщик склада остаётся. Меняются имена таблиц, в которые он пишет после шва |
| 16 | Целью формы хранения не является. Три таблицы снимает `--drop-old`, блок «Удаляется» в REQ-17 |

## Что остаётся после этого пакета

- Файл SQL-миграции и файл скрипта ещё не созданы.
- Переключение записи действий — вне скрипта, REQ §9. Пока код записи называет три имени из блока «Удаляется», `--drop-old` отказывается.
- Контракт `v_child_ledger_columns` — в [`01-target-store-and-seams.md`](./01-target-store-and-seams.md): имя то же, тело читает `posting`. Пока тело ссылается на три имени, `--drop-old` отказывается.
- Деплой контракта и доэмиссия в новые таблицы не входят.

Наблюдаемость сверх вывода сухого прогона в терминал в этот фокус не входит.
