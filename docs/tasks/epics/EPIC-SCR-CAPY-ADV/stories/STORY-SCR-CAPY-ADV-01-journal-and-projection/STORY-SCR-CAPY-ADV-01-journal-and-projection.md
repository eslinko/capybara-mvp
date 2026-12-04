# STORY-SCR-CAPY-ADV-01 — Advance journal + remainder projection

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-01-journal-and-projection`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T12:34:55Z)
- **Parent REQ:** [`../../../../../requirements/02-activity-payout-advance.md`](../../../../../requirements/02-activity-payout-advance.md) §3, §6
- **Architecture:** [`../../../../../architecture/02-activity-payout-advance/01-journal-and-projection.md`](../../../../../architecture/02-activity-payout-advance/01-journal-and-projection.md)
- **Depends:** —
- **Blocks:** ADV-02…06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-01-journal-and-projection.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-01-journal-and-projection.md`
- **Package:** `pkg-000044-20261110-capy-adv-01-journal-and-projection`

Modules stay CommonJS. Do not write the Debt journal. Do not write payment `charge`.

## Scope
- Отдельный append-only Advance NDJSON: `logs/capybara/advance/` (+ `mock/` вне `gfl_reality`); scope `mode--chainId--token--pool/<child>.ndjson` (зеркало Debt path).
- Проекция: после issue remainder = issue amount; после settle/forgive = 0; intent/pending не закрывают.
- Логические kinds: issue / settle-intent·pending·settled / forgive; schema_version; amount_unit `token_raw`.
- Не писать в Debt journal и не писать payment `charge`.

## Out of scope
- CLI action; limits file; CapyToken transfers; action 4 hook; USER-MANUAL.

## Acceptance Criteria
- [x] Unit: issue → open remainder; settle/forgive events → 0 (foundation AC-01/07)
- [x] Mock vs prod paths isolated (prep AC-09)
- [x] Scope/child isolation (prep AC-12)
- [x] Debt + payment NDJSON unchanged by Advance writer (prep AC-11)

## Точки в коде
- Known: `packages/core/src/env-path.js` (`CAPYBARA_ROOT`); `debt/debtPath.js` as pattern
- Target (logical): `packages/core/src/advance/*` (имена файлов — P3; не invent API сверх REQ/arch)

## Dependencies
None.

## Task queue (pkg-000044)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-path-resolver](task-scr-capybara-t01-path-resolver/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-append-only-writer](task-scr-capybara-t02-append-only-writer/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-file-lock](task-scr-capybara-t03-file-lock/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-projection-remainder](task-scr-capybara-t04-projection-remainder/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-corrupt-line-fail](task-scr-capybara-t05-corrupt-line-fail/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-unit-fixtures](task-scr-capybara-t06-unit-fixtures/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` (новые unit для advance projection)

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ADV-01-journal-and-projection.md](story-acceptance-gate-STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
