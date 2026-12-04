# Story acceptance gate — STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent

- **Story:** Bootstrap HTTP + pool/parent env fields
- **Package:** `pkg-000068-20261122-capy-edge-02-bootstrap-http-pool-parent.yaml`
- **Result:** PASS
- **Date:** 2026-11-22T11:33:03Z

`POST /auth/bootstrap` on `host/authHttp.js` consumes dual proofs (pool + parent). Defaults from distinct `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` (equal hex allowed). Wires core `bootstrapPoolAndFounder` (generate `familyId` when omitted; replay → 409). `cd capybara && npm test` → **448 passing**. MembershipStore in-memory residual (EDGE-04). Capability probe = EDGE-03 OOS. Unit ≠ Phase 2 Done (AC-I06). P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Bootstrap over HTTP requires two proofs (pool + parent) (AC-I04) | PASS |
| Pool address setting = CAPY_POOL_ADDRESS distinct from PARENT_ADDRESS | PASS |
| Equal hex values allowed without merging fields | PASS |
| Second bootstrap on live family rejected (core behavior) | PASS |
| Unit/harness without claiming Phase 2 Done alone | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
