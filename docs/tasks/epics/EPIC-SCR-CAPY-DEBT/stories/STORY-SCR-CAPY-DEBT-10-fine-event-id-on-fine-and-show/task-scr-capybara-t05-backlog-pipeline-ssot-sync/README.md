## Task workspace — `task-scr-capybara-t05-backlog-pipeline-ssot-sync`

- Story: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done · P6 `2026-12-21T13:25:18Z`  
**Wave:** `pkg-000221-20261221-capy-debt-10-p5-gap` (satellite · **active tip** `pkg-000220`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P4 audit F-DOC-02 · F-DOC-03 · F-DOC-04 · [`p5-debt10-gap-decision-20261221.md`](../../../../../../run-reports/p5-debt10-gap-decision-20261221.md)  
**Scaffolded:** `2026-12-21T13:23:17Z`  
---

## Task: docs — backlog + pipeline SSOT sync

### Purpose
Close doc desync from P4 VAL: backlog **Verified current state** L28–38 pre-P3 («fine() без id»); pipeline story **Verified** L30–40 duplicate stale; backlog T / solution naming **`activeFines`** vs prose «список fines». **≠** lifecycle DONE · **≠** Live Pass / REQ-01 Accept · §Now REQ-08 · MHARD-12/13 **BLOCKED** unchanged.

### Code Facts
- Product Present: [`debtLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L695 `fineId` · [`debtLedgerReadService.js`](../../../../../../../../packages/core/src/soa/debtLedgerReadService.js) L218 `activeFines`
- Backlog stale Verified: [`backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../../../../../../backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md) L28–38
- Gate **PASS** (unit): [`story-acceptance-gate-STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../story-acceptance-gate-STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)
- P4 audit: [`capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md`](../../../../../../analysis/capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md)

### AC/DoD
- [x] F-DOC-02: backlog Verified aligned with post-P3 disk
- [x] F-DOC-03: pipeline story Verified block post-P3 code facts
- [x] F-DOC-04: backlog T / technical solution note shipped field **`activeFines`**
- [x] `backlog-stories/INDEX.md` DEBT-10 row consistent

### Where to change (execute — P6 only)
- `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`

### Verification
```bash
rg "fine\\(\\) return без id|без fine id" capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md || true
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
```