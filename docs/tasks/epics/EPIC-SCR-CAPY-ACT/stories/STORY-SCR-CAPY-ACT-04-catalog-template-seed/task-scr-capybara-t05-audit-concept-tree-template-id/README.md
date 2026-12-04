## Task workspace — `task-scr-capybara-t05-audit-concept-tree-template-id`

- Story: [`../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`](../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md)
- Prerequisite: ACT-04 P3 Done; audit GAP-CAPYACT04-L1
- Wave: `run_mode=capyact04_audit_followup` (pkg-000011 unchanged)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `capyact04_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-ACT-04-2026-09-28.md`](../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-04-2026-09-28.md) · GAP-CAPYACT04-L1  
**Scaffolded:** 2026-09-28T14:30:35Z  
**Closed:** 2026-09-28T14:30:35Z  
---

## Task: docs — concept tree templateId example sync

### Цель
В concept tree diagram заменить устаревший `dictant-2026-09-26` на seeded `dictant-ru-1` (align with §8 / systems.json).

### Факты
1. §8 table already uses `dictant-ru-1`; tree ~L53 still shows `dictant-2026-09-26`.
2. Audit L1: docs-only; AC cross-link already PASS for table/README.

### AC/DoD
- [x] (P0) Tree example lists `dictant-ru-1` (no `dictant-2026-09-26`)
- [x] (P0) No product JS; pkg-000011 unchanged

### Где менять
- `capybara/docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md` (tree block only)

### Out of scope
- I1 payout unit; I2 metadata binding (WAIVED)

### Проверка
```bash
rg -n 'dictant-ru-1|dictant-2026-09-26' capybara/docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md
```
