## Task workspace — `task-scr-capybara-t03-e41-pending-resolve-closure-cycle`

- Story: [`../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`](../STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md)

---
**Приоритет:** H  
**Сложность:** M  
**Статус:** 🟢 P3 Done · E41 matrix **skip** (honest · ≠ Pass)  
**Verified:** `2026-12-21T13:52:00Z`  
**Wave:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage`  
**Skill declared:** javascript-pro  
**Depends:** SOA-22 Product Done (wire)  
**Scaffolded:** `2026-12-21T13:38:11Z`  
---

## Task: implement — E41 pending-resolve closure cycle

### Purpose
Backlog T t03 · Scope E41 · отдельный цикл доводит card до `pendingResolve===true` then `debt.resolve_closure`; не invent state; не смешивать с E38 partial repay.

### Code Facts
- **Present:** [`../../../../../../../../scripts/mhard12-matrix-e2e.js`](../../../../../../../../scripts/mhard12-matrix-e2e.js) `recordE41` L876–926 · E38 partial ~L789–796
- **Present (read-only):** [`../../../../../../../../packages/core/src/soa/debtLedgerReadService.js`](../../../../../../../../packages/core/src/soa/debtLedgerReadService.js) `pendingResolve` on card

### AC/DoD
- [x] Target AC: E41 run если `pendingResolve` true; иначе skip с причиной · skip ≠ Pass
- [x] Invariant: no invent `pendingResolve`
- [x] **≠** product `packages/core` / `host/mcp` edits

**Execute note:** matrix E41 **skip** · `no pending closure state in runner` · dump `134819796Z` · evidence Present

### Where to change
- `scripts/mhard12-matrix-e2e.js` — new dedicated cycle + existing `recordE41` path

### Verification
```bash
# P3 only — local mock matrix E41 row
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
```