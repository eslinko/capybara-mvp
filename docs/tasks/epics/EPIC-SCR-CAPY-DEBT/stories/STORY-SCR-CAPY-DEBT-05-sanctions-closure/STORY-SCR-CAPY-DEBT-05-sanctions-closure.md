# STORY-SCR-CAPY-DEBT-05 — Sanctions + closure resolve

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-05-sanctions-closure`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T21:33:55Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) §7 FR-06…08, §9 sanction*/resolve-closure
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/00-overview.md`](../../../../../architecture/01-child-debt-accounting/00-overview.md)
- **Depends:** DEBT-01, DEBT-03
- **Blocks:** DEBT-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`
- **Package:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`

Debt modules stay CommonJS. Do not mix ESM. Do not edit `ChargeToPoolAction.js`.

## Scope
- `sanction-add` / `sanction-cancel`: gadgets (dates), block-new-debts; no device control; duplicate gadget day → merged display (FR-06).
- На закрытии (repay/forgive → 0): leave/cancel per linked active sanction; interrupted dialog → closure stands, summary shows pending resolve (AC-16).
- Non-interactive: require explicit decisions or refuse before mutate/transfer (FR-08).
- Overdue auto-block ≠ manual sanction (FR-08).
- Fixed fine already in remainder — not offered as «remove on close».

## Out of scope
- Device automation; notifications; UI (REQ OOS).

## Acceptance Criteria
- [x] AC-15, AC-16, AC-17
- [x] Summary shows unresolved closure decisions (FR-09)

## Точки в коде
- DebtAction sub-ops: sanction-add, sanction-cancel, resolve-closure
- Integration with DEBT-04 close path

## Dependencies
DEBT-01, DEBT-03 (интеграция с DEBT-04 close).

## Task queue (pkg-000039)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-sanction-add-cancel-gadgets](task-scr-capybara-t01-sanction-add-cancel-gadgets/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-manual-vs-overdue-block](task-scr-capybara-t02-manual-vs-overdue-block/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-resolve-closure](task-scr-capybara-t03-resolve-closure/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-interrupt-noninteractive](task-scr-capybara-t04-interrupt-noninteractive/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-wire-close-remainder-zero](task-scr-capybara-t05-wire-close-remainder-zero/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-unit-sanctions](task-scr-capybara-t06-unit-sanctions/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-story-acceptance-verification](task-scr-capybara-t07-story-acceptance-verification/README.md) | ✅ Done |

## Validation Gate
- [x] Unit: dual sanctions leave/cancel; interrupt + resolve-closure; foreign debt untouched
**Validated:** PASS 2026-10-26T21:33:55Z · npm test 255 passing

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-05-sanctions-closure.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
