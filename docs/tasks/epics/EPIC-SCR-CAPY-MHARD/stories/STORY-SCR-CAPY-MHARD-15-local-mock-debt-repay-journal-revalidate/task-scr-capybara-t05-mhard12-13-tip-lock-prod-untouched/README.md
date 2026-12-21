## Task workspace — `task-scr-capybara-t05-mhard12-13-tip-lock-prod-untouched`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P1
**Сложность:** S
**Статус:** 🟢 Done · P3 `2026-12-21T11:05:42Z`
**Wave:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T t05 · AC-H15-04 · AC-H15-05 · tip no flip
**Scaffolded:** `2026-12-21T11:00:53Z`
---

## Task: docs/fence — MHARD-12/13 lock · prod untouched

### Purpose
MHARD-12/13 Status not flipped in materialize; re-gate only after execute. Prod DB / Railway not mutated. tip no flip MHARD-12 · MHARD-13 (AC-H15-04 · AC-H15-05 · tip).

### Code Facts
- MHARD-12 STORY BLOCKED Present · MHARD-13 STORY BLOCKED Present (story Verified L43–44)
- MHARD-14 Product Done Soft≠Live on disk — **do not flip** Status in this wave

### AC/DoD
- [x] AC-H15-04: MHARD-12/13 Status not flipped in materialize; re-gate only after execute
- [x] AC-H15-05: prod DB / Railway not mutated
- [x] tip no flip: MHARD-12 · MHARD-13 stay BLOCKED in this materialize

### Where to change (execute)
- Evidence honesty lines only · **no** Status flip in backlog STORY-12/13

### Verification
```bash
rg "BLOCKED" capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-12-local-mock-mcp-e2e-execute.md
rg "BLOCKED" capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-13-daily-orphan-root-cause-disposition.md
```