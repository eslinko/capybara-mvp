## Task workspace — `task-scr-capybara-t07-pipeline-verified-ssot-sync`

- Story: [`../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done · P6 `2026-12-21T13:58:24Z`  
**Wave:** `pkg-000224-20261221-capy-mhard-16-p5-gap` (satellite · **active tip** `pkg-000223`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P4 audit **F-DOC-03** · [`p5-mhard16-gap-decision-20261221.md`](../../../../../../run-reports/p5-mhard16-gap-decision-20261221.md)  
**Scaffolded:** `2026-12-21T13:56:40Z`  
---

## Task: docs — pipeline story Verified SSOT sync

### Purpose
Close **F-DOC-03**: pipeline story **Verified current state** L33–42 duplicate pre-P3 vs t01–t05 P3 Done + evidence on disk. **≠** lifecycle DONE · §Now REQ-08 · MHARD-12/13 **BLOCKED** unchanged.

### Code Facts
- Pipeline story: [`STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md) L33–42 stale
- Task queue t01–t05 P3 Done: same file §Task queue
- P4 audit: [`capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md`](../../../../../../analysis/capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md)

### AC/DoD
- [x] F-DOC-03: pipeline **Verified** block reflects post-P3 runner + evidence (no duplicate pre-P3 failure rows)
- [x] Task queue row stays aligned with t01–t05 statuses

### Where to change (execute — P6 only)
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`

### Verification
```bash
rg "E39 fail|evidence Absent" capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md || true
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```