## Task workspace — `task-scr-capybara-t02-debt-ledger-store-first-read`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T09:40:48Z
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t02-debt-ledger-store-first-read`
**Scaffolded:** 2026-11-28T09:13:48Z
---

## Task: implement — Debt ledger store-first read

### Цель
`DebtLedgerAction` / debt.summary-class: when `journalStore` Present → store-first events; not file SoT.

### Code Facts
- `DebtLedgerAction.eventsFor` → `readDebtEvents(filePath)` **file-only** (~239–246)
- PGDUR-04 writers already accept `journalStore` Soft≠Live
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] with store inject: debt.summary-class reads store payloads
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/actions/DebtLedgerAction.js` (+ debt read seam)

### Out of scope
- Host/CLI/MCP compose inject (JCUT-02) · invent file delete · invent Live Pass

### Проверка
harness debt.summary store-first · Soft≠Live
