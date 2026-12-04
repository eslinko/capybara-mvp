## Task workspace — `task-scr-capybara-t08-backlog-epic-goals`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Gap: `GAP-CAPYEVM03-L2`
- Audit: [`scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-03-2026-10-14.md`](../../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-03-2026-10-14.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `run_mode=capyevm03_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** GAP-CAPYEVM03-L2  
**Scaffolded:** 2026-10-14T13:36:00Z  
**Closed:** 2026-10-14T13:39:52Z  
---

## Task: Sync backlog epic goal checkboxes

### Цель
Backlog epic goals 1–3 match the pipeline epic. Goals 4–6 stay open. Product source and USER-MANUAL stay unchanged.

### Code Facts
- Pipeline epic `capybara/docs/tasks/epics/EPIC-SCR-CAPY-EVM/EPIC-SCR-CAPY-EVM.md` L42–L44: three goals are `[x]`.
- Backlog copy `capybara/docs/tasks/backlog-stories/capybara-evm/EPIC-SCR-CAPY-EVM.md` L40–L42: the same three lines are still `[ ]`.
- Backlog L43–L45 (EVM-04 / EVM-05 / EVM-06) stay `[ ]`. Pipeline L45–L47 stay `[ ]`.
- Story EVM-03 is Done. This task does not reopen it.

### AC/DoD
- [x] Backlog L40–L42 are `[x]`, same text as pipeline L42–L44
- [x] Backlog L43–L45 stay `[ ]`
- [x] No edits under `capybara/packages/` or `capybara/docs/manuals/`

### Где менять
- `capybara/docs/tasks/backlog-stories/capybara-evm/EPIC-SCR-CAPY-EVM.md` (L40–L42 checkboxes only)

### Out of scope
- Product code (t07)
- Pipeline epic file
- USER-MANUAL
- A new package or pointer move

### Проверка
Read backlog L40–L45. The string change is t07; this task does not run a separate product suite.
