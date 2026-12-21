## Task workspace — `task-scr-capybara-t01-e39-debt-forgive-portion-args`

- Story: [`../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)

---
**Приоритет:** H  
**Сложность:** S  
**Статус:** 🟢 P3 Done  
**Wave:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage`  
**Skill declared:** javascript-pro  
**Scaffolded:** `2026-12-21T13:38:11Z`  
---

## Task: fix runner — E39 `debt.forgive` portion args

### Purpose
Backlog T t01 · Scope E39 · передать ровно один из `amount` / `percent` / `all` в `forgiveArgs` (schema уже в MCP).

### Code Facts
- **Present:** [`../../../../../../../../scripts/mhard12-matrix-e2e.js`](../../../../../../../../scripts/mhard12-matrix-e2e.js) L830–838 — `forgiveArgs` without portion fields
- **Present (read-only):** [`../../../../../../../../host/mcp/toolRegistry.js`](../../../../../../../../host/mcp/toolRegistry.js) L39–42
- **Present (read-only):** [`../../../../../../../../packages/core/src/debt/debtPortion.js`](../../../../../../../../packages/core/src/debt/debtPortion.js) L37–39

### AC/DoD
- [x] Target AC: E39 не падает `amount, percent, and all are mutually exclusive` из‑за нуля выбранных полей
- [ ] Scope: один portion в Phase A/B same object
- [ ] **≠** product schema change · **≠** Live Pass

### Where to change
- `scripts/mhard12-matrix-e2e.js` forgive block ~L830–838 (`forgiveArgs`)

### Verification
```bash
# P3 only — local mock matrix E39 row (CAPY_MODE=mock)
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
```