## Task workspace — `task-scr-capybara-t02-debt-ledger-store-first-read`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-11-28T09:40:48Z  
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t02-debt-ledger-store-first-read`  
**Scaffolded:** 2026-11-28T09:13:48Z  
---

## Task: implement — Debt ledger store-first read Soft

### Цель
`DebtLedgerAction` / debt.summary-class: when `journalStore` Present → store-first events Soft; not file SoT Soft.

### Code Facts
- Soft `DebtLedgerAction.eventsFor` → `readDebtEvents(filePath)` **file-only** Soft (~239–246)
- Soft PGDUR-04 writers already accept `journalStore` Soft≠Live
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] Soft with store inject: debt.summary-class reads store payloads Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/actions/DebtLedgerAction.js` (+ debt read seam)

### Out of scope
- Host/CLI/MCP compose inject (JCUT-02) · invent file delete · invent Live Pass

### Проверка
Soft harness debt.summary store-first Soft · Soft≠Live
