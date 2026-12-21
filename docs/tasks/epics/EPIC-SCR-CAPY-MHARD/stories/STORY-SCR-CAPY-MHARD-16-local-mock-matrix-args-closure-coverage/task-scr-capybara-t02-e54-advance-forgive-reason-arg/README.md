## Task workspace — `task-scr-capybara-t02-e54-advance-forgive-reason-arg`

- Story: [`../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)

---
**Приоритет:** H  
**Сложность:** S  
**Статус:** 🟢 P3 Done  
**Wave:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T13:38:11Z`  
---

## Task: fix runner — E54 `advance.forgive` reason

### Purpose
Backlog T t02 · Scope E54 · `advance.forgive` передаёт `reason`.

### Code Facts
- **Present:** [`../../../../../../../../scripts/mhard12-matrix-e2e.js`](../../../../../../../../scripts/mhard12-matrix-e2e.js) L986–992 — `fgArgs` without `reason`
- **Present (read-only):** [`../../../../../../../../packages/core/src/soa/advanceLedgerOrchestratorService.js`](../../../../../../../../packages/core/src/soa/advanceLedgerOrchestratorService.js) L911–913

### AC/DoD
- [x] Target AC: E54 ok или честный limits fail; не `CAPYBARA_ADVANCE_REASON is required` из‑за пустого runner reason
- [ ] Invariant: documented_fail ≠ pass · skip ≠ Pass

### Where to change
- `scripts/mhard12-matrix-e2e.js` ~L986–992 (`fgArgs`)

### Verification
```bash
# P3 only — local mock matrix E54 row
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
```