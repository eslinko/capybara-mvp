## Task workspace — `task-scr-capybara-t06-backlog-epic-goals`

- Story: [`../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md`](../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md)
- Gap: `GAP-CAPYTKN05-L1`
- Audit: [`scripts/docs/analysis/audit-STORY-SCR-CAPY-TKN-05-2026-10-13.md`](../../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-TKN-05-2026-10-13.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `run_mode=capytkn05_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** GAP-CAPYTKN05-L1  
**Scaffolded:** 2026-10-13T13:29:39Z  
**Closed:** 2026-10-13T13:31:49Z  
---

## Task: Sync backlog epic goal checkboxes

### Цель
The six epic goals in the backlog copy match the pipeline epic. Action code and USER-MANUAL stay unchanged.

### Code Facts
- Pipeline epic `capybara/docs/tasks/epics/EPIC-SCR-CAPY-TKN/EPIC-SCR-CAPY-TKN.md` L41–L46: all six goals are `[x]`.
- Backlog copy `capybara/docs/tasks/backlog-stories/capybara-tkn/EPIC-SCR-CAPY-TKN.md` L40–L45: the same six lines are still `[ ]`.
- Story TKN-05 is Done. This task does not reopen it. Do not edit product source.

### AC/DoD
- [x] Six backlog epic goals are `[x]`, same text as the pipeline epic
- [x] No edits under `capybara/packages/` or `capybara/docs/manuals/`

### Где менять
- `capybara/docs/tasks/backlog-stories/capybara-tkn/EPIC-SCR-CAPY-TKN.md` (goal checkboxes only)

### Out of scope
- Product code
- USER-MANUAL / LOGGING.md
- A new package or pointer move

### Проверка
Read the six lines. Docs-only: do not run `npm test`.
