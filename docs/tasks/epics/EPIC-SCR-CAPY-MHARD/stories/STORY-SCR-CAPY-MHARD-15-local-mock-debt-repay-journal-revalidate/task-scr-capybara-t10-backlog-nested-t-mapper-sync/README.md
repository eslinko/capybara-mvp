## Task workspace — `task-scr-capybara-t10-backlog-nested-t-mapper-sync`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P1
**Сложность:** S
**Статус:** 🟢 Done · P6 r2 `2026-12-21T11:18:47Z`
**Wave:** `pkg-000217-20261221-capy-mhard-15-p5-gap-r2` (satellite · **active tip** `pkg-000215`)
**Skill declared:** javascript-pro
**Decision Ref:** P7 reaudit F-DOC-01 partial · [`p5-mhard15-gap-r2-decision-20261221.md`](../../../../../../run-reports/p5-mhard15-gap-r2-decision-20261221.md)
**Scaffolded:** `2026-12-21T11:17:51Z`
---

## Task: docs — backlog Nested T mapper row sync

### Purpose
Close **F-DOC-01** residual from P7: backlog **Nested T** table **t02** still cites «mapper L68 type `repay`» while Verified block and code use L18 `repay-settled` ([`section4JournalRead.js`](../../../../../../../packages/core/src/journals/section4JournalRead.js)). Doc-only · **≠** lifecycle DONE · **≠** re-run matrix.

### Code Facts
- P7 OPEN: [`backlog-stories/.../STORY-SCR-CAPY-MHARD-15-….md`](../../../../../../backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) L70 Nested T **t02**
- Verified L37–44 **synced** @ P6 · mapper L18 on disk
- Optional (no gap ID): gate Verified «Bearer not logged» vs dual-auth evidence — footnote only

### AC/DoD
- [x] F-DOC-01: Nested T **t02–t04** cite `repay-settled` L17–18 + P3/P6 evidence contour
- [x] **≠** claim lifecycle DONE · **≠** REQ-15 Accept · MHARD-12/13 **BLOCKED** unchanged

### Where to change (execute — P6 r2 only)
- `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md` L65–75

### Verification
```bash
rg "mapper L68 type .repay" capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md && exit 1 || true
rg "repay-settled" capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md
```