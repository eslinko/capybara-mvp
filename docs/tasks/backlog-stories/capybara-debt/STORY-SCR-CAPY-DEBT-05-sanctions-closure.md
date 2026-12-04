# STORY-SCR-CAPY-DEBT-05 — Sanctions + closure resolve

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-05-sanctions-closure`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T21:33:55Z) · pkg-000039 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-05-sanctions-closure/STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §7 FR-06…08, §9 sanction*/resolve-closure
- **Architecture:** [`../../architecture/01-child-debt-accounting/00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md)
- **Depends:** DEBT-01, DEBT-03
- **Blocks:** DEBT-06
- **Execution skill:** `javascript-pro`

## Scope
- `sanction-add` / `sanction-cancel`: gadgets (dates), block-new-debts; no device control; duplicate gadget day → merged display (FR-06).
- На закрытии (repay/forgive → 0): leave/cancel per linked active sanction; interrupted dialog → closure stands, summary shows pending resolve (AC-16).
- Non-interactive: require explicit decisions or refuse before mutate/transfer (FR-08).
- Overdue auto-block ≠ manual sanction (FR-08).
- Fixed fine already in remainder — not offered as «remove on close».

## Out of scope
- Device automation; notifications; UI (REQ OOS).

## Verified current state
- Sanctions storage: Debt journal event types (DEBT-01).

## Acceptance Criteria
- [x] AC-15, AC-16, AC-17
- [x] Summary shows unresolved closure decisions (FR-09)

## Точки в коде
- DebtAction sub-ops: sanction-add, sanction-cancel, resolve-closure
- Integration with DEBT-04 close path

## Dependencies
DEBT-01, DEBT-03 (интеграция с DEBT-04 close).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | sanction-add/cancel + gadgets | События в Debt journal; merge display одного часа/дня. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) Sanctions kinds |
| t02 | Manual vs overdue block | Ручной block-new-debts отдельно от auto overdue. **Arch:** [`03-limits…`](../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md); REQ §7 |
| t03 | resolve-closure | leave/cancel per linked active sanction + причины. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) closure-resolve |
| t04 | Interrupt / non-interactive | Closure stands; summary pending; non-TTY требует явных решений. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) exit classes; FR-08 |
| t05 | Wire close from remainder 0 | Handoff из repay/forgive → resolve-closure. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) handoff |
| t06 | Unit sanctions | AC-15…17. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [x] Unit: dual sanctions leave/cancel; interrupt + resolve-closure; foreign debt untouched
