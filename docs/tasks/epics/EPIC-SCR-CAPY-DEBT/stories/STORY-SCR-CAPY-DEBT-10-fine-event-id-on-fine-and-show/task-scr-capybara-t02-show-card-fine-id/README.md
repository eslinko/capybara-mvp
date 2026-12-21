## Task workspace — `task-scr-capybara-t02-show-card-fine-id`

- Story: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)
- Depends: t01

---
**Приоритет:** H  
**Сложность:** M  
**Статус:** 🟢 P3 Done Soft≠Live  
**Wave:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T13:16:28Z`  
---

## Task: implement — `debt.show` card exposes cancellable fine ids

### Purpose
Backlog T t02 · Scope bullet 2 · `debt.show` card даёт id штрафа, достаточный для `debt.cancel_fine` · без SQL harvest.

### Code Facts
- **Present:** [`../../../../../../../../packages/core/src/soa/debtLedgerReadService.js`](../../../../../../../../packages/core/src/soa/debtLedgerReadService.js) L254–265 — `runDebtShowRead` returns `card`
- **Present:** `debtCardFor` L157–182 — без fine id · `sanctions` есть
- **Present:** [`../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L716 · L731 — cancel matches `event.event_id`

### AC/DoD
- [x] Target AC: `debt.show` того же `debtId` позволяет снять этот id без SQL
- [x] Active fines list `{ fineId, amount, reason }` on `card.activeFines` (not cancelled)
- [x] Invariant: card `sanctions` shape not broken

### Where to change
- [`packages/core/src/soa/debtLedgerReadService.js`](../../../../../../../../packages/core/src/soa/debtLedgerReadService.js) `debtCardFor` L157–182

### Verification
```bash
cd capybara && npm test -- --grep "DEBT-10"
```