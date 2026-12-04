# Story acceptance gate — STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder

- **Story:** Bootstrap pool address + founder parent
- **Package:** `pkg-000057-20261120-capy-auth-04-bootstrap-pool-founder.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T09:05:37Z

`packages/core/src/auth/` — assertBootstrapInput, bootstrapPoolAndFounder (dual AddressProofs AC-A05/A06, founder parent + AUTH-02 userId bind, logical pool identity, reject second bootstrap). MembershipStore setPoolIdentity/markBootstrapped. Tests: `tests/unit/auth-bootstrap-pool-founder.test.js`. `cd capybara && npm test` → **370 passing**. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Bootstrap without both signed proofs → reject (AC-A05) | PASS |
| Same address for pool+parent allowed (AC-A06) | PASS |
| Different pool vs parent addresses allowed (AC-A06) | PASS |
| Success → founder membership role=`parent` + pool identity recorded (logical) | PASS |
| Second bootstrap on same live family → reject | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
