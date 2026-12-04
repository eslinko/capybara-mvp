# STORY-SCR-CAPY-ADV-01 — Advance journal + remainder projection

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-01-journal-and-projection`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T12:34:55Z) · pkg-000044 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-01-journal-and-projection/STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
- **Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) §3, §6
- **Architecture:** [`../../architecture/02-activity-payout-advance/01-journal-and-projection.md`](../../architecture/02-activity-payout-advance/01-journal-and-projection.md)
- **Depends:** —
- **Blocks:** ADV-02…06
- **Execution skill:** `javascript-pro`

## Scope
- Отдельный append-only Advance NDJSON: `logs/capybara/advance/` (+ `mock/` вне `gfl_reality`); scope `mode--chainId--token--pool/<child>.ndjson` (зеркало Debt path).
- Проекция: после issue remainder = issue amount; после settle/forgive = 0; intent/pending не закрывают.
- Логические kinds: issue / settle-intent·pending·settled / forgive; schema_version; amount_unit `token_raw`.
- Не писать в Debt journal и не писать payment `charge`.

## Out of scope
- CLI action; limits file; CapyToken transfers; action 4 hook; USER-MANUAL.

## Verified current state
- Advance modules: отсутствуют (Grep `advance` в runtime js — только нерелевантные «advances block window»).
- Etalon path: `packages/core/src/debt/debtPath.js:5-59`.
- Payment/Debt journals as-is не трогать.

## Acceptance Criteria
- [x] Unit: issue → open remainder; settle/forgive events → 0 (foundation AC-01/07)
- [x] Mock vs prod paths isolated (prep AC-09)
- [x] Scope/child isolation (prep AC-12)
- [x] Debt + payment NDJSON unchanged by Advance writer (prep AC-11)

## Точки в коде
- Known: `packages/core/src/env-path.js` (`CAPYBARA_ROOT`); `debt/debtPath.js` as pattern
- Target (logical): `packages/core/src/advance/*` (имена файлов — P1.3; не invent API сверх REQ/arch)

## Dependencies
None.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Path resolver scope + child + mock/prod | Корень `logs/capybara/advance/`; prod vs `mock/`; scope dir = mode+chainId+token+pool. **Arch:** [`01-journal…`](../../../architecture/02-activity-payout-advance/01-journal-and-projection.md) |
| t02 | Append-only writer | issue/settle-*/forgive + schema_version / event_id. **Arch:** Logical event kinds |
| t03 | File lock | Сериализация на child NDJSON (примитив как Debt). **Arch:** Twin Debt |
| t04 | Projection remainder | Open = issue until settle/forgive; bare intent не закрывает. **Arch:** decisions 4–5 |
| t05 | Corrupt-line fail | Битые строки → ошибка, не silent skip. **Arch:** decision 8 |
| t06 | Unit fixtures | mock/prod + scope isolation; Debt/payment untouched. **Arch:** [`00-overview`](../../../architecture/02-activity-payout-advance/00-overview.md) Verify |

## Validation Gate
- [x] `cd capybara && npm test` (новые unit для advance projection)
