## Task workspace — `task-scr-capybara-t04-local-mock-evidence-revalidate`

- Story: [`../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)

---
**Приоритет:** H  
**Сложность:** M  
**Статус:** 🟢 P3 Done  
**Verified:** `2026-12-21T13:52:00Z`  
**Wave:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage`  
**Skill declared:** javascript-pro  
**Depends:** t01–t03 · DEBT-10 · SOA-22  
**Scaffolded:** `2026-12-21T13:38:11Z`  
---

## Task: execute — new local mock evidence (43 matrix IDs)

### Purpose
Backlog T t04 · Scope evidence · новый evidence local mock · historical files unchanged.

### Code Facts
- **Target file (create at P3):** `docs/manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md`
- **Do not overwrite:** `docs/manuals/evidence/mhard-matrix-current-code-honesty-gap-revalidate-evidence.md` (`MATRIX_HONESTY_REVALIDATE=1` via [`mhard15-execute-local-revalidate.js`](../../../../../../../../scripts/mhard15-execute-local-revalidate.js) L21–26)
- **Runner:** [`../../../../../../../../scripts/mhard12-matrix-e2e.js`](../../../../../../../../scripts/mhard12-matrix-e2e.js)

### AC/DoD
- [x] Target AC: новый evidence file · 43 ID · Soft≠Live
- [x] Target AC: historical evidence files unchanged
- [x] Bearer not logged · dumps `/tmp` only · prod untouched

### Where to change
- P3 execute only — matrix run + write **new** evidence path (not P1)

### Verification
```bash
# P3 only
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```