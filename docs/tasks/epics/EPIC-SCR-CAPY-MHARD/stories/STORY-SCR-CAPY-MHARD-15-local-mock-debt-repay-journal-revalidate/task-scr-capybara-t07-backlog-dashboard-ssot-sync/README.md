## Task workspace — `task-scr-capybara-t07-backlog-dashboard-ssot-sync`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P1
**Сложность:** S
**Статус:** 🟢 Done · P6 `2026-12-21T11:14:31Z`
**Wave:** `pkg-000216-20261221-capy-mhard-15-p5-gap` (satellite · **active tip** `pkg-000215`)
**Skill declared:** javascript-pro
**Decision Ref:** P4 audit F-DOC-01 · F-DOC-02 · F-DOC-03 · [`p5-mhard15-gap-decision-20261221.md`](../../../../../../run-reports/p5-mhard15-gap-decision-20261221.md)
**Scaffolded:** `2026-12-21T11:11:35Z`
---

## Task: docs — backlog · dashboard · epic SSOT sync

### Purpose
Close doc desync from P4 VAL: backlog **Verified current state** · Meta pipeline/gate line · Validation Gate checkboxes · dashboard epic aggregate row L200. **≠** lifecycle DONE · **≠** Live Pass / REQ-15 Accept · MHARD-12/13 **BLOCKED** unchanged.

### Code Facts
- Backlog Meta L14 «gate **OPEN**» vs gate file **PASS** `2026-12-21T11:05:42Z`: [`story-acceptance-gate-STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../story-acceptance-gate-STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)
- Backlog Verified stale (mapper `type repay` · LPOST-15 execute Absent): [`backlog-stories/.../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../../../../../../backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) L37–46
- Dashboard L171 Product Done vs L200 Todo: [`capybara-backlog-dashboard.md`](../../../../../../capybara-backlog-dashboard.md)
- Mapper on disk L18 `repay-settled`: `capybara/packages/core/src/journals/section4JournalRead.js`

### AC/DoD
- [x] F-DOC-01: backlog Verified reflects P3 evidence + LPOST-15 Done + `repay-settled` mapper
- [x] F-DOC-02: backlog Meta + Validation Gate aligned with gate **PASS** (local)
- [x] F-DOC-03: dashboard L200 + epic row 15 aligned with Product Done Soft≠Live
- [x] **≠** claim lifecycle DONE · **≠** REQ-15 Accept

### Where to change (execute — P6 only)
- `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`
- `capybara/docs/tasks/capybara-backlog-dashboard.md` · `EPIC-SCR-CAPY-MHARD.md` row 15 if needed
- INDEX rows optional if Meta changes

### Verification
```bash
rg "gate OPEN|execute Absent|type \`repay\`" capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md || true
rg "MHARD-15.*Todo" capybara/docs/tasks/capybara-backlog-dashboard.md || true
```