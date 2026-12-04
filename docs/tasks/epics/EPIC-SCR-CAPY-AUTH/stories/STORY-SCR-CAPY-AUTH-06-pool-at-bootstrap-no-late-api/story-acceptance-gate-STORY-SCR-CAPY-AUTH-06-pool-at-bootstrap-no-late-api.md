# Story acceptance gate — STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api

- **Story:** Pool at bootstrap; no late pool API (G7)
- **Package:** `pkg-000085-20261125-capy-auth-06-pool-at-bootstrap-no-late-api.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T15:01:37Z

B1 contract Present (`POOL-AT-BOOTSTRAP-NO-LATE-API.md`). Scenario Step 5 aligned. Distinct `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` honesty Present. Rejected B2 stated. `setPoolIdentity` cited from core. OPEN=0. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G7-01: Locked: pool identity at bootstrap only (B1); no late pool founder API requirement | PASS | POOL-AT-BOOTSTRAP §1 · IDENTITY B1 · bootstrapPoolAndFounder.js |
| AC-G7-02: Scenario Step 5 text aligned to B1 | PASS | scenario Step 5 Contract Present |
| AC-G7-03: Distinct env fields `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` remain (values may equal) | PASS | IDENTITY §2 · POOL-AT-BOOTSTRAP §3 |

## OPEN

0

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
test -f capybara/docs/manuals/POOL-AT-BOOTSTRAP-NO-LATE-API.md
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
