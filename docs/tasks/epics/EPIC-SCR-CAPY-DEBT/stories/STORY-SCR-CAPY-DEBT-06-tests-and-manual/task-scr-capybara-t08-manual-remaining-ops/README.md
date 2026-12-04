## Task workspace — `task-scr-capybara-t08-manual-remaining-ops`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: t03 Done
- Gap: GAP-CAPYDEBT06-L1

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `run_mode=capydebt06_audit_followup`  
**Skill declared:** code-documenter  
**Decision Ref:** audit DEBT-06 · L1  
**Scaffolded:** 2026-10-27T07:26:55Z  
**Closed:** 2026-10-27T07:28:43Z  
---

## Task: Remaining §9 commands in USER-MANUAL

### Цель
Добавить по одной готовой команде на каждый недостающий op §9. Четыре уже записанных примера оставить.

### Code Facts
- Action 6 already shows `repay`, `forgive`, `sanction-add`, and `reconcile`.
- Missing: `create`, `set-due`, `fine`, `cancel-fine`, `sanction-cancel`, `resolve-closure`, `summary`, `show`.
- Env names already live in `capybara/.env.example`. Do not invent new names.
- Do not change the blockscan sentence.

### AC/DoD
- [ ] Each missing §9 op has one ready command in the action 6 section

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`

### Out of scope
- Product code. New tests. The four existing examples.

### Проверка
A search of the action 6 section finds each missing op as `CAPYBARA_DEBT_OP=`.
