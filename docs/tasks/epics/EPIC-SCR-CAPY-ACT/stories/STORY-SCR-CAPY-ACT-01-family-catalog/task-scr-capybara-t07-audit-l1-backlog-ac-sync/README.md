## Task workspace — `task-scr-capybara-t07-audit-l1-backlog-ac-sync`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: ACT-01 P3 Done (gate PASS); audit GAP-CAPYACT01-L1
- Wave: `run_mode=capyact01_audit_followup` (pkg-000008 unchanged)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** done (P6 2026-09-28T13:51:25Z)  
**Wave:** `capyact01_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md) · GAP-CAPYACT01-L1  
---

## Task: docs — sync backlog AC/Validated with Done

### Цель
В backlog source проставить `[x]` на все Story AC + Validation Gate и `Validated: PASS` (cite gate Date), чтобы Meta Done не противоречила чеклисту.

### Почему это важно
Persistent SSOT: bullrun/pipeline Already Done; backlog AC остаются `- [ ]` / `_pending_` — ложный «не принято».

### Факты из кода / диска
1. Backlog Meta Done, AC unchecked: [`STORY-SCR-CAPY-ACT-01-family-catalog.md`](../../../../../../backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-01-family-catalog.md) (lines ~25–42).
2. Pipeline AC `[x]` + Validated PASS; gate PASS Date `2026-09-28T13:44:06Z`.
3. Audit L1: `scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md` §4.

### Gap / Проблема
GAP-CAPYACT01-L1 — backlog checklist drift.

### AC/DoD
- [x] (P0) Backlog five AC → `[x]`.
- [x] (P0) Validation Gate → `[x]`; `Validated: PASS` + gate Date `2026-09-28T13:44:06Z`.
- [x] (P0) No product code / systems.json / family-catalog JS changes.
- [x] (P0) `capybara-active-package.current.yaml` stays pkg-000008.

### Где менять код
- `capybara/docs/tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-01-family-catalog.md` **only**

### Out of scope
- Implement product features; reopen gate; change pkg YAML

### Проверка
```bash
rg -n 'Validated|Acceptance Criteria|- \\[ \\]|- \\[x\\]' capybara/docs/tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-01-family-catalog.md
```
