# Три представления выписки

- **Тип:** analysis · контракт полей · представления созданы в `20261211203000_drop_v_child_ledger_columns.sql`
- **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата:** 2026-12-11
- **Образец строк:** [`tristan-statement-2026-11-ndjson-soft-2026-12-04.md`](tristan-statement-2026-11-ndjson-soft-2026-12-04.md)
- **Остаток долга:** [`../../packages/core/src/debt/debtProjection.js`](../../packages/core/src/debt/debtProjection.js) `projectDebtRemainder`
- **Остаток аванса:** [`../../packages/core/src/advance/advanceProjection.js`](../../packages/core/src/advance/advanceProjection.js) `projectAdvanceRemainder`
- **Таблицы:** [`../../supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql`](../../supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql)

`v_child_ledger_columns` снят, а `v_statement_movement`, `v_statement_debt` и `v_statement_advance` созданы в [`../../supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql`](../../supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql).

Период выписки (1–30 ноября) в представления не зашит. Отбор дат делает запрос снаружи. Сводка «всего» тоже снаружи.

У каждого представления есть `child_membership_id` (ребёнок, `memberships.id`) и `mode` (`mock` или `gfl_reality`). Образец ноября — `gfl_reality` и ребёнок Тристан.

Человеческая сумма — текст с точкой и восемью знаками, как `posting.amount_human`: сырое `22200000000` это `222.00000000`. Пробелы и запятая в выписке (`9 438,89`) — показ этого поля, не второе хранение. Сырое поле рядом называется `*_raw` и хранит целое минимальных единиц. У $CAPY восемь знаков, [`LOGGING.md`](../LOGGING.md).

Дата — календарный день `(timestamptz at time zone 'Europe/Tallinn')::date`. В выписке он показан как `09.11`.

---

## v_statement_movement

Одна строка — одна `posting`, у которой ребёнок стоит в `from_membership_id` или в `to_membership_id`.

| Поле | Откуда |
|---|---|
| `child_membership_id` | membership ребёнка на одной из сторон проводки |
| `mode` | `posting.mode` |
| `posted_on` | день `posting.posted_at` в Europe/Tallinn |
| `purpose` | `posting.purpose` |
| `detail` | назначение, см. ниже |
| `inflow_raw`, `inflow_human` | `posting.amount_raw` / `amount_human`, когда ребёнок получатель; иначе пусто |
| `outflow_raw`, `outflow_human` | та же сумма, когда ребёнок отправитель; иначе пусто |
| `status` | `posting.status`: `posted` или `failed` |
| `tx_hash` | `posting.tx_hash`, хеш целиком |
| `posting_id` | `posting.id` |
| `advance_id` | `assessment.advance_id`, только у `activity_payout`; иначе пусто |

`purpose` и подпись раздела «Движение по счёту»:

| `purpose` | Подпись образца | Приход или расход |
|---|---|---|
| `activity_payout` | Учебная выплата | приход |
| `daily_payout` | Дневная выплата | приход |
| `advance_issue` | Получение аванса | приход |
| `debt_repay` | Погашение долга | расход |
| `pool_charge` | Списание | расход |
| `sweep` | в ноябрьском образце строки нет | расход |
| `advance_settle` | в ноябрьском образце строки нет | расход |

Фраза образца «Запись журнала» полем не является. В колонке «Статус по журналу» лежит `status`.

`detail`:

- `daily_payout` — `allowance.period_from`, пробел, тире, пробел, `allowance.period_to`. Связь `allowance.posting_id = posting.id`.
- `activity_payout` — `assessment.subject`, ` · `, `assessment.activity_type`, ` · `, `assessment.score`. Связь `assessment.posting_id = posting.id`.
- `debt_repay` — `debt_event.debt_id`. Связь `debt_event.posting_id = posting.id` и `debt_event.kind = 'repay'`.
- `advance_issue` — `advance.comment`. Связь `advance.issue_posting_id = posting.id`.
- `advance_settle` — `advance.id`. Связь `advance.settle_posting_id = posting.id`.
- `pool_charge` и `sweep` — `posting.comment`. В образце у списания 11.11 назначение пустое.

Раздел «Выплаты» — те же строки, где `purpose` равен `daily_payout` или `activity_payout`. Колонка «Сумма CAPY» — `inflow_human`. Колонка «Зачёт аванса» — `advance_id`. В ноябрьском образце она пустая: у учебных выплат этого периода `assessment.advance_id` не заполнен.

---

## v_statement_debt

Одна строка — одно событие `debt_event`, которое меняет обязательство. `kind` только `create`, `fine`, `cancel_fine`, `forgive`, `repay`.

В представление не входят `set_due`, `repay_intent`, `repay_pending`, `repay_failed`, `sanction_add`, `sanction_cancel`, `closure_resolve`. В `projectDebtRemainder` это набор `ZERO_DELTA_TYPES`: остаток от них не меняется.

| Поле | Откуда |
|---|---|
| `child_membership_id` | `debt.child_membership_id` |
| `mode` | `debt.mode` |
| `event_on` | день `debt_event.created_at` в Europe/Tallinn |
| `debt_id` | `debt.id` |
| `debt_comment` | `debt.comment` |
| `kind` | `debt_event.kind` |
| `event_amount_raw` | `debt_event.amount_raw` самого события |
| `change_raw`, `change_human` | изменение остатка этой строкой, знак в числе |
| `remainder_raw`, `remainder_human` | остаток после этой строки |
| `debt_event_id` | `debt_event.id` |
| `posting_id` | `debt_event.posting_id`, заполнен только у `repay` |

Подпись `kind` в колонке «Событие» образца: `create` — «Оформлен долг», `repay` — «Погашение». `fine`, `cancel_fine` и `forgive` в ноябрьской таблице не встретились.

Знак `change_raw`:

- самый ранний `create` этого `debt_id` (по `created_at`, затем `debt_event.id`) — плюс `debt.principal_raw`;
- более поздний `create` того же долга — `0`;
- `fine` — плюс `debt_event.amount_raw`;
- `cancel_fine`, `repay`, `forgive` — минус `debt_event.amount_raw`.

`remainder_raw` после строки — `debt.principal_raw` плюс штрафы минус отмены штрафа, минус `repay`, минус прощения, по событиям этой строки и раньше. Сумма событий `create` исходной суммой не является.

Факт шапки: у `debt-001-260901` два `create`. В `debt.principal_raw` записано `1500000000000` (создание 2026-10-28 10:41). Второе `create` имеет `amount_raw` `15000` и в остаток не прибавляется: у этой строки `event_amount_raw` равен `15000`, `change_raw` равен `0`, `remainder_raw` равен остатку предыдущей строки.

Порядок строк одного долга: `debt_event.created_at`, затем `debt_event.id`.

### Сводка раздела «Долги»

Это не второе представление. Колонки периода — выражения над `v_statement_debt`. Границы периода задаёт запрос. Для образца: с 2026-11-01 по 2026-11-30 включительно, Europe/Tallinn.

- «Долг» — `debt_id`
- «Основание» — `debt_comment`
- «Сумма долга за период» — последний `remainder_human` с `event_on` раньше начала периода плюс `change_human` строк `kind = 'create'` внутри периода. Если до периода строк не было, первое слагаемое — пусто, как ноль.
- «Погашено» — сумма `change_human` строк `kind = 'repay'` внутри периода, взятая со знаком плюс
- «На конец» — последний `remainder_human` с `event_on` не позже конца периода

«Всего» — сумма этих трёх выражений по долгам выборки.

---

## v_statement_advance

Одна строка — одна `advance`.

| Поле | Откуда |
|---|---|
| `child_membership_id` | `advance.child_membership_id` |
| `mode` | `advance.mode` |
| `advance_id` | `advance.id` |
| `issued_on` | день `advance.opened_at` в Europe/Tallinn |
| `purpose_text` | `advance.comment` |
| `issued_raw`, `issued_human` | `advance.principal_raw` |
| `assessment_id` | `assessment.id`, где `assessment.advance_id = advance.id`; если таких зачётов нет — пусто |
| `remainder_raw`, `remainder_human` | `principal_raw`, пока `advance.status = 'open'`; при `settled` и `forgiven` — `0` |
| `status` | `advance.status` |
| `issue_posting_id` | `advance.issue_posting_id` |
| `settle_posting_id` | `advance.settle_posting_id` |

В ноябрьском образце у `adv-001-261111` зачёт пустой: связанной `assessment` нет, событий `settle` и `forgive` нет, остаток равен выданной сумме. Колонка «Зачёт в журнале» — `assessment_id`. Колонка «Осталось по журналу» — `remainder_human`.

Частичного погашения аванса в `projectAdvanceRemainder` нет: закрывает только settle или forgive, остаток становится ноль.
