# Story acceptance gate — STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean

- **Story:** Auth user retest clean (G1)
- **Package:** `pkg-000083-20261125-capy-edge-07-auth-user-retest-clean.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T14:25:24Z

Operator clean checklist Present (`AUTH-USER-RETEST-CLEAN.md`). Scenario Step 0 linked. Live Admin delete/absence **Residual** (not invented Pass) — OPEN=1. AC-G1-03 honesty: REQ-08 / Phase 2 Done **not** claimed. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G1-01: Documented operator requirement: delete Auth user for retest address before Step 1 founder path | PASS | `docs/manuals/AUTH-USER-RETEST-CLEAN.md` · scenario Step 0 |
| AC-G1-02: After clean, no Auth user remains for that address / synthetic `@capybara.local` email (verifiable in Auth Admin) | Residual | procedure §4 Present · live verify Residual `evidence/auth-user-retest-clean-residual.md` |
| AC-G1-03: Clean does not claim REQ-08/Phase 2 Done | PASS | checklist §5 · residual honesty table |

## OPEN

1. Live Auth Admin delete + absence re-list not exercised this P3 session (Residual).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
test -f capybara/docs/manuals/AUTH-USER-RETEST-CLEAN.md
test -f capybara/docs/manuals/evidence/auth-user-retest-clean-residual.md
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
