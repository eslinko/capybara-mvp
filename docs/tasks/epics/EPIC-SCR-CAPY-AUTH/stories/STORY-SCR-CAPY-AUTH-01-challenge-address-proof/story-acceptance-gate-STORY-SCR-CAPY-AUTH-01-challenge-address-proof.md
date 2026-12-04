# Story acceptance gate — STORY-SCR-CAPY-AUTH-01-challenge-address-proof

- **Story:** Challenge + address proof (SIWE-class)
- **Package:** `pkg-000054-20261120-capy-auth-01-challenge-address-proof.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T08:45:34Z

`packages/core/src/auth/` — ChallengeStore, issueChallenge, SIWE-class message builder (login≠money-sign JSDoc), verifyAddressProof (ethers recover + consume), typed fail-closed rejects. Tests: `tests/unit/auth-challenge-address-proof.test.js`. `cd capybara && npm test` → **349 passing**. Host-agnostic modules only (Railway/Supabase/HTTP OOS). P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: valid signature over issued challenge → AddressProof accepted (prep AC-A02) | PASS |
| Unit: wrong signer / bad payload / expired challenge → reject | PASS |
| Unit: challenge single-use (replay rejected) | PASS |
| Doc/invariant: login proof ≠ on-chain money signature (REQ §2) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
