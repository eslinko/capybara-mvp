## Task workspace — `task-scr-capybara-t06-backlog-verified-ssot-sync`

- Story: [`../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done · P6 `2026-12-21T13:58:24Z`  
**Wave:** `pkg-000224-20261221-capy-mhard-16-p5-gap` (satellite · **active tip** `pkg-000223`)  
**Skill declared:** javascript-pro  
**Decision Ref:** P4 audit **F-DOC-02** · [`p5-mhard16-gap-decision-20261221.md`](../../../../../../run-reports/p5-mhard16-gap-decision-20261221.md)  
**Scaffolded:** `2026-12-21T13:56:40Z`  
---

## Task: docs — backlog Verified SSOT sync

### Purpose
Close **F-DOC-02**: backlog **Verified current state** L31–40 still pre-P3 (E39/E54/E41 failures) vs post-P3 runner + `mhard16-*-evidence.md` + gate PASS. **≠** lifecycle DONE · **≠** Live Pass / REQ-15 Accept · §Now REQ-08 · MHARD-12/13 **BLOCKED** unchanged.

### Code Facts
- Evidence Present: [`mhard16-local-mock-matrix-args-closure-coverage-evidence.md`](../../../../../../../manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md)
- Gate **PASS**: [`story-acceptance-gate-STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../story-acceptance-gate-STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)
- Backlog stale Verified: [`backlog-stories/.../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../../../../../../backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md) L31–40
- P4 audit: [`capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md`](../../../../../../analysis/capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md)

### AC/DoD
- [x] F-DOC-02: backlog **Verified current state** mirrors post-P3 facts (E39/E54 pass · E41 honest skip · evidence Present)
- [x] **≠** rewrite historical evidence files
- [x] **≠** claim lifecycle DONE

### Where to change (execute — P6 only)
- `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md` (**Verified** block)

### Verification
```bash
rg "E39 args без portion|evidence Absent" capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md || true
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```