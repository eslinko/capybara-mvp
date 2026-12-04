# Story acceptance gate — STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof

- **Story:** Bootstrap require verified proof (anti-forge)
- **Package:** `pkg-000103-20261127-capy-auth-07-bootstrap-require-verified-proof.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T20:10:56Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **602** passing · AUTH-07 harness **8/8**

Object-path bootstrap → `assertVerifiedProofRecorded` (`listByChallengeId` + address); forge without durable row → `EAUTH_BOOTSTRAP_UNVERIFIED`. Soft≠Live — unit ≠ invent Live Pass / REQ-04 Accepted.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-A07-01: bootstrap with proof missing durable verified row → reject (`EAUTH_BOOTSTRAP_*` class) | **PASS** | host gate · harness forge reject · `EAUTH_BOOTSTRAP_UNVERIFIED` |
| AC-A07-02: Soft harness — after verify row Present in store → bootstrap accepts matching address+challengeId | **PASS** | harness happy path after `/auth/verify` persist |
| AC-A07-03: address mismatch vs stored verified row → reject | **PASS** | `assertVerifiedProofRecorded` · `EAUTH_BOOTSTRAP_PROOF_MISMATCH` |
| AC-A07-04: Soft≠Live · this story alone ≠ invent Live Pass / REQ-04 Accepted | **PASS** | harness honesty · REQ/arch Soft note |

## OPEN

0 TASKED · Soft≠Live residual (Live Pass / REQ-04 Accepted) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
