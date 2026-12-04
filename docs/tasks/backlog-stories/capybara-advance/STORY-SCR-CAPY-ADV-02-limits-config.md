# STORY-SCR-CAPY-ADV-02 — Advance limits config (fail-closed)

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-02-limits-config`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T13:58:13Z) · pkg-000045 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-02-limits-config/STORY-SCR-CAPY-ADV-02-limits-config.md)
- **Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) §5, AC-02
- **Architecture:** [`../../architecture/02-activity-payout-advance/03-limits-config-and-ownership.md`](../../architecture/02-activity-payout-advance/03-limits-config-and-ownership.md)
- **Depends:** ADV-01
- **Blocks:** ADV-03
- **Execution skill:** `javascript-pro`

## Scope
- Отдельный file SSOT от Debt: `max_open_advances`, `max_advance_outstanding` (сумма или explicit disabled), override с причиной.
- Git example/template; working local/gitignore; optional env overlay.
- Fail-closed; issue блокируется лимитами; forgive/settle при блоке issue остаются разрешёнными (проверка на уровне CLI в ADV-03/04).
- Стартовые числа — в working config оператора, не hardcode в application source.

## Out of scope
- Overdue/Tallinn (нет в REQ-02); полный CLI UX issue; settle transfer.

## Verified current state
- Debt etalon: `config/debt-limits.json` + `packages/core/src/debt/debtLimits.js`.
- Advance limits: отсутствуют.

## Acceptance Criteria
- [x] AC-02 unit: max_open violation → deny; override+reason → allow + violation recorded (при вызове из issue)
- [x] Invalid/missing required semantics → clear error
- [x] Example in Git; no family secrets; not merged into `debt-limits.json`

## Точки в коде
- Pattern: `debt/debtLimits.js`, `config/debt-limits.json`
- Target: advance limits loader (filename TBD implement)

## Dependencies
ADV-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Load file SSOT + env overrides | Working limits + optional env overlay. **Arch:** [`03-limits…`](../../../architecture/02-activity-payout-advance/03-limits-config-and-ownership.md) |
| t02 | Example + gitignore | Git example/template; working file local; no secrets. **Arch:** Ownership |
| t03 | Fail-closed params | `max_open_advances` + `max_advance_outstanding` (amount \| disabled). **Arch:** Limits |
| t04 | Availability / override hook | Список нарушений + one-shot override reason (лог при issue). **Arch:** REQ §5 |
| t05 | Unit matrix | AC-02 + invalid config. **Arch:** [`00-overview`](../../../architecture/02-activity-payout-advance/00-overview.md) Verify |

## Validation Gate
- [x] Unit tests for advance limits matrix
