## Task workspace — `task-scr-capybara-t05-audit-epic-active-pkg-line`

- Story: [`../STORY-SCR-CAPY-MINT-04-operator-docs.md`](../STORY-SCR-CAPY-MINT-04-operator-docs.md)
- Prerequisite: MINT-04 P3 Done; audit GAP-CAPYMINT04-L1
- Wave: `run_mode=capymint04_audit_followup` (pkg-000015 unchanged)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `capymint04_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-MINT-04-2026-10-12.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-MINT-04-2026-10-12.md) · GAP-CAPYMINT04-L1  
**Scaffolded:** 2026-10-12T10:37:37Z  
**Closed:** 2026-10-12T10:37:37Z  
---

## Task: docs — epic Active pkg line

### Цель
Шапка эпика называет последнюю закрытую волну, не MINT-02. Operator README не дублировать.

### AC/DoD
- [x] (P0) `EPIC-SCR-CAPY-MINT.md` Active pkg = `pkg-000015-20261012-capy-mint-04-docs`
- [x] (P0) pkg-000015 YAML unchanged; README-mint.md not copied

### Где менять
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MINT/EPIC-SCR-CAPY-MINT.md`

### Out of scope
- Второй how-to; live mint

### Проверка
```bash
rg -n 'Active pkg' capybara/docs/tasks/epics/EPIC-SCR-CAPY-MINT/EPIC-SCR-CAPY-MINT.md
```
