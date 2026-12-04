## Task workspace — `task-scr-capybara-t05-audit-backlog-subtask-checkboxes`

- Story: [`../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`](../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md)
- Prerequisite: MINT-01 P3 Done; audit GAP-CAPYMINT01-L1
- Wave: `run_mode=capymint01_audit_followup` (pkg-000012 unchanged)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `capymint01_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-MINT-01-2026-10-12.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-MINT-01-2026-10-12.md) · GAP-CAPYMINT01-L1  
**Scaffolded:** 2026-10-12T10:13:39Z  
**Closed:** 2026-10-12T10:13:39Z  
---

## Task: docs — backlog subtask DoD checkboxes

### Цель
Проставить `[x]` на DoD t01–t04 в backlog story. Product code не менять.

### AC/DoD
- [x] (P0) Backlog §Subtasks t01–t04 DoD boxes are `[x]`
- [x] (P0) No product JS; pkg-000012 unchanged; HTML not wired

### Где менять
- `capybara/docs/tasks/backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`

### Out of scope
- HTML wire (MINT-03)

### Проверка
```bash
rg -n '^\s+- \[ \]' capybara/docs/tasks/backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md
```
