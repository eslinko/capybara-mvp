## Task workspace — `task-scr-capybara-t01-fine-returns-event-id`

- Story: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)

---
**Приоритет:** H  
**Сложность:** S  
**Статус:** 🟢 P3 Done Soft≠Live  
**Wave:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T13:16:28Z`  
---

## Task: implement — `fine()` returns writer `event_id` as `fineId`

### Purpose
Backlog T t01 · Scope bullet 1 · host JSON после `debt.fine` содержит id штрафа (`event_id` записи writer).

### Code Facts
- **Present:** [`../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L688–697 — return без id
- **Present:** [`../../../../../../../../packages/core/src/debt/debtWriter.js`](../../../../../../../../packages/core/src/debt/debtWriter.js) L74 · L180–184 — writer `event_id` в `{ event }`
- **Present:** `fine()` already reads `written.event.remainder_after` L695

### AC/DoD
- [x] Target AC: После успешного fine host JSON содержит непустой fine id
- [x] Scope: `fineId` = journal `event_id` (не dummy UUID)
- [x] Invariant: remainder projection unchanged

### Where to change
- [`packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) `fine()` L688–697 — add `fineId: written.event.event_id`

### Verification
```bash
cd capybara && npm test -- --grep "DEBT-10"
```