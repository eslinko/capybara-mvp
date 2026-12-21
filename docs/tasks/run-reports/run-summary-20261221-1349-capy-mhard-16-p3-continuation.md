# Run summary — STORY-SCR-CAPY-MHARD-16 P3 continuation

- **Date:** 2026-12-21
- **Verified:** `2026-12-21T13:49:30Z`
- **Package:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage`
- **Lock:** §Now REQ-08 · MHARD-12/13 **BLOCKED** · ≠ lifecycle DONE · ≠ Live Pass / REQ-15 Accept

## Host restart (§2.2)

- Stopped stale PID **35687** on `:18080`
- Started `CAPYBARA_ENV_PATH=.env.local-e2e` · new PID **40640** · **Mon Dec 21 15:44:32 2026** (local)
- `GET /health` → **200** `ok:true`

## Runner (scripts only)

- `invokeResult` — unwrap `invoke.result` before flat `ok` (gated MCP)
- `harvestFineId` — `fineRes.fineId` + `card.activeFines`
- E41 repay — `humanAmountFromCardField(remainder_human)`

## Matrix focal rows (post-restart)

| ID | Result | Note |
|----|--------|------|
| E39 | **pass** | forgive ok |
| E54 | **pass** | forgive ok |
| E35 | **fail** | `fine not found` after E34 pass (contour/journal read) |
| E36 | **pass** | sanction_add |
| E41 | **skip** | `no pending closure state in runner` (≠ Pass) |

## Evidence

- **43** IDs · [`mhard16-local-mock-matrix-args-closure-coverage-evidence.md`](../manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md)
- Dump `/tmp/mhard16-matrix-2026-12-21T134819796Z.json` (not committed)
- Historical evidence files **not** rewritten

## Gate / backlog

- Story AC: E39/E54/E41 (honest skip)/evidence/historical → **PASS** (gate closed Soft≠Live)
- Matrix contour residual outside AC: E35, E37, E40, E70 → documented in evidence
- Backlog mirrored **Product Done Soft≠Live** (fail-closed lift for story AC only)

## Commands

```bash
cd capybara && CAPYBARA_ENV_PATH=.env.local-e2e node scripts/mhard16-execute-local-matrix-evidence.js
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```