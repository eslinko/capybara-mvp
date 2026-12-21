## Task workspace — `task-scr-capybara-t07-pipeline-technical-solution-sync`

- Story: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 P6 r2 Done · F-DOC-05 closed  
**Wave:** `pkg-000222-20261221-capy-debt-10-p5-gap-r2` (satellite · **active tip** `pkg-000220`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P7 r1 **F-DOC-05** · [`p5-debt10-gap-r2-decision-20261221.md`](../../../../../../run-reports/p5-debt10-gap-r2-decision-20261221.md) · [`capybara-debt-10-fine-event-id-on-fine-and-show-p7-reaudit-r1.md`](../../../../../../analysis/capybara-debt-10-fine-event-id-on-fine-and-show-p7-reaudit-r1.md)  
**Scaffolded:** `2026-12-21T13:30:17Z`  
---

## Task: docs — pipeline Technical solution SSOT sync

### Purpose
Close **F-DOC-05**: pipeline story **Technical solution** L48–57 still «wire **Absent until execute**» + pre-P3 seam while backlog SSOT + **Verified** say Present / `activeFines`. Doc-only mirror backlog technical solution block.

### Code Facts
- Backlog aligned: [`backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../../../../../../backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md) L49–58
- Pipeline stale: [`../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`](../STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md) L48–57
- Prior gaps CLOSED: F-DOC-02/03/04 · F-COV-01 · F-INFO-01 WAIVED

### AC/DoD
- [x] F-DOC-05: pipeline **Technical solution** matches backlog (wire Present · `activeFines` · shipped order · **≠** pre-P3 seam)
- [x] **≠** lifecycle DONE · **≠** Live Pass / REQ-01 Accept
- [x] **No** product code changes

### Where to change (execute — P6 r2 only)
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md` L48–57

### Verification
```bash
rg "wire Absent until execute|fine\\(\\) этот id не кладёт" capybara/docs/tasks/epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md || true
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
```