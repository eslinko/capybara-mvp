## Task workspace — `task-scr-capybara-t05-mint-out-of-scope-note`

- Story: [`../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`](../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
- Prerequisite: none

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-05 · t05  
**Scaffolded:** 2026-10-14T14:13:00Z  
**Closed:** 2026-10-14T14:20:07Z  
---

## Task: Mint out-of-scope note

### Цель
Q6=A → Phase F / не CAPY-EVM.

### Interview lock
Q6=A. HTML mint stays out of this epic.

### Code Facts
- `USER-MANUAL.md` L21, L33, and L347 already point browser mint at `scripts/README-mint.md` and call it a parallel page.
- Those sentences do not say Phase F or that it is outside EPIC-SCR-CAPY-EVM.

### AC/DoD
- [x] Mint HTML = out (Q6=A)
- [x] Existing parallel-page sentences stay

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md` (one explicit out-of-epic note)

### Out of scope
- HTML mint implementation
- Removing the README-mint links

### Проверка
Read the note. It names Phase F and says the page is not this epic.
