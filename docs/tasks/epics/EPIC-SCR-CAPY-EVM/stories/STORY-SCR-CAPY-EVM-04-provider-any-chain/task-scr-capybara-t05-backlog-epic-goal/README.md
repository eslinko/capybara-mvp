## Task workspace — `task-scr-capybara-t05-backlog-epic-goal`

- Story: [`../STORY-SCR-CAPY-EVM-04-provider-any-chain.md`](../STORY-SCR-CAPY-EVM-04-provider-any-chain.md)
- Gap: `GAP-CAPYEVM04-L1`
- Audit: [`scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-04-2026-10-14.md`](../../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-EVM-04-2026-10-14.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `run_mode=capyevm04_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** GAP-CAPYEVM04-L1  
**Scaffolded:** 2026-10-14T14:03:22Z  
**Closed:** 2026-10-14T14:04:47Z  
---

## Task: Sync backlog epic goal checkbox

### Цель
Backlog epic goal for EVM-04 matches the pipeline epic. Goals for the runbook and the smoke stay open. Product source stays unchanged.

### Code Facts
- Pipeline epic `capybara/docs/tasks/epics/EPIC-SCR-CAPY-EVM/EPIC-SCR-CAPY-EVM.md` L45: `[x] Non-137 provider path documented + tests (EVM-04)`.
- Backlog copy `capybara/docs/tasks/backlog-stories/capybara-evm/EPIC-SCR-CAPY-EVM.md` L43: the same line is still `[ ]`.
- Backlog L44 (runbook) and L45 (smoke) stay `[ ]`. Pipeline L46–L47 stay `[ ]`.
- Story EVM-04 is Done. This task does not reopen it.

### AC/DoD
- [x] Backlog L43 is `[x]`, same text as pipeline L45
- [x] Backlog L44–L45 stay `[ ]`
- [x] No edits under `capybara/packages/` or `capybara/docs/manuals/`

### Где менять
- `capybara/docs/tasks/backlog-stories/capybara-evm/EPIC-SCR-CAPY-EVM.md` (L43 checkbox only)

### Out of scope
- Product code
- USER-MANUAL
- A new package or pointer move

### Проверка
Read backlog L43–L45. Docs-only: do not run `npm test`.
