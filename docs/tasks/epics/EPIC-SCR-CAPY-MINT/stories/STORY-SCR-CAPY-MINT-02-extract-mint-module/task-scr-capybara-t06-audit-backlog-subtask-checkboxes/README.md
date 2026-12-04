## Task workspace — `task-scr-capybara-t06-audit-backlog-subtask-checkboxes`

- Story: [`../STORY-SCR-CAPY-MINT-02-extract-mint-module.md`](../STORY-SCR-CAPY-MINT-02-extract-mint-module.md)
- Prerequisite: MINT-02 P3 Done; audit GAP-CAPYMINT02-L1
- Wave: `run_mode=capymint02_audit_followup` (pkg-000013 unchanged)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `capymint02_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-MINT-02-2026-10-12.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-MINT-02-2026-10-12.md) · GAP-CAPYMINT02-L1  
**Scaffolded:** 2026-10-12T10:21:37Z  
**Closed:** 2026-10-12T10:21:37Z  
---

## Task: docs — backlog subtask DoD checkboxes

### Цель
Проставить `[x]` на DoD t01–t05 в backlog story. Product code не менять.

### AC/DoD
- [x] (P0) Backlog §Subtasks t01–t05 DoD boxes are `[x]`
- [x] (P0) No product JS; pkg-000013 unchanged; HTML not wired

### Где менять
- `capybara/docs/tasks/backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-02-extract-mint-module.md`

### Out of scope
- HTML wire (MINT-03)

### Проверка
```bash
rg -n '^\s+- \[ \]' capybara/docs/tasks/backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-02-extract-mint-module.md
```
