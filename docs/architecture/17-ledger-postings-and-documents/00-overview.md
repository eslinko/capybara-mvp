# Target technical architecture — Проводки и документы выплат

**UTC:** `2026-12-10T14:43:35Z`  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `17-ledger-postings-and-documents`  
**Mode:** system package (этот обзор + соседи)  
**Packaging pack:** применён к скрипту переноса. Владение файлом в git не равно упаковке в образ хоста: NDJSON остаётся на диске оператора, скрипт запускается на ноутбуке, образ Railway логи не везёт.

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/17-ledger-postings-and-documents.md`](../../requirements/17-ledger-postings-and-documents.md) | REQ-17: смысл проводки и документов, карта семьи, правила переноса |
| Story scope | **none** (0 STORY files в этом прогоне) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-17-ledger-postings-and-documents-2026-12-10.md`](../../analysis/zeya888.target-tech-arch-interview-17-ledger-postings-and-documents-2026-12-10.md) |
| Соседние пакеты | [`../12-postgres-family-identity-and-journals/00-overview.md`](../12-postgres-family-identity-and-journals/00-overview.md) · [`../14-live-journals-supabase-cutover/00-overview.md`](../14-live-journals-supabase-cutover/00-overview.md) · [`../16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../16-journal-normalized-columns-user-bind-remigration/00-overview.md) |
| Поведение действий | [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) · [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) · [`../../manuals/USER-MANUAL.md`](../../manuals/USER-MANUAL.md) |

**Разделение.** REQ-17 остаётся описанием правил: что такое проводка, как читается JSON, какие строки удаляются. Этот пакет — как это садится на склад, ноутбук и хост. Это не новые стори, не пакет очереди и не код.

**Уровень.** Смешанный: продуктовые правила разделов 2–5 и уже названные таблицы, поля и порядок переноса в разделах 4, 6 и 7.

**Зачем.** Родитель продолжает те же действия мануала. Деньги лежат только в проводке. Накопленный JSON переносится один раз. Три таблицы из блока «Удаляется» в REQ-17 снимает `--drop-old`, когда запись уже смотрит в новые таблицы.

## Target technical architecture of the focus

Целая картина, узкий скрипт.

Конечное состояние: действия 1, 2, 3, 4, 6 и 7 пишут `posting` и документы по разделам 3–4 REQ-17. Детский список читает `posting` по разделу 2. Участник — существующая строка `memberships`. Общей таблицы журнала нет.

Скрипт `capybara/scripts/migrate-ledger-from-json.js` (файла ещё нет) только читает JSON и заполняет уже созданные пустые таблицы. Писателей он не переключает. Удаление трёх старых таблиц — вторая команда того же скрипта, и она отказывается работать, пока код записи ещё называет эти таблицы.

```mermaid
flowchart LR
  ndjson["NDJSON_и_payload"]
  migrator["laptop_migrate_CLI"]
  sql["SQL_миграция_пустых_таблиц"]
  pg[(posting_и_документы)]
  old[(три_журнала)]
  actions["действия_1_2_3_4_6_7"]
  store["склад_журнала"]
  mem["memberships"]
  sql --> pg
  ndjson --> migrator
  migrator --> mem
  migrator --> pg
  actions --> store
  store --> pg
  migrator -->|"drop_только_после_шва_записи"| old
```

## Operator locks

| ID | Тема | Решение |
|----|------|---------|
| Q1 | Граница | Целая картина в архитектуре, узкий скрипт. Первая рекомендация «только перенос» переопределена |
| Q2 | Части | Пустые таблицы создаёт SQL-миграция. Скрипт вставляет строки. Склад и отказ без клиента базы остаются текущим швом |
| Q3 | Данные | Поля только из REQ §4. Новых полей нет |
| Q4 | Запуск | Перенос — ручная команда на ноутбуке. Старт хоста этот фокус не меняет |
| Q5 | Владение | Git: миграция и скрипт. Диск оператора: NDJSON. Postgres: строки |
| Q6 | Образ | Логи в образ не входят. Образ из-за переноса не пересобирается |
| Q7 | Отказ | Нет адреса базы или ключа, незнакомое имя, чужой адрес, неизвестный тип — остановка без удаления |
| Q8 | Проверка | Сухой прогон печатает счётчики и причины пропуска в терминал. Тесты разбора JSON живую базу не заменяют |
| Q9 | Удаление | `--apply` заполняет и сверяет. Удаление — отдельная команда и только после того, как запись больше не целится в три старые таблицы |
| Q10 | Соседство | Пакеты 01, 02, 12, 14 остаются про поведение и подключение. Пакет 16 больше не цель формы хранения |
| Q11 | Наблюдаемость | Вне фокуса. Отчёт — вывод сухого прогона |
| Q12 | Семейные данные | Комментарии и хеши в файл репозитория не пишутся |

## Ownership / contracts

| Класс | Владение |
|-------|----------|
| SQL пустых таблиц | Git `capybara/supabase/migrations/`. Файла ещё нет. Этот пакет его не создаёт |
| Строки проводок и документов | Supabase Postgres |
| Скрипт переноса | Git `capybara/scripts/migrate-ledger-from-json.js`. Файла ещё нет. REQ §7.4 |
| NDJSON | Диск оператора `capybara/logs/capybara/`. В образ не входит |
| `memberships` | Уже есть. Перенос читает, строки участников не переписывает |
| Ключ базы | Локальный `.env` для скрипта. Хост — как сегодня |

## Siblings

| Документ | О чём |
|----------|--------|
| [`01-target-store-and-seams.md`](./01-target-store-and-seams.md) | Склад, действия, детское чтение, доверие |
| [`02-logical-schema.md`](./02-logical-schema.md) | Контракт таблиц по REQ §4 |
| [`03-migration-cli.md`](./03-migration-cli.md) | Порядок переноса и отдельное удаление |
| [`04-runtime-packaging-verify-residual.md`](./04-runtime-packaging-verify-residual.md) | Ноутбук, образ, проверка, соседство |
| [`05-repay-settled-amount-kind-roundtrip.md`](./05-repay-settled-amount-kind-roundtrip.md) | Запись суммы `repay-settled`, чтение kind `repay`, remainder · LPOST-15 · не второй REQ |

Related persist follow-on Soft≠Live: [`../15-mcp-live-hardening/05-daily-payout-persist-lpost-plan.md`](../15-mcp-live-hardening/05-daily-payout-persist-lpost-plan.md) · LPOST-14 backlog · не второй REQ.  
Related repay-settled follow-on Soft≠Live: [`05-repay-settled-amount-kind-roundtrip.md`](./05-repay-settled-amount-kind-roundtrip.md) · LPOST-15 / MHARD-15 backlog · не второй REQ.

## Удаляется

Три имени и команда `--drop-old` — блок «Удаляется» в REQ-17. Этот обзор их устройство не описывает. Пакет 16 целью формы хранения не является (Q10). Пакеты 01 и 02 остаются правилами долга, аванса и зачёта. Место хранения — `posting` и документы разделов 3–4.

## Open Unknowns

1. Точная строка команды старта хоста в этом прогоне не перечитывалась. Этот фокус её не меняет.

## Explicit not in this doc

- Новые STORY, pkg, P3 и списки тасков
- Тело SQL-миграции и тело скрипта
- Повторный рассказ, как устроены три удаляемые таблицы: он сведён к блоку «Удаляется» в REQ-17
- Деплой контракта и доэмиссия (действия 51 и 52), REQ §2 и §9
