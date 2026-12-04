## Task workspace — `task-scr-capybara-t06-cross-links`

- Story: [`../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`](../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
- Prerequisite: t02 runbook section exists

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-05 · t06  
**Scaffolded:** 2026-10-14T14:13:00Z  
**Closed:** 2026-10-14T14:20:07Z  
---

## Task: Cross-links

### Цель
EPIC + INTERVIEW в Related.

### Interview lock
Link the pipeline epic and the locked interview. No secrets.

### Code Facts
- Epic file: `capybara/docs/tasks/epics/EPIC-SCR-CAPY-EVM/EPIC-SCR-CAPY-EVM.md`.
- Interview file: `capybara/docs/tasks/backlog-stories/capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md`.
- `USER-MANUAL.md` does not yet link either file.

### AC/DoD
- [x] Cross-link EPIC + INTERVIEW
- [x] Doc review: links resolve; no secrets

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md` (Related)
- `capybara/docs/ARCHITECTURE.md` if the indexer section needs the same two links

### Out of scope
- Runtime code
- Verification file materialization beyond the story gate written at P3

### Проверка
Open each relative link from the manual. Both files exist.
