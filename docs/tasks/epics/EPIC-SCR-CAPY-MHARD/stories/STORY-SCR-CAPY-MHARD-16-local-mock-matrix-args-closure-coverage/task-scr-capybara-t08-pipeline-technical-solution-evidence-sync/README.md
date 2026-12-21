## Task workspace — `task-scr-capybara-t08-pipeline-technical-solution-evidence-sync`

- Story: [`../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done · P6 `2026-12-21T13:58:24Z`  
**Wave:** `pkg-000224-20261221-capy-mhard-16-p5-gap` (satellite · **active tip** `pkg-000223`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P4 audit **F-DOC-04** · [`p5-mhard16-gap-decision-20261221.md`](../../../../../../run-reports/p5-mhard16-gap-decision-20261221.md)  
**Scaffolded:** `2026-12-21T13:56:40Z`  
---

## Task: docs — pipeline Technical solution + evidence sync

### Purpose
Close **F-DOC-04**: pipeline **Technical solution** still «evidence Absent until execute» L61 vs shipped `mhard16-*-evidence.md` (43 ID) + runner deltas (`invokeResult`, `activeFines`, E41 dedicated cycle). Doc-only. **≠** product `packages/core` / `host/mcp`.

### Code Facts
- Evidence path Present: [`mhard16-local-mock-matrix-args-closure-coverage-evidence.md`](../../../../../../../manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md)
- Runner (scripts): [`mhard12-matrix-e2e.js`](../../../../../../../../scripts/mhard12-matrix-e2e.js) · [`mhard16-execute-local-matrix-evidence.js`](../../../../../../../../scripts/mhard16-execute-local-matrix-evidence.js)
- Stale line: pipeline story **Technical solution** L56–66
- P4 audit: [`capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md`](../../../../../../analysis/capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md)

### AC/DoD
- [x] F-DOC-04: Technical solution states evidence **Present** · shipped runner seam closed (P3) · **≠** invent Live Pass
- [x] Backlog Technical solution block consistent if cross-linked

### Where to change (execute — P6 only)
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`
- Optional mirror: backlog story Technical solution (same facts)

### Verification
```bash
rg "evidence Absent until execute" capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md || true
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```